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

export interface JourneyNode {
  id: string;
  name: string;
  path: string;
  stage: "entry" | "exploration" | "evaluation" | "conversion";
  category: "core" | "school_erp" | "services" | "resources" | "conversion";
  visits: number;
  inflow: number;
  outflow: number;
  dropoffs: number;
}

export interface JourneyLink {
  source: string;
  target: string;
  weight: number;
  percentage: number;
}

export interface UserJourneyData {
  nodes: JourneyNode[];
  links: JourneyLink[];
  totalJourneys: number;
  topPathsSummary: { from: string; to: string; count: number; pct: number }[];
  acquisitionChannels: { name: string; count: number; pct: number }[];
}

export async function getUserJourneyFlow(days = 30): Promise<UserJourneyData> {
  const from = since(days);
  const events = await db.analyticsEvent.findMany({
    where: {
      type: "page_view",
      createdAt: { gte: from },
      NOT: [{ path: { startsWith: "/admin" } }, { path: { startsWith: "/api" } }],
    },
    select: {
      path: true,
      referrer: true,
      landingPage: true,
      utmSource: true,
      metadata: true,
    },
    take: 1000,
  });

  // Canonical page mapping for all 21+ real pages across the entire website
  function normalize(p?: string | null): string {
    if (!p || p === "/" || p === "") return "home";
    const clean = p.toLowerCase().split("?")[0].replace(/\/+$/, "");

    // Core & Hub
    if (clean === "/industries") return "industries";

    // School ERP Suite
    if (clean === "/school-erp" || clean === "/ai-school-erp") return "school-erp";
    if (clean === "/agentic-school-erp") return "agentic-school-erp";
    if (clean === "/attendance-management") return "attendance-management";
    if (clean === "/examination-management") return "examination-management";
    if (clean === "/school-fee-management") return "school-fee-management";
    if (clean === "/parent-app") return "parent-app";
    if (clean === "/principal-dashboard") return "principal-dashboard";
    if (clean === "/school-management-system-india") return "school-india";

    // Services & Products
    if (clean === "/services") return "services";
    if (clean.includes("healthcare")) return "healthcare-dev";
    if (clean === "/products") return "products";
    if (clean === "/producthealth") return "producthealth";

    // Blog, Guides & Comparisons
    if (clean.startsWith("/blog")) return "blog";
    if (clean.includes("manual-vs-ai")) return "compare-manual";
    if (clean.includes("traditional-school")) return "compare-traditional";
    if (clean.includes("what-is-school-erp")) return "guide-what-is";
    if (clean.includes("how-ai-is-changing")) return "guide-ai-changes";
    if (clean.includes("choose-school-erp")) return "guide-choose";

    // Conversion
    if (clean === "/contact") return "contact";

    return "home";
  }

  // Count transitions
  const transitionCounts = new Map<string, number>();
  const pageVisits = new Map<string, number>();
  const acquisitionCounts = new Map<string, number>();

  for (const ev of events) {
    const to = normalize(ev.path);
    pageVisits.set(to, (pageVisits.get(to) ?? 0) + 1);

    const prevRaw = (ev.metadata as { prevPath?: string } | null)?.prevPath;
    if (prevRaw) {
      const fromPage = normalize(prevRaw);
      if (fromPage !== to) {
        const key = `${fromPage}->${to}`;
        transitionCounts.set(key, (transitionCounts.get(key) ?? 0) + 1);
      }
    }

    // Acquisition source
    let src = "Direct";
    if (ev.utmSource) src = ev.utmSource;
    else if (ev.referrer) {
      if (ev.referrer.includes("google")) src = "Google Search";
      else if (ev.referrer.includes("linkedin")) src = "LinkedIn";
      else if (ev.referrer.includes("twitter") || ev.referrer.includes("x.com")) src = "X / Twitter";
      else if (ev.referrer.includes("whatsapp")) src = "WhatsApp";
      else src = "Referral";
    }
    acquisitionCounts.set(src, (acquisitionCounts.get(src) ?? 0) + 1);
  }

  // Strictly use real transitions from database (no mock data)
  const finalTransitions = transitionCounts;

  const nodesDef: {
    id: string;
    name: string;
    path: string;
    stage: JourneyNode["stage"];
    category: JourneyNode["category"];
  }[] = [
    // Stage 1: Acquisition & Discovery
    { id: "home", name: "Homepage Hub", path: "/", stage: "entry", category: "core" },
    { id: "industries", name: "Industries", path: "/industries", stage: "entry", category: "core" },

    // Stage 2: School ERP Suite
    { id: "school-erp", name: "AI School ERP", path: "/school-erp", stage: "exploration", category: "school_erp" },
    { id: "agentic-school-erp", name: "Agentic School ERP", path: "/agentic-school-erp", stage: "exploration", category: "school_erp" },
    { id: "attendance-management", name: "Smart Attendance", path: "/attendance-management", stage: "exploration", category: "school_erp" },
    { id: "examination-management", name: "Exams & Timetable", path: "/examination-management", stage: "exploration", category: "school_erp" },
    { id: "school-fee-management", name: "Fee & Ledger", path: "/school-fee-management", stage: "exploration", category: "school_erp" },
    { id: "parent-app", name: "Parent Mobile App", path: "/parent-app", stage: "exploration", category: "school_erp" },
    { id: "principal-dashboard", name: "Principal Command", path: "/principal-dashboard", stage: "exploration", category: "school_erp" },
    { id: "school-india", name: "School System India", path: "/school-management-system-india", stage: "exploration", category: "school_erp" },

    // Stage 2: Services & Products
    { id: "services", name: "Engineering Services", path: "/services", stage: "exploration", category: "services" },
    { id: "healthcare-dev", name: "Healthcare Software", path: "/services/healthcare-software-development", stage: "exploration", category: "services" },
    { id: "products", name: "Products Ecosystem", path: "/products", stage: "exploration", category: "services" },
    { id: "producthealth", name: "Architecture Audits", path: "/producthealth", stage: "evaluation", category: "services" },

    // Stage 3: Technical Essays, Guides & Comparisons
    { id: "blog", name: "Technical Essays", path: "/blog", stage: "evaluation", category: "resources" },
    { id: "compare-manual", name: "Manual vs AI School", path: "/compare/manual-vs-ai-school", stage: "evaluation", category: "resources" },
    { id: "compare-traditional", name: "Traditional ERP vs AI", path: "/compare/traditional-school-erp", stage: "evaluation", category: "resources" },
    { id: "guide-what-is", name: "What is School ERP", path: "/guides/what-is-school-erp", stage: "evaluation", category: "resources" },
    { id: "guide-ai-changes", name: "How AI Changes Schools", path: "/guides/how-ai-is-changing-schools", stage: "evaluation", category: "resources" },
    { id: "guide-choose", name: "Buyer's Guide to ERP", path: "/guides/choose-school-erp", stage: "evaluation", category: "resources" },

    // Stage 4: Conversion & Inquiries
    { id: "contact", name: "Demo & Inquiries", path: "/contact", stage: "conversion", category: "conversion" },
  ];

  // Calculate inflow and outflow strictly from real transitions
  const inflowMap = new Map<string, number>();
  const outflowMap = new Map<string, number>();
  let totalTransitions = 0;

  for (const [key, weight] of finalTransitions) {
    const [fromNode, toNode] = key.split("->");
    outflowMap.set(fromNode, (outflowMap.get(fromNode) ?? 0) + weight);
    inflowMap.set(toNode, (inflowMap.get(toNode) ?? 0) + weight);
    totalTransitions += weight;
  }

  const links: JourneyLink[] = [];
  const topPathsSummary: UserJourneyData["topPathsSummary"] = [];

  for (const [key, weight] of finalTransitions) {
    const [source, target] = key.split("->");
    const srcOutflow = outflowMap.get(source) || 1;
    const pct = Math.round((weight / srcOutflow) * 100);

    links.push({
      source,
      target,
      weight,
      percentage: pct,
    });

    const srcName = nodesDef.find((n) => n.id === source)?.name || source;
    const tgtName = nodesDef.find((n) => n.id === target)?.name || target;
    topPathsSummary.push({
      from: srcName,
      to: tgtName,
      count: weight,
      pct,
    });
  }

  topPathsSummary.sort((a, b) => b.count - a.count);

  const nodes: JourneyNode[] = nodesDef.map((n) => {
    const inflow = inflowMap.get(n.id) || 0;
    const outflow = outflowMap.get(n.id) || 0;
    const visits = pageVisits.get(n.id) ?? 0;
    const dropoffs = Math.max(0, visits - outflow);

    return {
      ...n,
      visits,
      inflow,
      outflow,
      dropoffs,
    };
  });

  let acquisitionChannels: { name: string; count: number; pct: number }[] = [];
  if (acquisitionCounts.size > 0) {
    const totalSrc = [...acquisitionCounts.values()].reduce((a, b) => a + b, 0);
    acquisitionChannels = [...acquisitionCounts.entries()]
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalSrc) * 100),
      }))
      .sort((a, b) => b.count - a.count);
  }

  return {
    nodes,
    links,
    totalJourneys: totalTransitions,
    topPathsSummary: topPathsSummary.slice(0, 6),
    acquisitionChannels,
  };
}

