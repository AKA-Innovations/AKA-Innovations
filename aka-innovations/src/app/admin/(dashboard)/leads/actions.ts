"use server";

import { revalidatePath } from "next/cache";
import type { LeadStatus, LeadPriority } from "@prisma/client";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/crm";
import { leadUpdateSchema } from "@/lib/validation/cms";
import { fail, ok, zodFail, type ActionResult } from "@/lib/actions/types";

function revalidate(id?: string) {
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  if (id) revalidatePath(`/admin/leads/${id}`);
}

const STAGE_ACTIVITY: Partial<Record<LeadStatus, "PROPOSAL" | "WON" | "LOST">> = {
  PROPOSAL: "PROPOSAL",
  WON: "WON",
  LOST: "LOST",
};

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<ActionResult> {
  const session = await requireAdmin();
  try {
    const current = await db.lead.findUnique({ where: { id } });
    if (!current) return fail("Lead not found.");
    if (current.status === status) return ok();

    await db.lead.update({
      where: { id },
      data: {
        status,
        ...(status !== "NEW" && !current.lastContactedAt
          ? { lastContactedAt: new Date() }
          : {}),
      },
    });
    await logActivity(
      id,
      "STATUS_CHANGED",
      `${current.status} → ${status}`,
      session.user.id,
    );
    const extra = STAGE_ACTIVITY[status];
    if (extra) await logActivity(id, extra, undefined, session.user.id);

    revalidate(id);
    return ok();
  } catch (err) {
    console.error("[leads:status]", err);
    return fail("Could not update the lead status.");
  }
}

export async function updateLeadPriority(
  id: string,
  priority: LeadPriority,
): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.lead.update({ where: { id }, data: { priority } });
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not update priority.");
  }
}

export async function assignLead(
  id: string,
  assigneeId: string | null,
): Promise<ActionResult> {
  const session = await requireAdmin();
  try {
    const user = assigneeId
      ? await db.user.findUnique({ where: { id: assigneeId } })
      : null;
    await db.lead.update({ where: { id }, data: { assigneeId } });
    await logActivity(
      id,
      "ASSIGNMENT_CHANGED",
      user ? `Assigned to ${user.name ?? user.email}` : "Unassigned",
      session.user.id,
    );
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not assign the lead.");
  }
}

export async function addLeadNote(
  id: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireAdmin();
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 1) return fail("Note cannot be empty.");
  if (body.length > 5000) return fail("Note is too long.");
  try {
    await db.leadNote.create({ data: { leadId: id, body } });
    await logActivity(id, "NOTE_ADDED", body.slice(0, 140), session.user.id);
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not add the note.");
  }
}

export async function setLeadFollowUp(
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireAdmin();
  const raw = String(formData.get("nextFollowUpAt") ?? "").trim();
  const date = raw ? new Date(raw) : null;
  if (raw && Number.isNaN(date!.getTime())) return fail("Invalid date.");
  try {
    await db.lead.update({ where: { id }, data: { nextFollowUpAt: date } });
    if (date) {
      await logActivity(
        id,
        "FOLLOW_UP_CREATED",
        `Follow-up set for ${date.toLocaleDateString()}`,
        session.user.id,
      );
    }
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not set the follow-up.");
  }
}

export async function updateLeadDetails(
  id: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = leadUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return zodFail(parsed.error);
  try {
    await db.lead.update({ where: { id }, data: parsed.data });
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not save the lead.");
  }
}

export async function updateLeadTags(
  id: string,
  names: string[],
): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.lead.update({
      where: { id },
      data: {
        tags: {
          set: [],
          connectOrCreate: names
            .map((n) => n.trim())
            .filter(Boolean)
            .map((name) => ({ where: { name }, create: { name } })),
        },
      },
    });
    revalidate(id);
    return ok();
  } catch {
    return fail("Could not update tags.");
  }
}

export async function deleteLead(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.lead.delete({ where: { id } });
    revalidate();
    return ok();
  } catch {
    return fail("Could not delete the lead.");
  }
}
