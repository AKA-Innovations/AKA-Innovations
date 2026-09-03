import "server-only";

import { db } from "@/lib/db";

function since(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

export async function getAnalyticsOverview(days = 30) {
  const from = since(days);
  const [pageViews, submissions, ctaClicks, externalClicks, leadCount] =
    await Promise.all([
      db.analyticsEvent.count({ where: { type: "page_view", createdAt: { gte: from } } }),
      db.analyticsEvent.count({
        where: { type: "contact_submission", createdAt: { gte: from } },
      }),
      db.analyticsEvent.count({ where: { type: "cta_click", createdAt: { gte: from } } }),
      db.analyticsEvent.count({
        where: { type: "external_link", createdAt: { gte: from } },
      }),
      db.lead.count({ where: { createdAt: { gte: from } } }),
    ]);

  const conversion = pageViews > 0 ? (leadCount / pageViews) * 100 : 0;

  return {
    days,
    pageViews,
    submissions,
    ctaClicks,
    externalClicks,
    leadCount,
    conversionRate: Math.round(conversion * 100) / 100,
  };
}

export async function getTrafficByDay(days = 14) {
  const from = since(days);
  const rows = await db.analyticsEvent.findMany({
    where: { type: "page_view", createdAt: { gte: from } },
    select: { createdAt: true },
  });

  const buckets = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    buckets.set(d.toISOString().slice(0, 10), 0);
  }
  for (const r of rows) {
    const key = r.createdAt.toISOString().slice(0, 10);
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }
  return [...buckets.entries()].map(([date, count]) => ({ date, count }));
}

export async function getTopPaths(days = 30, limit = 8) {
  const grouped = await db.analyticsEvent.groupBy({
    by: ["path"],
    where: { type: "page_view", createdAt: { gte: since(days) }, path: { not: null } },
    _count: { _all: true },
    orderBy: { _count: { path: "desc" } },
    take: limit,
  });
  return grouped.map((g) => ({ path: g.path ?? "—", views: g._count._all }));
}

export async function getTopContent(
  type: "service_view" | "project_view" | "blog_view",
  days = 30,
  limit = 6,
) {
  const grouped = await db.analyticsEvent.groupBy({
    by: ["path"],
    where: { type, createdAt: { gte: since(days) }, path: { not: null } },
    _count: { _all: true },
    orderBy: { _count: { path: "desc" } },
    take: limit,
  });
  return grouped.map((g) => ({ path: g.path ?? "—", views: g._count._all }));
}

function sortDesc<T extends { count: number }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => b.count - a.count);
}

export async function getLeadSources() {
  const [bySource, byUtm] = await Promise.all([
    db.lead.groupBy({ by: ["source"], _count: { _all: true } }),
    db.lead.groupBy({ by: ["utmSource"], _count: { _all: true } }),
  ]);
  return {
    bySource: sortDesc(
      bySource.map((r) => ({
        label: r.source ?? "Direct / unknown",
        count: r._count._all,
      })),
    ),
    byUtm: sortDesc(
      byUtm.map((r) => ({
        label: r.utmSource ?? "Direct / unknown",
        count: r._count._all,
      })),
    ),
  };
}

export async function getCtaClickBreakdown(days = 30) {
  const rows = await db.analyticsEvent.findMany({
    where: { type: "cta_click", createdAt: { gte: since(days) } },
    select: { metadata: true },
  });
  const counts = new Map<string, number>();
  for (const r of rows) {
    const label =
      (r.metadata as { label?: string } | null)?.label?.toString() ?? "unlabelled";
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

export async function getLeadStats() {
  const [week, month, total] = await Promise.all([
    db.lead.count({ where: { createdAt: { gte: since(7) } } }),
    db.lead.count({ where: { createdAt: { gte: since(30) } } }),
    db.lead.count(),
  ]);
  const byService = await db.lead.groupBy({
    by: ["service"],
    _count: { _all: true },
  });
  return {
    week,
    month,
    total,
    byService: byService
      .map((g) => ({ label: g.service ?? "Unspecified", count: g._count._all }))
      .sort((a, b) => b.count - a.count),
  };
}
