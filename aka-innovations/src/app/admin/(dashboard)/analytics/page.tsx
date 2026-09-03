import { PageHeader } from "@/components/admin/ui/page-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { BarList, Sparkline } from "@/components/admin/analytics/bar-list";
import { env } from "@/lib/env";
import {
  getAnalyticsOverview,
  getCtaClickBreakdown,
  getLeadSources,
  getLeadStats,
  getTopContent,
  getTopPaths,
  getTrafficByDay,
} from "@/lib/analytics/report";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const [
    overview,
    byDay,
    topPaths,
    topServices,
    topProjects,
    topPosts,
    sources,
    ctas,
    leadStats,
  ] = await Promise.all([
    getAnalyticsOverview(30),
    getTrafficByDay(14),
    getTopPaths(30),
    getTopContent("service_view", 30),
    getTopContent("project_view", 30),
    getTopContent("blog_view", 30),
    getLeadSources(),
    getCtaClickBreakdown(30),
    getLeadStats(),
  ]);

  const cards = [
    { label: "Page views (30d)", value: overview.pageViews },
    { label: "Leads (30d)", value: overview.leadCount },
    { label: "Conversion rate", value: `${overview.conversionRate}%` },
    { label: "CTA clicks (30d)", value: overview.ctaClicks },
    { label: "Contact submissions", value: overview.submissions },
    { label: "Outbound clicks", value: overview.externalClicks },
  ];

  return (
    <>
      <PageHeader
        title="Analytics"
        description="First-party event tracking. Last 30 days unless noted."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Analytics" }]}
      />

      {env.ANALYTICS_PROVIDER !== "internal" && (
        <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300">
          ANALYTICS_PROVIDER is “{env.ANALYTICS_PROVIDER}” — events are sent to
          that provider and are not recorded here.
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardDescription>{c.label}</CardDescription>
            <CardTitle className="mt-2 text-3xl">{c.value}</CardTitle>
          </Card>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-border bg-surface p-5">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-2">
          Page views — last 14 days
        </p>
        <Sparkline data={byDay} />
        <div className="mt-1 flex justify-between text-xs text-muted-2">
          <span>{byDay[0]?.date}</span>
          <span>{byDay[byDay.length - 1]?.date}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Top pages">
          <BarList
            items={topPaths.map((p) => ({ label: p.path, count: p.views }))}
          />
        </Panel>
        <Panel title="Leads by source">
          <BarList items={sources.bySource} />
        </Panel>
        <Panel title="Top services">
          <BarList items={topServices.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="Top projects">
          <BarList items={topProjects.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="Top blog posts">
          <BarList items={topPosts.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="CTA clicks by label">
          <BarList items={ctas} />
        </Panel>
        <Panel title="Leads by UTM source">
          <BarList items={sources.byUtm} />
        </Panel>
        <Panel title="Leads by requested service">
          <BarList items={leadStats.byService} />
        </Panel>
      </div>

      <p className="mt-6 text-xs text-muted-2">
        Leads this week: {leadStats.week} · this month: {leadStats.month} · all
        time: {leadStats.total}
      </p>
    </>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface p-5">
      <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-2">
        {title}
      </h2>
      {children}
    </section>
  );
}
