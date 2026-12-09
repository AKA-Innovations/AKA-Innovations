'use client';

import React from 'react';
import {
  RotateCcw,
  TrendingUp,
  Cpu,
  Rocket,
  Users2,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Link from 'next/link';
import { PourSection } from '@/components/ui/PourSection';

const problems = [
  {
    id: 'legacy-systems',
    icon: RotateCcw,
    problem: 'Your legacy system is slowing the business down.',
    subProblem: 'Fragile monolithic codebases, slow release cycles, fear of breaking production, and high maintenance costs.',
    solution: 'We audit, redesign, and modernize existing systems progressively without forcing risky, unnecessary full rewrites.',
    remedyHighlights: [
      'Zero-downtime strangler fig pattern migrations',
      'Database schema & indexing performance tuning',
      'Decoupling business logic into modular services',
    ],
    accent: 'text-amber-500 dark:text-amber-400',
    borderHover: 'hover:border-amber-500/40',
  },
  {
    id: 'scale-growth',
    icon: TrendingUp,
    problem: 'Your product cannot handle growth & concurrency peaks.',
    subProblem: 'Database lockouts during peak hours, timeouts, memory leaks, and escalating cloud hosting invoices.',
    solution: 'We re-architect databases, caching tiers, and event-driven backbones around your actual scale requirements.',
    remedyHighlights: [
      'Distributed Redis caching & read replicas',
      'Event streaming with Kafka or RabbitMQ',
      'Autoscaling container clusters with sub-second health checks',
    ],
    accent: 'text-rose-500 dark:text-rose-400',
    borderHover: 'hover:border-rose-500/40',
  },
  {
    id: 'manual-workflows',
    icon: Cpu,
    problem: 'Your critical business operations are still manual.',
    subProblem: 'Employees manually copy-pasting data between spreadsheets, approving via emails, and handling repetitive document reviews.',
    solution: 'We transform complex, multi-step administrative workflows into reliable, automated software and AI-assisted pipelines.',
    remedyHighlights: [
      'Multi-step workflow engines collapsing hours into seconds',
      'Automated document extraction and reconciliation',
      'Real-time automated alerts via WhatsApp, SMS, and email',
    ],
    accent: 'text-cyan-500 dark:text-cyan-400',
    borderHover: 'hover:border-cyan-500/40',
  },
  {
    id: 'zero-to-one',
    icon: Rocket,
    problem: 'You have a high-stakes product idea but no technical team.',
    subProblem: 'Founders losing months trying to recruit engineers or getting burned by generic dev shops that deliver brittle prototypes.',
    solution: 'We act as your dedicated engineering arm, taking your product from technical architecture and UX to scalable production.',
    remedyHighlights: [
      'Direct access to principal architects—no account managers',
      'Production-ready codebases with zero vendor lock-in',
      'Fixed-scope milestone roadmaps delivered on schedule',
    ],
    accent: 'text-indigo-500 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-500/40',
  },
  {
    id: 'overloaded-team',
    icon: Users2,
    problem: 'Your existing development team is overloaded with backlog.',
    subProblem: 'Core engineers are trapped maintaining legacy features with no bandwidth for critical new initiatives.',
    solution: 'We integrate alongside your internal team to own and execute complex engineering initiatives with full transparency.',
    remedyHighlights: [
      'Autonomous squads that operate inside your Git repositories & CI/CD',
      'Specialist expertise in AI, distributed systems, and mobile sync',
      'Clean documentation and complete knowledge transfer',
    ],
    accent: 'text-emerald-500 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-500/40',
  },
];

export default function ProblemsWeSolve() {
  return (
    <PourSection className="relative py-24 bg-white dark:bg-[#091120] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300 overflow-hidden">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        
        {/* Clean Editorial Header */}
        <div className="pour-head max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Solving Real Bottlenecks
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            You Don&apos;t Need Another Vendor. <br className="hidden sm:inline" />
            You Need Someone Who Solves the Hard Parts.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            Most software challenges aren&apos;t about choosing a trendy framework. They are about data integrity, operational reliability, architectural bottlenecks, and shipping systems that actually sustain your business.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {problems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`pour-item p-8 rounded-2xl bg-slate-50 dark:bg-[#0e172a] border border-slate-200 dark:border-slate-800 ${item.borderHover} transition-all duration-200 shadow-sm hover:shadow-lg flex flex-col justify-between`}
              >
                <div>
                  {/* Problem header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1.5 mb-1">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                        Common Bottleneck
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                        {item.problem}
                      </h3>
                    </div>
                  </div>

                  {/* Problem symptom */}
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 font-normal">
                    {item.subProblem}
                  </p>

                  {/* Solution block */}
                  <div className="p-4 rounded-xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80 mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold block mb-1.5">
                      How AKA Solves It
                    </span>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                      {item.solution}
                    </p>
                  </div>

                  {/* Highlights checklist */}
                  <div className="space-y-2 mb-6">
                    {item.remedyHighlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Ready to resolve this?</span>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Solving: ${item.problem}`)}`}
                    className="text-xs font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 inline-flex items-center gap-1 transition-colors"
                  >
                    Discuss this problem <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5th Card Full Width */}
        {problems[4] && (
          <div
            className={`pour-item p-8 lg:p-10 rounded-2xl bg-slate-50 dark:bg-[#0e172a] border border-slate-200 dark:border-slate-800 ${problems[4].borderHover} transition-all duration-200 shadow-sm`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                    <Users2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1.5 mb-1">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
                      Engineering Bandwidth Bottleneck
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {problems[4].problem}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 font-normal">
                  {problems[4].subProblem}
                </p>
                <div className="p-4 rounded-xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold block mb-1">
                    How AKA Solves It
                  </span>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                    {problems[4].solution}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4 lg:pl-6">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold block">
                  Integration Highlights
                </span>
                <div className="space-y-3">
                  {problems[4].remedyHighlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <Link
                    href="/contact?subject=Engineering+Team+Augmentation"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    Extend your team with AKA
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </PourSection>
  );
}
