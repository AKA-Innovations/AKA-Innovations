'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Users2, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import Link from 'next/link';

const models = [
  {
    num: "01",
    title: "Build From Scratch",
    tagline: "End-to-end product engineering from zero to production.",
    icon: Rocket,
    accent: "text-cyan-500 dark:text-cyan-400",
    bgAccent: "bg-cyan-500/10",
    borderHover: "hover:border-cyan-500/40",
    description: "You bring the domain problem, business vision, and requirements. We take ownership of technical architecture, UX design, sprint development, testing, and cloud deployment.",
    idealFor: "Founders, early-stage ventures, or enterprise business units launching a new flagship software initiative.",
    deliverables: [
      "Technical architecture specification & data schemas",
      "Full Figma design system & interactive prototypes",
      "Production-ready Next.js / React Native / Cloud system",
      "Automated CI/CD pipelines & 100% source code handover",
    ],
    pricingModel: "Fixed-scope milestone phases or dedicated monthly squad",
    ctaText: "Start a Zero-to-One Build",
  },
  {
    num: "02",
    title: "Extend Your Engineering Team",
    tagline: "Augment your existing squad with specialized senior engineers.",
    icon: Users2,
    accent: "text-indigo-500 dark:text-indigo-400",
    bgAccent: "bg-indigo-500/10",
    borderHover: "hover:border-indigo-500/40",
    description: "Your in-house team maintains technical ownership of the roadmap. We plug directly into your Git repositories, Jira/Linear boards, and CI/CD pipelines to deliver complex initiatives.",
    idealFor: "Engineering leaders whose internal teams are overloaded with maintenance and need specialist velocity on critical features.",
    deliverables: [
      "Senior full-stack, distributed systems, or AI engineers",
      "Direct participation in your daily standups & code reviews",
      "Clear commit history inside your repositories",
      "Zero management friction or agency handoffs",
    ],
    pricingModel: "Dedicated sprint capacity retainer (per engineer / per squad)",
    ctaText: "Augment Your Squad",
  },
  {
    num: "03",
    title: "Modernize Existing Systems",
    tagline: "Relieve architectural bottlenecks without risky rewrites.",
    icon: RotateCcw,
    accent: "text-purple-500 dark:text-purple-400",
    bgAccent: "bg-purple-500/10",
    borderHover: "hover:border-purple-500/40",
    description: "Legacy code slowing your business down? We audit your architecture, identify query locks and memory leaks, decouple monoliths, and refactor progressively under zero downtime.",
    idealFor: "Established companies running mission-critical software that has become fragile, slow, or difficult to maintain.",
    deliverables: [
      "In-depth architectural & database bottleneck audit",
      "Strangler pattern progressive migration roadmap",
      "Database query optimization & caching tier insertion",
      "Modernized, decoupled API layer",
    ],
    pricingModel: "Fixed-price audit phase followed by modernization sprints",
    ctaText: "Schedule System Modernization",
  },
  {
    num: "04",
    title: "AI & Automation Transformation",
    tagline: "Embed measurable AI automation into your existing workflows.",
    icon: Sparkles,
    accent: "text-amber-500 dark:text-amber-400",
    bgAccent: "bg-amber-500/10",
    borderHover: "hover:border-amber-500/40",
    description: "You already have software and active users. We pinpoint high-value operational tasks (document intake, triage, reporting) and build custom AI agents and RAG pipelines that cut manual hours.",
    idealFor: "Businesses wanting to unlock immediate ROI with AI without rebuilding their underlying software.",
    deliverables: [
      "Workflow automation feasibility & ROI assessment",
      "Custom RAG search or agentic pipeline integration",
      "Private vector database and document parser pipeline",
      "Operational staff dashboard & accuracy monitoring",
    ],
    pricingModel: "Phased prototype proof-of-concept to enterprise rollout",
    ctaText: "Explore AI Transformation",
  },
];

export default function EngagementModels() {
  return (
    <section id="engagement-models" className="py-24 bg-slate-50 dark:bg-[#091120] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Commercial Models
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            How We Work With You
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            Every business arrives at a different stage of maturity. We structure our engagements flexibly—whether you need a full-cycle technical partner, dedicated team extension, or targeted modernization.
          </p>
        </div>

        {/* 4 Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {models.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`flex flex-col p-8 rounded-3xl bg-white dark:bg-[#0c1628] border border-slate-200 dark:border-slate-800 ${m.borderHover} shadow-sm hover:shadow-xl dark:hover:shadow-2xl transition-all duration-200`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${m.bgAccent} border border-slate-200 dark:border-slate-800 flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${m.accent}`} />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase block">
                        MODEL {m.num}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {m.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-3">
                  {m.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                  {m.description}
                </p>

                {/* Ideal For pill */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081120] border border-slate-100 dark:border-slate-800/80 mb-6 text-xs">
                  <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px] block mb-1">
                    Best Suited For:
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    {m.idealFor}
                  </span>
                </div>

                {/* Deliverables checklist */}
                <div className="space-y-2 mb-6 flex-grow">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-2">
                    Key Engagement Outputs:
                  </span>
                  {m.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Commercial structure note */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 mb-6 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Structure: {m.pricingModel}</span>
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Engagement Model: ${m.title}`)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-all shadow-sm active:scale-98"
                  >
                    {m.ctaText}
                    <ArrowRight className="w-3.5 h-3.5" />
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
