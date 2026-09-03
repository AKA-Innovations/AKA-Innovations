import Link from "next/link";
import {
  Users,
  DollarSign,
  Trophy,
  Percent,
  Layers,
  Briefcase,
  UserCheck,
  Quote,
  BookOpen,
  HelpCircle,
  GitMerge,
  ArrowUpRight,
  Plus,
} from "lucide-react";

import { db } from "@/lib/db";
import { getLeadMetrics } from "@/lib/crm";
import { StatusBadge } from "@/components/admin/ui/misc";
import { PipelineBar } from "@/components/admin/crm/pipeline-bar";

export const dynamic = "force-dynamic";

const ENTITIES = [
  {
    key: "service",
    label: "Services",
    href: "/admin/services",
    newHref: "/admin/services/new",
    icon: Layers,
  },
  {
    key: "project",
    label: "Products & ERP",
    href: "/admin/projects",
    newHref: "/admin/projects/new",
    icon: Briefcase,
  },
  {
    key: "blogPost",
    label: "Blog Articles",
    href: "/admin/blog",
    newHref: "/admin/blog/new",
    icon: BookOpen,
  },
  {
    key: "testimonial",
    label: "Testimonials",
    href: "/admin/testimonials",
    newHref: "/admin/testimonials/new",
    icon: Quote,
  },
  {
    key: "fAQ",
    label: "FAQs",
    href: "/admin/faqs",
    newHref: "/admin/faqs/new",
    icon: HelpCircle,
  },
  {
    key: "teamMember",
    label: "Team",
    href: "/admin/team",
    newHref: "/admin/team/new",
    icon: UserCheck,
  },
  {
    key: "processStep",
    label: "Process Steps",
    href: "/admin/process",
    newHref: "/admin/process/new",
    icon: GitMerge,
  },
] as const;

export default async function AdminDashboardPage() {
  let servicesG: { status: string; _count: { _all: number } }[] = [];
  let projectsG: { status: string; _count: { _all: number } }[] = [];
  let teamG: { status: string; _count: { _all: number } }[] = [];
  let testimonialsG: { status: string; _count: { _all: number } }[] = [];
  let postsG: { status: string; _count: { _all: number } }[] = [];
  let faqsG: { status: string; _count: { _all: number } }[] = [];
  let stepsG: { status: string; _count: { _all: number } }[] = [];

  let recentProjects: {
    id: string;
    name: string;
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
    updatedAt: Date;
  }[] = [];
  let leads: Awaited<ReturnType<typeof getLeadMetrics>> = {
    total: 0,
    byStatus: {} as any,
    open: 0,
    won: 0,
    lost: 0,
    conversionRate: 0,
    pipelineValue: 0,
    wonValue: 0,
  };
  let recentLeads: {
    id: string;
    name: string;
    status: string;
    createdAt: Date;
    company: string | null;
  }[] = [];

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
    <div className="space-y-8 pb-12">
      {/* Executive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Console Overview
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Real-time pipeline metrics and central content administration.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors shadow-sm"
          >
            <Users size={14} /> CRM Pipeline
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            Live Site <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 font-mono">
          Commercial Pipeline
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Total Inquiries */}
          <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-xs font-medium">Total Inquiries</span>
              <Users size={15} className="text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-white tracking-tight">{leads.total}</div>
            <p className="mt-1 text-xs text-slate-300">
              {leads.byStatus.NEW ?? 0} awaiting review
            </p>
          </div>

          {/* Open Pipeline */}
          <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-xs font-medium">Active Pipeline</span>
              <DollarSign size={15} className="text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-white tracking-tight">{leads.open}</div>
            <p className="mt-1 text-xs text-slate-300">
              {money(leads.pipelineValue)} pipeline value
            </p>
          </div>

          {/* Won Clients */}
          <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-xs font-medium">Closed Deals</span>
              <Trophy size={15} className="text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-white tracking-tight">{leads.won}</div>
            <p className="mt-1 text-xs text-slate-300">
              {money(leads.wonValue)} contract volume
            </p>
          </div>

          {/* Conversion Rate */}
          <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-xs font-medium">Win Rate</span>
              <Percent size={15} className="text-slate-400" />
            </div>
            <div className="mt-2 text-2xl font-bold text-white tracking-tight">{leads.conversionRate}%</div>
            <p className="mt-1 text-xs text-slate-300">won / closed ratio</p>
          </div>
        </div>
      </div>

      {/* Pipeline Status Bar */}
      {leads.total > 0 && (
        <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5">
          <PipelineBar byStatus={leads.byStatus} />
        </div>
      )}

      {/* Content Management Modules */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 font-mono">
          Content Modules
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {counts.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.key}
                className="rounded-xl border border-slate-800 bg-[#0e1424] p-4.5 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Icon size={16} className="text-blue-400" />
                      <span className="font-semibold text-white text-sm">{c.label}</span>
                    </div>

                    <Link
                      href={c.newHref}
                      className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                      title={`Add new ${c.label}`}
                    >
                      <Plus size={14} />
                    </Link>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white tracking-tight">{c.total}</span>
                    <span className="text-xs text-slate-300">records</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">
                    {c.published} published {c.draft > 0 ? `· ${c.draft} draft` : ""}
                  </span>

                  <Link
                    href={c.href}
                    className="font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-0.5"
                  >
                    View <ArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Inquiries */}
        <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-1.5">
              <Users size={14} className="text-slate-400" /> Recent Inquiries
            </h3>
            <Link
              href="/admin/leads"
              className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
            >
              All leads <ArrowUpRight size={11} />
            </Link>
          </div>

          {recentLeads.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-800/80 p-6 text-center text-xs text-slate-400">
              No inquiries recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-800/60">
              {recentLeads.map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between py-2.5 hover:bg-slate-800/20 px-2 rounded-md transition-colors"
                >
                  <Link
                    href={`/admin/leads/${l.id}`}
                    className="text-sm font-medium text-slate-200 hover:text-white"
                  >
                    <div>{l.name}</div>
                    {l.company && (
                      <div className="text-xs text-slate-400 font-normal">{l.company}</div>
                    )}
                  </Link>
                  <div className="flex items-center gap-2.5 text-xs">
                    <StatusBadge status={l.status} />
                    <time className="text-slate-400 font-mono">
                      {l.createdAt.toLocaleDateString()}
                    </time>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recently Updated Solutions */}
        <div className="rounded-xl border border-slate-800 bg-[#0e1424] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-1.5">
              <Briefcase size={14} className="text-slate-400" /> Active Solutions
            </h3>
            <Link
              href="/admin/projects"
              className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
            >
              All solutions <ArrowUpRight size={11} />
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-800/80 p-6 text-center text-xs text-slate-400">
              No solutions configured yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-800/60">
              {recentProjects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-2.5 hover:bg-slate-800/20 px-2 rounded-md transition-colors"
                >
                  <Link
                    href={`/admin/projects/${p.id}/edit`}
                    className="text-sm font-medium text-slate-200 hover:text-white"
                  >
                    {p.name}
                  </Link>
                  <div className="flex items-center gap-2.5 text-xs">
                    <StatusBadge status={p.status} />
                    <time className="text-slate-400 font-mono">
                      {p.updatedAt.toLocaleDateString()}
                    </time>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
