import Link from "next/link";
import type { LeadStatus } from "@prisma/client";

import { db } from "@/lib/db";
import { getLeadMetrics, leadWhere } from "@/lib/crm";
import { parseListParams, pageCount } from "@/lib/admin/list";
import { PageHeader } from "@/components/admin/ui/page-header";
import { ListControls, Pagination } from "@/components/admin/ui/list-controls";
import { SelectFilter } from "@/components/admin/ui/select-filter";
import { EmptyState, TableShell } from "@/components/admin/ui/misc";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { PipelineBar } from "@/components/admin/crm/pipeline-bar";
import {
  AssigneeSelect,
  PrioritySelect,
  StatusSelect,
} from "@/components/admin/crm/lead-controls";
import { LEAD_STATUSES } from "@/lib/validation/cms";

export const dynamic = "force-dynamic";

const money = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 ? 1 : 0)}k` : `$${n}`;

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const { q, page, skip, take } = parseListParams(sp);
  const status = LEAD_STATUSES.includes(sp.status as LeadStatus)
    ? (sp.status as LeadStatus)
    : null;
  const assigneeId = typeof sp.assignee === "string" ? sp.assignee : null;

  const where = leadWhere({ q, status, assigneeId });

  const [metrics, users, rows, total] = await Promise.all([
    getLeadMetrics(),
    db.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
    db.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take,
      include: { assignee: { select: { name: true } } },
    }),
    db.lead.count({ where }),
  ]);

  const userOptions = users.map((u) => ({ id: u.id, name: u.name || u.email }));

  const stats = [
    { label: "Total leads", value: metrics.total },
    { label: "New", value: metrics.byStatus.NEW ?? 0 },
    { label: "Open pipeline", value: metrics.open },
    { label: "Won", value: metrics.won },
    { label: "Conversion rate", value: `${metrics.conversionRate}%` },
    { label: "Pipeline value", value: money(metrics.pipelineValue) },
  ];

  return (
    <>
      <PageHeader
        title="Leads / CRM"
        description="Inquiries from the website contact form."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Leads" }]}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardDescription>{s.label}</CardDescription>
            <CardTitle className="mt-2 text-3xl">{s.value}</CardTitle>
          </Card>
        ))}
      </div>

      <div className="mb-6 rounded-xl border border-border bg-surface p-5">
        <PipelineBar byStatus={metrics.byStatus} />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="min-w-[220px] flex-1">
          <ListControls searchPlaceholder="Search name, email, company…" />
        </div>
        <SelectFilter
          param="assignee"
          allLabel="Anyone"
          options={userOptions.map((u) => ({ value: u.id, label: u.name }))}
        />
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No leads found"
          description={
            q || status || assigneeId
              ? "Try clearing filters."
              : "Leads appear here when someone submits the contact form."
          }
        />
      ) : (
        <TableShell>
          <thead className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-2">
            <tr>
              <th className="px-4 py-3 font-medium">Lead</th>
              <th className="px-4 py-3 font-medium">Stage</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Owner</th>
              <th className="px-4 py-3 font-medium">Received</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-b border-border/60 last:border-0">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/leads/${l.id}`}
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {l.name}
                  </Link>
                  <div className="text-xs text-muted-2">
                    {l.email}
                    {l.company ? ` · ${l.company}` : ""}
                    {l.service ? ` · ${l.service}` : ""}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusSelect id={l.id} value={l.status} />
                </td>
                <td className="px-4 py-3">
                  <PrioritySelect id={l.id} value={l.priority} />
                </td>
                <td className="px-4 py-3">
                  <AssigneeSelect
                    id={l.id}
                    value={l.assigneeId}
                    users={userOptions}
                  />
                </td>
                <td className="px-4 py-3 text-xs text-muted-2">
                  {l.createdAt.toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      )}
      <Pagination page={page} pageCount={pageCount(total)} />
    </>
  );
}
