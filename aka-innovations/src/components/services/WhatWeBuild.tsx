'use client';

import React, { useState } from 'react';
import { Bot, Building2, Cloud, Smartphone, Server, Palette, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { PourSection } from '@/components/ui/PourSection';
import {
  AiAgentPipelineVector,
  CmsWebArchitectureVector,
  CloudMicroservicesVector,
  MobileScheduleVector,
  DesignSystemTokensVector,
} from '@/components/graphics/InteractiveVectors';

const buildCategories = [
  {
    id: 'ai-products',
    title: 'AI-Powered Products',
    icon: Bot,
    Vector: AiAgentPipelineVector,
    interactiveHint: 'Hover or click workflow nodes inside the diagram',
    color: 'text-cyan-500 dark:text-cyan-400',
    ringActive: 'border-cyan-500/60 bg-cyan-500/5 ring-1 ring-cyan-500/25',
    anchorId: 'capabilities-ai',
    description: 'Autonomous agents, contextual RAG systems, document intelligence pipelines, and predictive models wired into real workflows.',
    items: [
      'Autonomous AI agents',
      'RAG & semantic search',
      'Document intelligence',
      'Predictive analytics & ML',
    ],
  },
  {
    id: 'enterprise-apps',
    title: 'Enterprise Applications',
    icon: Building2,
    Vector: CmsWebArchitectureVector,
    interactiveHint: 'Hover browser modules, gears & connected nodes',
    color: 'text-purple-500 dark:text-purple-400',
    ringActive: 'border-purple-500/60 bg-purple-500/5 ring-1 ring-purple-500/25',
    anchorId: 'capabilities-saas',
    description: 'Custom ERP suites, institutional operational dashboards, internal tooling, and audit-compliant workflow automation.',
    items: [
      'Custom ERP systems',
      'Operational dashboards',
      'Approval workflow engines',
      'Immutable audit ledgers',
    ],
  },
  {
    id: 'saas-platforms',
    title: 'SaaS Platforms',
    icon: Cloud,
    Vector: CloudMicroservicesVector,
    interactiveHint: 'Hover microservice tiers below the API gateway',
    color: 'text-blue-500 dark:text-blue-400',
    ringActive: 'border-blue-500/60 bg-blue-500/5 ring-1 ring-blue-500/25',
    anchorId: 'capabilities-saas',
    description: 'Multi-tenant applications with billing subscriptions, granular RBAC permissions, and scalable tenant isolation.',
    items: [
      'Multi-tenant architecture',
      'Subscription billing engines',
      'Granular RBAC security',
      'Customer self-serve admin',
    ],
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    icon: Smartphone,
    Vector: MobileScheduleVector,
    interactiveHint: 'Click calendar tiles & notification bell on the device',
    color: 'text-emerald-500 dark:text-emerald-400',
    ringActive: 'border-emerald-500/60 bg-emerald-500/5 ring-1 ring-emerald-500/25',
    anchorId: 'capabilities-mobile',
    description: 'iOS, Android, and cross-platform apps built with offline-first SQLite sync, real-time push, and hardware sensor telemetry.',
    items: [
      'iOS & Android / React Native',
      'Offline-first synchronization',
      'Real-time WebSocket alerts',
      'Hardware & BLE integrations',
    ],
  },
  {
    id: 'cloud-backend',
    title: 'Cloud & Backend Systems',
    icon: Server,
    Vector: CloudMicroservicesVector,
    interactiveHint: 'Hover microservice tiers to inspect distributed load',
    color: 'text-indigo-500 dark:text-indigo-400',
    ringActive: 'border-indigo-500/60 bg-indigo-500/5 ring-1 ring-indigo-500/25',
    anchorId: 'capabilities-cloud',
    description: 'High-throughput microservices, event-driven messaging queues, distributed databases, and automated cloud infrastructure.',
    items: [
      'High-throughput APIs & gRPC',
      'Kafka / RabbitMQ queues',
      'Database optimization & sharding',
      'Container orchestration (K8s)',
    ],
  },
  {
    id: 'product-design',
    title: 'Product Design & UX Systems',
    icon: Palette,
    Vector: DesignSystemTokensVector,
    interactiveHint: 'Click color tokens to preview live UI primitives',
    color: 'text-amber-500 dark:text-amber-400',
    ringActive: 'border-amber-500/60 bg-amber-500/5 ring-1 ring-amber-500/25',
    anchorId: 'capabilities-design',
    description: 'Design systems, clickable high-fidelity prototypes, and accessible user interfaces that reduce cognitive friction.',
    items: [
      'UX strategy & user flows',
      'Scalable Figma design tokens',
      'Accessible component libraries',
      'Interactive micro-interactions',
    ],
  },
];

export interface WhatWeBuildContent {
  whatWeBuildBadge?: string;
  whatWeBuildTitle?: string;
  whatWeBuildSubtitle?: string;
}

export default function WhatWeBuild({ content }: { content?: WhatWeBuildContent }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCat = buildCategories[activeIdx];
  const ActiveVector = activeCat.Vector;

  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PourSection
      id="what-we-build"
      className="py-24 bg-slate-50 dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="pour-head max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            {content?.whatWeBuildBadge || "Production Software"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            {content?.whatWeBuildTitle || "What We Build For You"}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {content?.whatWeBuildSubtitle ||
              "Select any system category to inspect its interactive architecture graphic, core deliverables, and engineering scope."}
          </p>
        </div>

        {/* Interactive Explorer: 6 Selector Cards + Live Interactive Vector Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 6 Selectable System Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {buildCategories.map((cat, idx) => {
              const Icon = cat.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`pour-item text-left group relative flex flex-col p-6 rounded-2xl border transition-all duration-200 ${
                    isSelected
                      ? `bg-white dark:bg-[#0c1628] shadow-lg ${cat.ringActive}`
                      : 'bg-white/70 dark:bg-[#0c1424]/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {cat.items.slice(0, 2).map((item, iIdx) => (
                      <span
                        key={iIdx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Flat-Vector Graphic Stage */}
          <div className="pour-media lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 font-bold block">
                  Interactive Blueprint
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {activeCat.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => scrollToAnchor(activeCat.anchorId)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline shrink-0"
              >
                Deep Dive <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Crisp Un-boxed Interactive Vector Scene */}
            <div className="py-2">
              <ActiveVector className="w-full max-w-[380px] mx-auto" />
            </div>

            <p className="text-[11px] font-mono text-center text-slate-400 mt-2 mb-5">
              {activeCat.interactiveHint}
            </p>

            {/* Deliverables & CTA */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {activeCat.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[11px] text-slate-700 dark:text-slate-300 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <Link
                href={`/contact?subject=${encodeURIComponent(`Build: ${activeCat.title}`)}`}
                className="w-full text-center mt-2 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition-opacity"
              >
                Build {activeCat.title} with AKA →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PourSection>
  );
}
