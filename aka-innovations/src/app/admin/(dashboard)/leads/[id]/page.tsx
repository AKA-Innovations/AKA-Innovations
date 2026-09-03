import Link from "next/link";
import { notFound } from "next/navigation";

import { db } from "@/lib/db";
import { getLeadById } from "@/lib/crm";
import { PageHeader } from "@/components/admin/ui/page-header";
import { Badge } from "@/components/ui/badge";
import {
  AssigneeSelect,
  PrioritySelect,
  StatusSelect,
} from "@/components/admin/crm/lead-controls";
import {
  AddNoteForm,
  DealValueForm,
  FollowUpForm,
  LeadTagsEditor,
} from "@/components/admin/crm/lead-panels";
import { DeleteLeadButton } from "@/components/admin/crm/delete-lead-button";

export const dynamic = "force-dynamic";

const ACTIVITY_LABEL: Record<string, string> = {
  CREATED: "Lead created",
  STATUS_CHANGED: "Stage changed",
  NOTE_ADDED: "Note added",
  ASSIGNMENT_CHANGED: "Assignment changed",
  FOLLOW_UP_CREATED: "Follow-up set",
  PROPOSAL: "Moved to proposal",
  WON: "Marked won",
  LOST: "Marked lost",
};

function toLocalInput(d: Date | null): string | null {
  if (!d) return null;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [lead, users] = await Promise.all([
    getLeadById(id),
    db.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  if (!lead) notFound();

  const userOptions = users.map((u) => ({ id: u.id, name: u.name || u.email }));
  const followUp = toLocalInput(lead.nextFollowUpAt);

  const info: [string, string | null][] = [
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company],
    ["Service", lead.service],
    ["Budget", lead.budget],
    ["Project type", lead.projectType],
    ["Preferred contact", lead.preferredContact],
    ["Source", lead.source],
    ["UTM source", lead.utmSource],
    ["UTM campaign", lead.utmCampaign],
  ];

  return (
    <>
      <PageHeader
        title={lead.name}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Leads", href: "/admin/leads" },
          { label: lead.name },
        ]}
        action={<DeleteLeadButton id={lead.id} />}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="text-sm font-medium uppercase tracking-widest text-muted-2">
              Inquiry
            </h2>
            <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {info
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="text-sm">
                    <dt className="text-muted-2">{k}</dt>
                    <dd className="text-foreground">{v}</dd>
                  </div>
                ))}
            </dl>
            {lead.message && (
              <p className="mt-4 whitespace-pre-line rounded-lg bg-surface-2 p-3 text-sm text-muted">
                {lead.message}
              </p>
            )}
            <div className="mt-4">
              <DealValueForm
                leadId={lead.id}
                lead={{
                  name: lead.name,
                  email: lead.email,
                  phone: lead.phone,
                  company: lead.company,
                  service: lead.service,
                  budget: lead.budget,
                  projectType: lead.projectType,
                  message: lead.message,
                  estimatedValue: lead.estimatedValue,
                  nextFollowUpAt: followUp,
                }}
              />
            </div>
          </section>

          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="text-sm font-medium uppercase tracking-widest text-muted-2">
              Notes
            </h2>
            <div className="mt-3">
              <AddNoteForm leadId={lead.id} />
            </div>
            <ul className="mt-4 space-y-3">
              {lead.notes.length === 0 && (
                <li className="text-sm text-muted-2">No notes yet.</li>
              )}
              {lead.notes.map((n) => (
                <li
                  key={n.id}
                  className="rounded-lg border border-border bg-surface-2 p-3 text-sm"
                >
                  <p className="whitespace-pre-line text-foreground">{n.body}</p>
                  <p className="mt-1 text-xs text-muted-2">
                    {n.createdAt.toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border bg-surface p-5">
            <h2 className="text-sm font-medium uppercase tracking-widest text-muted-2">
              Activity
            </h2>
            <ol className="mt-3 space-y-3">
              {lead.activities.map((a) => (
                <li key={a.id} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <div>
                    <p className="text-foreground">
                      {ACTIVITY_LABEL[a.type] ?? a.type}
                      {a.detail ? <span className="text-muted"> — {a.detail}</span> : null}
                    </p>
                    <p className="text-xs text-muted-2">
                      {a.createdAt.toLocaleString()}
                      {a.user?.name ? ` · ${a.user.name}` : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted-2">Stage</p>
            <div className="mt-2">
              <StatusSelect id={lead.id} value={lead.status} />
            </div>
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-2">
              Priority
            </p>
            <div className="mt-2">
              <PrioritySelect id={lead.id} value={lead.priority} />
            </div>
            <p className="mt-4 text-xs uppercase tracking-widest text-muted-2">
              Owner
            </p>
            <div className="mt-2">
              <AssigneeSelect
                id={lead.id}
                value={lead.assigneeId}
                users={userOptions}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted-2">
              Deal value
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {lead.estimatedValue
                ? `$${lead.estimatedValue.toLocaleString()}`
                : "—"}
            </p>
            {lead.status === "WON" && (
              <Badge tone="success" className="mt-2">
                Won
              </Badge>
            )}
            {lead.status === "LOST" && (
              <Badge tone="danger" className="mt-2">
                Lost
              </Badge>
            )}
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted-2">
              Next follow-up
            </p>
            <div className="mt-2">
              <FollowUpForm leadId={lead.id} value={followUp} />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="text-xs uppercase tracking-widest text-muted-2">Tags</p>
            <div className="mt-2">
              <LeadTagsEditor
                leadId={lead.id}
                tags={lead.tags.map((t) => t.name)}
              />
            </div>
          </div>

          <p className="text-xs text-muted-2">
            Received {lead.createdAt.toLocaleString()}
            {lead.lastContactedAt
              ? ` · last contacted ${lead.lastContactedAt.toLocaleDateString()}`
              : ""}
          </p>
          <Link
            href="/admin/leads"
            className="inline-block text-sm text-muted hover:text-foreground"
          >
            ← Back to leads
          </Link>
        </aside>
      </div>
    </>
  );
}
