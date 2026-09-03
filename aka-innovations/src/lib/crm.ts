import "server-only";

import type { LeadActivityType, LeadStatus, Prisma } from "@prisma/client";

import { db } from "@/lib/db";

export const OPEN_STAGES: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
];

export function logActivity(
  leadId: string,
  type: LeadActivityType,
  detail?: string,
  userId?: string | null,
) {
  return db.leadActivity.create({
    data: { leadId, type, detail: detail ?? null, userId: userId ?? null },
  });
}

export async function createLead(input: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  service?: string | null;
  budget?: string | null;
  projectType?: string | null;
  message?: string | null;
  preferredContact?: string | null;
  source?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
}) {
  const lead = await db.lead.create({ data: { ...input } });
  await logActivity(lead.id, "CREATED", `Inquiry received from ${lead.name}`);
  return lead;
}

export async function getLeadMetrics() {
  const grouped = await db.lead.groupBy({
    by: ["status"],
    _count: { _all: true },
    _sum: { estimatedValue: true },
  });

  const byStatus = Object.fromEntries(
    grouped.map((g) => [g.status, g._count._all]),
  ) as Record<LeadStatus, number>;

  const total = grouped.reduce((n, g) => n + g._count._all, 0);
  const won = byStatus.WON ?? 0;
  const lost = byStatus.LOST ?? 0;
  const closed = won + lost;

  const pipelineValue = grouped
    .filter((g) => OPEN_STAGES.includes(g.status))
    .reduce((n, g) => n + (g._sum.estimatedValue ?? 0), 0);

  const wonValue = grouped
    .filter((g) => g.status === "WON")
    .reduce((n, g) => n + (g._sum.estimatedValue ?? 0), 0);

  return {
    total,
    byStatus,
    open: OPEN_STAGES.reduce((n, s) => n + (byStatus[s] ?? 0), 0),
    won,
    lost,
    conversionRate: closed > 0 ? Math.round((won / closed) * 100) : 0,
    pipelineValue,
    wonValue,
  };
}

export function getLeadById(id: string) {
  return db.lead.findUnique({
    where: { id },
    include: {
      assignee: { select: { id: true, name: true, email: true } },
      tags: true,
      notes: { orderBy: { createdAt: "desc" } },
      activities: {
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      },
    },
  });
}

export function leadWhere(params: {
  q?: string;
  status?: LeadStatus | null;
  assigneeId?: string | null;
}): Prisma.LeadWhereInput {
  return {
    ...(params.status ? { status: params.status } : {}),
    ...(params.assigneeId ? { assigneeId: params.assigneeId } : {}),
    ...(params.q
      ? {
          OR: [
            { name: { contains: params.q, mode: "insensitive" } },
            { email: { contains: params.q, mode: "insensitive" } },
            { company: { contains: params.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };
}
