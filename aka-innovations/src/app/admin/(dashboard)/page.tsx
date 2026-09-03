import Link from "next/link";

import { db } from "@/lib/db";
import { getLeadMetrics } from "@/lib/crm";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/admin/ui/misc";
import { PipelineBar } from "@/components/admin/crm/pipeline-bar";

export const dynamic = "force-dynamic";

const ENTITIES = [
  { key: "service", label: "Services", href: "/admin/services" },
  { key: "project", label: "Projects", href: "/admin/projects" },
  { key: "teamMember", label: "Team", href: "/admin/team" },
  { key: "testimonial", label: "Testimonials", href: "/admin/testimonials" },
  { key: "blogPost", label: "Blog posts", href: "/admin/blog" },
  { key: "fAQ", label: "FAQs", href: "/admin/faqs" },
  { key: "processStep", label: "Process", href: "/admin/process" },
] as const;

export default async function AdminDashboardPage() {
  let servicesG: { status: string; _count: { _all: number } }[] = [];
  let projectsG: { status: string; _count: { _all: number } }[] = [];
  let teamG: { status: string; _count: { _all: number } }[] = [];
  let testimonialsG: { status: string; _count: { _all: number } }[] = [];
  let postsG: { status: string; _count: { _all: number } }[] = [];
  let faqsG: { status: string; _count: { _all: number } }[] = [];
  let stepsG: { status: string; _count: { _all: number } }[] = [];

  let recentProjects: { id: string; name: string; status: "DRAFT" | "PUBLISHED" | "ARCHIVED"; updatedAt: Date }[] = [];
  let leads: Awaited<ReturnType<typeof getLeadMetrics>> = {
    total: 0,
    byStatus: {} as Record<string, number> as unknown as Awaited<ReturnType<typeof getLeadMetrics>>["byStatus"],
    open: 0,
    won: 0,
    lost: 0,
    conversionRate: 0,
    pipelineValue: 0,
    wonValue: 0,
  };
  let recentLeads: { id: string; name: string; status: string; createdAt: Date; company: string | null }[] = [];

  try {
    const [
      srv,
      prj,
      tm,
      tst,
      pst,
      fqs,
      stp,
      p,
      l,
      rl,
    ] = await Promise.all([
      db.service.groupBy({ by: ["status"], _count: { _all: true } }),
      db.project.groupBy({ by: ["status"], _count: { _all: true } }),
      db.teamMember.groupBy({ by: ["status"], _count: { _all: true } }),
      db.testimonial.groupBy({ by: ["status"], _count: { _all: true } }),
      db.blogPost.groupBy({ by: ["status"], _count: { _all: true } }),
      db.fAQ.groupBy({ by: ["status"], _count: { _all: true } }),
      db.processStep.groupBy({ by: ["status"], _count: { _all: true } }),
      db.project.findMany({
        orderBy: { updatedAt: "desc" },
        take: 5,
        select: { id: true, name: true, status: true, updatedAt: true },
      }),
      getLeadMetrics(),
      db.lead.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, status: true, createdAt: true, company: true },
      }),
    ]);
    servicesG = srv;
    projectsG = prj;
    teamG = tm;
    testimonialsG = tst;
    postsG = pst;
    faqsG = fqs;
    stepsG = stp;
    recentProjects = p;
    leads = l;
    recentLeads = rl;
  } catch (err) {
    console.error("Dashboard query error:", err);
  }

  function getGroupedCounts(grouped: { status: string; _count: { _all: number } }[]) {
    const published = grouped.find((g) => g.status === "PUBLISHED")?._count._all ?? 0;
    const draft = grouped.find((g) => g.status === "DRAFT")?._count._all ?? 0;
    const total = grouped.reduce((sum, g) => sum + g._count._all, 0);
    return { total, published, draft };
  }

  const groupedMap: Record<string, { status: string; _count: { _all: number } }[]> = {
    service: servicesG,
    project: projectsG,
    teamMember: teamG,
    testimonial: testimonialsG,
    blogPost: postsG,
    fAQ: faqsG,
    processStep: stepsG,
  };

  const counts = ENTITIES.map((e) => ({
    ...e,
    ...getGroupedCounts(groupedMap[e.key] ?? []),
  }));

  const money = (n: number) =>
    n >= 1000 ? `$${(n / 1000).toFixed(n % 1000 ? 1 : 0)}k` : `$${n}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Business overview. Media, analytics and settings arrive in later phases.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardDescription>Total leads</CardDescription>
          <CardTitle className="mt-2 text-3xl">{leads.total}</CardTitle>
          <p className="mt-2 text-xs text-muted-2">{leads.byStatus.NEW ?? 0} new</p>
        </Card>
        <Card>
          <CardDescription>Open pipeline</CardDescription>
          <CardTitle className="mt-2 text-3xl">{leads.open}</CardTitle>
          <p className="mt-2 text-xs text-muted-2">{money(leads.pipelineValue)} value</p>
        </Card>
        <Card>
          <CardDescription>Won projects</CardDescription>
          <CardTitle className="mt-2 text-3xl">{leads.won}</CardTitle>
          <p className="mt-2 text-xs text-muted-2">{money(leads.wonValue)} value</p>
        </Card>
        <Card>
          <CardDescription>Conversion rate</CardDescription>
          <CardTitle className="mt-2 text-3xl">{leads.conversionRate}%</CardTitle>
          <p className="mt-2 text-xs text-muted-2">won / closed</p>
        </Card>
      </div>

      {leads.total > 0 && (
        <div className="rounded-xl border border-border bg-surface p-5">
          <PipelineBar byStatus={leads.byStatus} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {counts.map((c) => (
          <Link key={c.key} href={c.href}>
            <Card className="transition-colors hover:border-accent/40">
              <CardDescription>{c.label}</CardDescription>
              <CardTitle className="mt-2 text-3xl">{c.total}</CardTitle>
              <p className="mt-2 text-xs text-muted-2">
                {c.published} published · {c.draft} draft
              </p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-2">
            Recent leads
          </h2>
          {recentLeads.length === 0 ? (
            <p className="text-sm text-muted">No leads yet.</p>
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
              {recentLeads.map((l) => (
                <li
                  key={l.id}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <Link
                    href={`/admin/leads/${l.id}`}
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {l.name}
                    {l.company ? (
                      <span className="text-muted-2"> · {l.company}</span>
                    ) : null}
                  </Link>
                  <div className="flex items-center gap-3 text-xs text-muted-2">
                    <StatusBadge status={l.status} />
                    <time>{l.createdAt.toLocaleDateString()}</time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-2">
            Recently updated projects
          </h2>
          {recentProjects.length === 0 ? (
            <p className="text-sm text-muted">No projects yet.</p>
          ) : (
            <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
              {recentProjects.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <Link
                    href={`/admin/projects/${p.id}/edit`}
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {p.name}
                  </Link>
                  <div className="flex items-center gap-3 text-xs text-muted-2">
                    <StatusBadge status={p.status} />
                    <time>{p.updatedAt.toLocaleDateString()}</time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
