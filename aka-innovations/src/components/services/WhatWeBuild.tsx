'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Building2, Cloud, Smartphone, Server, Palette, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const buildCategories = [
  {
    id: 'ai-products',
    title: 'AI-Powered Products',
    icon: Bot,
    color: 'text-cyan-500 dark:text-cyan-400',
    bgBadge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/20',
    hoverBorder: 'hover:border-cyan-500/40',
    anchorId: 'capabilities-ai',
    description: 'Autonomous agents, contextual RAG systems, document intelligence pipelines, and predictive models wired into real workflows.',
    items: [
      'Autonomous AI agents',
      'RAG & semantic search',
      'Intelligent automation',
      'Document intelligence',
      'Predictive analytics & ML',
    ],
  },
  {
    id: 'enterprise-apps',
    title: 'Enterprise Applications',
    icon: Building2,
    color: 'text-purple-500 dark:text-purple-400',
    bgBadge: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/40',
    anchorId: 'capabilities-saas',
    description: 'Custom ERP suites, institutional operational dashboards, internal tooling, and audit-compliant workflow automation.',
    items: [
      'Custom ERP systems',
      'Operational dashboards',
      'Internal tooling & portals',
      'Approval workflow engines',
      'Immutable audit ledgers',
    ],
  },
  {
    id: 'saas-platforms',
    title: 'SaaS Platforms',
    icon: Cloud,
    color: 'text-blue-500 dark:text-blue-400',
    bgBadge: 'bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/20',
    hoverBorder: 'hover:border-blue-500/40',
    anchorId: 'capabilities-saas',
    description: 'Multi-tenant applications with billing subscriptions, granular RBAC permissions, and scalable tenant isolation.',
    items: [
      'Multi-tenant architecture',
      'Subscription billing engines',
      'Granular RBAC security',
      'White-label portal portals',
      'Customer self-serve admin',
    ],
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    icon: Smartphone,
    color: 'text-emerald-500 dark:text-emerald-400',
    bgBadge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-500/40',
    anchorId: 'capabilities-mobile',
    description: 'iOS, Android, and cross-platform apps built with offline-first SQLite sync, real-time push, and hardware sensor telemetry.',
    items: [
      'iOS & Android native / React Native',
      'Offline-first synchronization',
      'Real-time WebSocket & push alerts',
      'Hardware & BLE integrations',
      'Biometric authentication',
    ],
  },
  {
    id: 'cloud-backend',
    title: 'Cloud & Backend Systems',
    icon: Server,
    color: 'text-indigo-500 dark:text-indigo-400',
    bgBadge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20',
    hoverBorder: 'hover:border-indigo-500/40',
    anchorId: 'capabilities-cloud',
    description: 'High-throughput microservices, event-driven messaging queues, distributed databases, and automated cloud infrastructure.',
    items: [
      'High-throughput APIs & gRPC',
      'Kafka / RabbitMQ queues',
      'Database optimization & sharding',
      'Container orchestration (K8s)',
      'Automated CI/CD pipelines',
    ],
  },
  {
    id: 'product-design',
    title: 'Product Design & UX Systems',
    icon: Palette,
    color: 'text-amber-500 dark:text-amber-400',
    bgBadge: 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/20',
    hoverBorder: 'hover:border-amber-500/40',
    anchorId: 'capabilities-design',
    description: 'Design systems, clickable high-fidelity prototypes, and accessible user interfaces that reduce cognitive friction.',
    items: [
      'UX strategy & user flows',
      'Scalable Figma design tokens',
      'Accessible component libraries',
      'Interactive micro-interactions',
      'Rapid interactive prototyping',
    ],
  },
];

export default function WhatWeBuild() {
  const scrollToAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="what-we-build" className="py-24 bg-slate-50 dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Production Software
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            What We Build For You
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            Before diving into technical specifications, here are the actual platforms, systems, and digital products you can hire our engineering team to design, build, and run.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {buildCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`group relative flex flex-col p-8 rounded-2xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 ${cat.hoverBorder} shadow-sm hover:shadow-xl dark:hover:shadow-2xl transition-all duration-200`}
              >
                {/* Header Icon + Action */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <Icon className={`w-6 h-6 ${cat.color}`} />
                  </div>
                  <button
                    onClick={() => scrollToAnchor(cat.anchorId)}
                    className="flex items-center gap-1 text-xs font-semibold text-slate-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors"
                  >
                    <span>Capabilities</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {cat.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                  {cat.description}
                </p>

                {/* Deliverables Pills */}
                <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold block mb-2">
                    Key Outputs
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item, iIdx) => (
                      <span
                        key={iIdx}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Inquire link */}
                <div className="pt-5 mt-4 flex items-center justify-between">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Build: ${cat.title}`)}`}
                    className="text-xs font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 inline-flex items-center gap-1 transition-colors"
                  >
                    Build this with AKA →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
