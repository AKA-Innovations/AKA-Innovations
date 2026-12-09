'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pourSectionReveal, useGsapContext } from '@/lib/gsap';
import { 
  Search, 
  Compass, 
  Layers, 
  ShieldCheck, 
  Rocket, 
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

const steps = [
  {
    num: "01",
    phase: "Discover",
    icon: Search,
    title: "Understand Business, Users, & Constraints",
    desc: "We dive deep into your operational bottlenecks, user workflows, data dependencies, technical debt, and business constraints before writing a single line of production code.",
    checklist: [
      "Operational workflow & domain modeling",
      "Technical debt & legacy codebase audit",
      "Concurrency & latency requirement baselines",
      "Risk assessment & compliance scoping",
    ],
    deliverable: "Technical Scope & Discovery Blueprint",
  },
  {
    num: "02",
    phase: "Architect",
    icon: Compass,
    title: "Define Architecture, Data Model, & Delivery Plan",
    desc: "We engineer modular microservices, relational database schemas, event streaming topologies, and API contracts built for horizontal scale and zero single points of failure.",
    checklist: [
      "Modular system architecture & service boundaries",
      "Relational database schemas & indexing plan",
      "API contracts & authentication flows",
      "Milestone roadmap with fixed delivery dates",
    ],
    deliverable: "System Architecture Specification (ADR)",
  },
  {
    num: "03",
    phase: "Design & Build",
    icon: Layers,
    title: "Iterative, Production-Ready Sprint Delivery",
    desc: "We design high-craft user interfaces in Figma and build in rapid 2-week sprints with automated continuous integration, staging builds, and direct engineer demos.",
    checklist: [
      "Design systems, tokens & interactive prototypes",
      "2-week production-grade development sprints",
      "Continuous automated CI/CD pipeline integration",
      "Weekly live staging demos for direct stakeholder review",
    ],
    deliverable: "Working Staging Builds Every 2 Weeks",
  },
  {
    num: "04",
    phase: "Validate",
    icon: ShieldCheck,
    title: "Performance, Security, & Quality Assurance",
    desc: "Rigorous load testing, security audits, accessibility verification, and end-to-end regression test suites ensure the system can withstand peak operational pressure.",
    checklist: [
      "Load & stress testing under concurrency spikes",
      "Security reviews & RBAC penetration testing",
      "WCAG 2.1 AAA accessibility & cross-device checks",
      "Automated unit, integration, and E2E suites",
    ],
    deliverable: "Validation & Benchmark Sign-Off Report",
  },
  {
    num: "05",
    phase: "Launch",
    icon: Rocket,
    title: "Zero-Downtime Deployment & Handover",
    desc: "We execute zero-downtime blue/green deployment, configure APM observability metrics, and deliver complete documentation with full intellectual property handover.",
    checklist: [
      "Zero-downtime blue/green or canary rollout",
      "Real-time APM telemetry, logging & automated alerts",
      "Database migration verification & rollback safety",
      "100% source code repository & credentials handover",
    ],
    deliverable: "Stable Production System & Handover Kit",
  },
  {
    num: "06",
    phase: "Evolve",
    icon: RefreshCw,
    title: "Continuous Optimization & New Capabilities",
    desc: "Engineering doesn't stop at launch. We monitor production performance, optimize database queries as volume grows, and iterate on AI enhancements and features.",
    checklist: [
      "Continuous APM observability & query optimization",
      "Feature roadmap iterations & AI automation expansions",
      "Infrastructure cost optimization & autoscaling tuning",
      "Dedicated tier-3 engineering escalation support",
    ],
    deliverable: "Ongoing Performance Reviews & Feature Updates",
  },
];

export default function DeliveryMethodology() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const currentStep = steps[activeStep];
  const StepIcon = currentStep.icon;

  useGsapContext(
    () => {
      if (!sectionRef.current) return;
      pourSectionReveal(sectionRef.current);
    },
    sectionRef,
    []
  );

  return (
    <section ref={sectionRef} id="how-we-work" className="py-24 bg-white dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="pour-head max-w-3xl mx-auto text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Structured Delivery Pipeline
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            From Problem → Production
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            A disciplined 6-stage engineering process designed to de-risk complex builds, maintain total transparency, and ensure your software runs with rock-solid predictability.
          </p>
        </div>

        {/* 6 Step Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={st.num}
                onClick={() => setActiveStep(idx)}
                className={`pour-item p-4 rounded-2xl border text-left transition-all duration-150 active:scale-[0.98] ${
                  isActive
                    ? 'bg-cyan-500/10 border-cyan-500/50 shadow-md ring-1 ring-cyan-500/30'
                    : 'bg-slate-50 dark:bg-[#0c1424] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[11px] font-mono font-bold ${isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}`}>
                    STEP {st.num}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400'}`} />
                </div>
                <h3 className={`text-xs sm:text-sm font-bold truncate ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                  {st.phase}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Interactive Pipeline Progress Track */}
        <div className="w-full h-1 rounded-full bg-slate-200/70 dark:bg-slate-800/80 overflow-hidden mb-8">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-emerald-400 rounded-full"
            initial={false}
            animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* Active Stage Detail Panel */}
        <div className="rounded-3xl bg-slate-50 dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-8 lg:p-12 shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Left description */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                    <StepIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider block">
                      Phase {currentStep.num} — {currentStep.phase}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Key Milestone Output: {currentStep.deliverable}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {currentStep.title}
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {currentStep.desc}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5 text-slate-900 dark:text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Zero Black-Box Development
                  </span>
                  <span>•</span>
                  <span>Direct Slack/Teams Channel</span>
                </div>
              </div>

              {/* Right checklist box */}
              <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#070e1b] p-6 lg:p-7 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Phase Checkpoints & Gates
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-cyan-600 dark:text-cyan-400">
                    STAGE {currentStep.num}/06
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  {currentStep.checklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 text-xs">
                  <span className="font-bold text-slate-500 uppercase tracking-widest text-[10px] block mb-0.5">
                    Signed-off Deliverable:
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {currentStep.deliverable}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
