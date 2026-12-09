'use client';

import React from 'react';
import {
  Building,
  Radio,
  Smartphone,
  CalendarClock,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { PourSection } from '@/components/ui/PourSection';
import { ScrollMetric } from '@/components/ui/ScrollMetric';

const caseStudies = [
  {
    id: 'school-erp',
    title: 'School ERP & Agentic AI Platform',
    category: 'Education · SaaS · AI Workflows',
    icon: Building,
    accent: 'text-cyan-500 dark:text-cyan-400',
    borderHover: 'hover:border-cyan-500/40',
    description: 'An enterprise operational platform unifying multi-branch administration, automated scheduling, and autonomous AI agents that execute complex coordination tasks in seconds.',
    problem: 'Schools burdened with 14-step manual coordination tasks, timetable conflicts, and slow administrative reporting.',
    solution: 'Built full-stack ERP architecture with autonomous Teacher, Principal, and Accounts AI agents operating on relational PostgreSQL data with strict RBAC.',
    metrics: [
      { label: 'Timetable Generation', value: '85s' },
      { label: 'Workflow Reduction', value: '93%' },
      { label: 'Data Isolation', value: '100%' },
    ],
    stack: ['Next.js', 'PostgreSQL', 'LangChain', 'Prisma', 'Tailwind CSS', 'RBAC'],
    link: '/school-erp',
    linkText: 'Explore School ERP System',
  },
  {
    id: 'attendance-system',
    title: 'High-Volume Attendance & Biometrics',
    category: 'Education · IoT Telemetry · Distributed Queues',
    icon: Radio,
    accent: 'text-emerald-500 dark:text-emerald-400',
    borderHover: 'hover:border-emerald-500/40',
    description: 'A distributed edge attendance platform designed to ingest thousands of RFID, BLE, and biometric events during rapid morning check-in windows without dropped frames.',
    problem: 'Handling 2,000+ students and staff streaming through entry gates simultaneously within 15-minute peak intervals.',
    solution: 'Engineered edge readers with local buffering to Kafka streams, asynchronous PostgreSQL writes, and instant parent WhatsApp broadcast dispatches.',
    metrics: [
      { label: 'Check-in Latency', value: '< 0.4s' },
      { label: 'Parent Alert Delay', value: '< 10s' },
      { label: 'Ingestion Uptime', value: '99.99%' },
    ],
    stack: ['RFID', 'Bluetooth LE', 'Apache Kafka', 'PostgreSQL', 'Node.js', 'WhatsApp API'],
    link: '/attendance-management',
    linkText: 'View Attendance Case Study',
  },
  {
    id: 'parent-mobile',
    title: 'Parent & Student Mobile Platform',
    category: 'Mobile · Education · Real-Time Sync',
    icon: Smartphone,
    accent: 'text-indigo-500 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-500/40',
    description: 'An offline-first mobile application providing real-time school notices, homework submissions, biometric attendance status, and instant tuition fee payments.',
    problem: 'Unreliable internet connectivity in residential areas leading to failed payment receipts and lost communications.',
    solution: 'Implemented local SQLite database syncing with optimistic UI updates and background reconciliation once connection re-establishes.',
    metrics: [
      { label: 'Parent Engagement', value: '99.4%' },
      { label: 'Offline Sync Lag', value: 'Sub-second' },
      { label: 'Payment Success', value: '99.8%' },
    ],
    stack: ['React Native', 'SQLite', 'Firebase Cloud Messaging', 'Razorpay', 'Node.js'],
    link: '/parent-app',
    linkText: 'View Mobile Platform Case Study',
  },
  {
    id: 'exam-controller',
    title: 'Automated Examination Controller',
    category: 'Education · Algorithmic Optimization · Heuristics',
    icon: CalendarClock,
    accent: 'text-purple-500 dark:text-purple-400',
    borderHover: 'hover:border-purple-500/40',
    description: 'A constraint-satisfaction heuristic solver resolving complex teacher invigilation duty, room capacities, and multi-grade exam schedules automatically.',
    problem: 'Managing thousands of permutations between subjects, teacher leave schedules, and classroom restrictions taking 10+ manual staff days.',
    solution: 'Custom heuristic constraint engine directly integrated into the web dashboard that guarantees zero room and teacher conflicts.',
    metrics: [
      { label: 'Schedule Solve Time', value: '85s' },
      { label: 'Conflict Rate', value: '0%' },
      { label: 'Admin Days Saved', value: '10 Days' },
    ],
    stack: ['Constraint Solver', 'Python', 'Node.js', 'PostgreSQL', 'Next.js'],
    link: '/examination-management',
    linkText: 'View Exam Controller Case Study',
  },
];

export default function BuiltForOperations() {
  return (
    <PourSection className="py-24 bg-slate-50 dark:bg-[#080f1e] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="pour-head flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Real-World Evidence
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
              Built for Real Operations
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
              We don&apos;t just build prototypes. These are production systems operating under daily user load, strict compliance requirements, and real business accountability.
            </p>
          </div>

          <Link
            href="/contact?subject=Portfolio+Architecture+Discussion"
            className="inline-flex items-center gap-2 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors shrink-0"
          >
            <span>Discuss your system requirements</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((cs) => {
            const Icon = cs.icon;
            return (
              <div
                key={cs.id}
                className={`pour-item group flex flex-col p-8 rounded-3xl bg-white dark:bg-[#0c1628] border border-slate-200 dark:border-slate-800 ${cs.borderHover} shadow-sm hover:shadow-xl dark:hover:shadow-2xl transition-all duration-200`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0">
                      <Icon className={`w-6 h-6 ${cs.accent}`} />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold block mb-0.5">
                        {cs.category}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {cs.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col flex-1">

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                  {cs.description}
                </p>

                {/* Problem vs Solution Summary */}
                <div className="space-y-3 mb-6 p-4 rounded-xl bg-slate-50 dark:bg-[#081120] border border-slate-100 dark:border-slate-800/80 text-xs">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] block mb-1">
                      Challenge:
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 leading-normal">
                      {cs.problem}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                    <span className="font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider text-[11px] block mb-1">
                      Engineering Solution:
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-normal font-medium">
                      {cs.solution}
                    </p>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-2 py-4 mb-6 border-y border-slate-100 dark:border-slate-800/80 text-center">
                  {cs.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white font-geist tabular-nums">
                        <ScrollMetric value={m.value} />
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cs.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-xs font-mono text-slate-600 dark:text-slate-400 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Link */}
                <div className="mt-auto pt-2">
                  <Link
                    href={cs.link}
                    className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors group"
                  >
                    <span>{cs.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </PourSection>
  );
}
