'use client';

import React, { useRef } from 'react';
import {
  GitBranch,
  Gauge,
  ShieldCheck,
  Activity,
  KeyRound,
  Server,
} from 'lucide-react';
import { pourSectionReveal, useGsapContext } from '@/lib/gsap';

const engineeringStandards = [
  {
    icon: Server,
    title: 'Production-Ready Architecture',
    desc: 'Decoupled, modular system design built for horizontal scaling and high availability under sustained loads.',
  },
  {
    icon: GitBranch,
    title: 'Automated CI/CD Pipelines',
    desc: 'Continuous automated test suites, linting enforcement, and zero-downtime blue/green deployment workflows.',
  },
  {
    icon: Gauge,
    title: 'Load & Stress Benchmarking',
    desc: 'Simulated high-concurrency traffic testing to eliminate database lock contention and memory leaks prior to launch.',
  },
  {
    icon: KeyRound,
    title: 'Strict RBAC & Security Reviews',
    desc: 'Granular role-based access control, cryptographic password hashing, parameterized queries, and threat surface audits.',
  },
  {
    icon: Activity,
    title: 'Observability & APM Telemetry',
    desc: 'Real-time performance monitoring, distributed tracing, structured error logging, and proactive alert thresholds.',
  },
  {
    icon: ShieldCheck,
    title: '100% Code Ownership Handover',
    desc: 'Zero proprietary lock-in. Full Git repository, architecture diagrams, and deployment credentials transferred directly to you.',
  },
];

const techCategories = [
  {
    category: 'Languages & Runtimes',
    items: ['TypeScript', 'Python', 'Go', 'Node.js', 'Swift', 'Kotlin'],
  },
  {
    category: 'Frontend & Mobile',
    items: ['Next.js', 'React', 'React Native', 'Tailwind CSS', 'Framer Motion', 'Figma'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['Docker', 'Kubernetes', 'AWS', 'Cloudflare', 'Vercel', 'GitHub Actions'],
  },
  {
    category: 'Databases & Queues',
    items: ['PostgreSQL', 'Redis', 'Prisma ORM', 'Apache Kafka', 'RabbitMQ', 'SQLite'],
  },
  {
    category: 'AI & Data Engineering',
    items: ['PyTorch', 'LangChain', 'OpenAI API', 'Claude API', 'vLLM', 'pgvector'],
  },
];

export default function ServicesTrust() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      if (!sectionRef.current) return;
      pourSectionReveal(sectionRef.current);
    },
    sectionRef,
    []
  );

  return (
    <section ref={sectionRef} className="py-24 bg-white dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Section 1: Credible Engineering Standards */}
        <div className="pour-head max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Quality Assurance
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            Engineering Standards We Stand Behind
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            No empty marketing slogans or unsubstantiated badges. We enforce measurable, professional software engineering practices across every repository we touch.
          </p>
        </div>

        {/* 6 Engineering Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {engineeringStandards.map((std) => {
            const Icon = std.icon;
            return (
              <div
                key={std.title}
                className="pour-item p-6 rounded-2xl bg-slate-50 dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 dark:hover:border-cyan-400/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {std.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {std.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Section 2: Technology Stack (Categorized evidence after value prop) */}
        <div className="pt-16 border-t border-slate-200 dark:border-slate-800">
          <div className="pour-head text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block mb-2">
              Technology Portfolio
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Engineered With Proven Production Stacks
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
              We select tools based on system constraints, performance requirements, and long-term maintainability—not short-lived trends.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {techCategories.map((cat, cIdx) => (
              <div
                key={cIdx}
                className="pour-item p-5 rounded-2xl bg-slate-50 dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800"
              >
                <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3 pb-2 border-b border-slate-200/80 dark:border-slate-800/80">
                  {cat.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item, iIdx) => (
                    <span
                      key={iIdx}
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-[#070e1b] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
