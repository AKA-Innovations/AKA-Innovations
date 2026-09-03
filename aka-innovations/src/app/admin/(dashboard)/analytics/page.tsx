import { PageHeader } from "@/components/admin/ui/page-header";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { BarList, Sparkline } from "@/components/admin/analytics/bar-list";
import { UserJourneyMap } from "@/components/admin/analytics/user-journey-map";
import { env } from "@/lib/env";
import {
  getAnalyticsOverview,
  getCtaClickBreakdown,
  getLeadSources,
  getLeadStats,
  getTopContent,
  getTopPaths,
  getTrafficByDay,
  getUserJourneyFlow,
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
    journeyFlow,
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
    getUserJourneyFlow(30),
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
    <div className="space-y-8 pb-12">
      <PageHeader
        title="Analytics & Intelligence"
        description="First-party privacy-preserving telemetry and journey tracking. Last 30 days."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Analytics" }]}
      />

      {env.ANALYTICS_PROVIDER !== "internal" && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-300">
          ANALYTICS_PROVIDER is “{env.ANALYTICS_PROVIDER}” — events are sent to
          that provider and are not recorded here.
        </p>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-6">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-800 bg-[#0e1424] p-4">
            <div className="text-[11px] font-medium text-slate-400 truncate font-mono">{c.label}</div>
            <div className="mt-1.5 text-2xl font-bold text-white tracking-tight">{c.value}</div>
          </div>
        ))}
      </div>

      {/* Interactive User Journey Flow Map */}
      <UserJourneyMap data={journeyFlow} />

      {/* 14-Day Traffic Trend */}
      <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
          Page Views Trend — Last 14 Days
        </p>
        <Sparkline data={byDay} />
        <div className="mt-2 flex justify-between text-xs text-slate-400 font-mono">
          <span>{byDay[0]?.date}</span>
          <span>{byDay[byDay.length - 1]?.date}</span>
        </div>
      </div>

      {/* Breakdown Panels */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Top Visited Pages">
          <BarList
            items={topPaths.map((p) => ({ label: p.path, count: p.views }))}
          />
        </Panel>
        <Panel title="Leads by Acquisition Source">
          <BarList items={sources.bySource} />
        </Panel>
        <Panel title="Top Services Explored">
          <BarList items={topServices.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="Top Products & ERP Modules">
          <BarList items={topProjects.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="Top Technical Articles">
          <BarList items={topPosts.map((p) => ({ label: p.path, count: p.views }))} />
        </Panel>
        <Panel title="CTA Button Conversions">
          <BarList items={ctas} />
        </Panel>
        <Panel title="Leads by Campaign (UTM)">
          <BarList items={sources.byUtm} />
        </Panel>
        <Panel title="Leads by Requested Discipline">
          <BarList items={leadStats.byService} />
        </Panel>
      </div>

      <div className="text-xs text-slate-400 font-mono">
        Commercial summaries — Leads this week: <strong className="text-white">{leadStats.week}</strong> · this month: <strong className="text-white">{leadStats.month}</strong> · all time: <strong className="text-white">{leadStats.total}</strong>
      </div>
    </div>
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
    <section className="rounded-xl border border-slate-800 bg-[#0e1424] p-5">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
        {title}
      </h2>
      {children}
    </section>
  );
}
