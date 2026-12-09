"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  Database,
  GraduationCap,
  HeartPulse,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wheat,
} from "lucide-react";
import { useGsapContext } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface WorkspaceTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  ctaLabel: string;
  accent: string;
  modules: { label: string; detail: string; status: string }[];
  stack: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const WORKSPACE_TABS: WorkspaceTab[] = [
  {
    id: "custom",
    label: "Custom SaaS",
    badge: "Engineering Studio",
    title: "Full-Stack Web, Mobile & AI Systems",
    subtitle:
      "Production architectures designed directly with our Lucknow engineering team—from multi-tenant SaaS backends to role-based dashboards.",
    href: "/services",
    ctaLabel: "Explore Engineering Services",
    accent: "from-indigo-500 to-cyan-500",
    modules: [
      { label: "Multi-Tenant API Gateway", detail: "Typed REST / GraphQL + Auth", status: "Architecture" },
      { label: "Admin & Analytics Console", detail: "Role-based operational views", status: "Web App" },
      { label: "Workflow Automation", detail: "Scheduled jobs & AI pipelines", status: "Automation" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "AWS / Cloud"],
    icon: Layers,
  },
  {
    id: "school",
    label: "School OS",
    badge: "Standalone Product",
    title: "School Operating System",
    subtitle:
      "Unified campus operations covering attendance, fees, examinations, parent mobile access, and optional AI-assisted administrative workflows.",
    href: "/school-erp",
    ctaLabel: "Explore School OS",
    accent: "from-amber-500 to-orange-500",
    modules: [
      { label: "Attendance & Alerts", detail: "Class roster + parent updates", status: "Core Module" },
      { label: "Fee & Receipt Ledger", detail: "UPI links & itemized billing", status: "Core Module" },
      { label: "Exam & Report Cards", detail: "CBSE / ICSE grading scales", status: "Core Module" },
    ],
    stack: ["Web Portal", "Parent App", "Principal Console", "Role Permissions"],
    icon: GraduationCap,
  },
  {
    id: "farm",
    label: "Farm Mitra",
    badge: "Android Product",
    title: "Farm Mitra Offline Agri-Ledger",
    subtitle:
      "Offline-first Android ledger built for regional agricultural service providers with Bigha billing, Hinglish voice entry, FIFO settlement, and cloud sync.",
    href: "/farm-mitra",
    ctaLabel: "Explore Farm Mitra",
    accent: "from-teal-500 to-emerald-500",
    modules: [
      { label: "Offline SQLite Engine", detail: "Works with zero field signal", status: "v1.5.0 APK" },
      { label: "Hinglish Voice & Bigha Math", detail: "Tractor, water, spray & labor", status: "Field Ready" },
      { label: "Multi-Device Cloud Sync", detail: "Automatic encrypted backup", status: "Sync Active" },
    ],
    stack: ["Android APK", "Offline-First", "FIFO Ledger", "Cloud Backup"],
    icon: Wheat,
  },
  {
    id: "health",
    label: "Health Connect",
    badge: "Pilot Architecture",
    title: "Health Connect Care Platform",
    subtitle:
      "Continuous care coordination and telemetry-routing architecture designed for clinical pilot deployments and partner healthcare workflows.",
    href: "/producthealth",
    ctaLabel: "Explore Health Connect",
    accent: "from-cyan-500 to-blue-500",
    modules: [
      { label: "Triage Rule Engine", detail: "Configurable vitals thresholds", status: "Simulation" },
      { label: "Care Coordinator Console", detail: "Escalation & follow-up queues", status: "Pilot Ready" },
      { label: "Device Telemetry Sync", detail: "Structured patient readings", status: "API Layer" },
    ],
    stack: ["Telemetry API", "Role Access", "Audit Logging", "Pilot Configurable"],
    icon: HeartPulse,
  },
];

const WATER_DROPLETS = [
  { left: "7%", size: 10, delay: 0, bottom: "18%" },
  { left: "14%", size: 6, delay: 0.4, bottom: "32%" },
  { left: "23%", size: 12, delay: 0.2, bottom: "12%" },
  { left: "35%", size: 7, delay: 0.7, bottom: "26%" },
  { left: "48%", size: 9, delay: 0.1, bottom: "16%" },
  { left: "61%", size: 6, delay: 0.5, bottom: "34%" },
  { left: "72%", size: 11, delay: 0.3, bottom: "20%" },
  { left: "83%", size: 8, delay: 0.8, bottom: "28%" },
  { left: "91%", size: 10, delay: 0.15, bottom: "14%" },
];

export function Saas3DShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pourCurtainRef = useRef<HTMLDivElement>(null);
  const pourWaveBackRef = useRef<SVGSVGElement>(null);
  const pourWaveMidRef = useRef<SVGSVGElement>(null);
  const pourWaveFrontRef = useRef<SVGSVGElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const floatLeftRef = useRef<HTMLDivElement>(null);
  const floatRightRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("custom");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeTab =
    WORKSPACE_TABS.find((t) => t.id === activeId) ?? WORKSPACE_TABS[0];
  const ActiveIcon = activeTab.icon;

  // GSAP 3D perspective stage scrub + borderless 3-layer water slosh & rising glass droplets
  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current) return;

      if (pourWaveBackRef.current) {
        gsap.fromTo(
          pourWaveBackRef.current,
          { xPercent: -14, scaleY: 1.5 },
          {
            xPercent: 10,
            scaleY: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.35,
            },
          }
        );
      }

      if (pourWaveMidRef.current) {
        gsap.fromTo(
          pourWaveMidRef.current,
          { xPercent: 10, scaleY: 1.35 },
          {
            xPercent: -12,
            scaleY: 0.3,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.4,
            },
          }
        );
      }

      if (pourWaveFrontRef.current) {
        gsap.fromTo(
          pourWaveFrontRef.current,
          { xPercent: -8, scaleY: 1.6 },
          {
            xPercent: 12,
            scaleY: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.35,
            },
          }
        );
      }

      const droplets = sectionRef.current.querySelectorAll(".water-droplet");
      if (droplets.length > 0) {
        gsap.fromTo(
          droplets,
          { y: 45, opacity: 0.25, scale: 0.7 },
          {
            y: -90,
            opacity: 0.9,
            scale: 1.15,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 10%",
              scrub: 0.5,
            },
          }
        );
      }

      // 3D SaaS workspace tilts from angled perspective into flat focus as it rises over Hero
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          {
            rotateX: 16,
            scale: 0.92,
            y: 36,
            transformPerspective: 1400,
            transformOrigin: "center top",
          },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "top 22%",
              scrub: 0.6,
            },
          }
        );
      }

      if (floatLeftRef.current) {
        gsap.fromTo(
          floatLeftRef.current,
          { y: 40, x: -16, opacity: 0 },
          {
            y: -12,
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "top 25%",
              scrub: 0.8,
            },
          }
        );
      }

      if (floatRightRef.current) {
        gsap.fromTo(
          floatRightRef.current,
          { y: 55, x: 16, opacity: 0 },
          {
            y: -16,
            x: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "top 25%",
              scrub: 0.8,
            },
          }
        );
      }
    },
    sectionRef,
    []
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 5, ry: nx * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="saas-3d-heading"
      className="relative -mt-28 pt-28 overflow-visible font-geist"
    >
      {/* Borderless 3-layer organic water surface + rising glass droplets */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-28 overflow-hidden z-20">
        {/* Back cyan water wave */}
        <svg
          ref={pourWaveBackRef}
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[136%] -ml-[18%] h-full block origin-bottom"
        >
          <path
            d="M0,65 C180,10 360,105 540,52 C720,0 900,98 1080,45 C1260,-5 1350,80 1440,38 L1440,120 L0,120 Z"
            className="fill-cyan-400/15 dark:fill-cyan-400/15"
          />
        </svg>

        {/* Mid sky/indigo water wave */}
        <svg
          ref={pourWaveMidRef}
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[136%] -ml-[18%] h-full block origin-bottom"
        >
          <path
            d="M0,74 C210,18 420,108 660,55 C900,5 1140,95 1440,48 L1440,120 L0,120 Z"
            className="fill-sky-300/20 dark:fill-indigo-400/15"
          />
        </svg>

        {/* Front borderless frosted-glass water wave */}
        <svg
          ref={pourWaveFrontRef}
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-[136%] -ml-[18%] h-full block origin-bottom"
        >
          <path
            d="M0,80 C240,22 480,108 720,60 C960,12 1200,98 1440,52 L1440,120 L0,120 Z"
            className="fill-white/60 dark:fill-[#080c17]/60"
          />
        </svg>

        {/* Rising translucent water droplets on glass */}
        {WATER_DROPLETS.map((drop, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="water-droplet absolute rounded-full bg-gradient-to-br from-white/80 via-cyan-300/50 to-indigo-400/40 dark:from-cyan-200/70 dark:via-cyan-400/35 dark:to-transparent border border-white/50 dark:border-cyan-200/30 shadow-[0_0_10px_rgba(34,211,238,0.35)] backdrop-blur-sm"
            style={{
              left: drop.left,
              bottom: drop.bottom,
              width: `${drop.size}px`,
              height: `${drop.size}px`,
            }}
          />
        ))}
      </div>

      {/* Translucent frosted-glass screen rising on water over the fading Hero */}
      <div
        ref={pourCurtainRef}
        className="relative py-20 sm:py-24 px-4 lg:px-8 bg-white/60 dark:bg-[#080c17]/60 backdrop-blur-md"
      >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Interactive SaaS Workspace
          </span>
          <h2
            id="saas-3d-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Built like modern software, shipped for real operations
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Switch between our custom engineering capabilities and standalone products inside the interactive preview below.
          </p>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative"
          style={{ perspective: "1400px" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Floating 3D Left Badge */}
          <div
            ref={floatLeftRef}
            aria-hidden="true"
            className="hidden xl:flex items-center gap-2.5 absolute -left-10 -top-5 z-20 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-[#0d1424]/95 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-xl"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-900 dark:text-white">
                Direct Engineering
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                Full-stack &amp; Mobile
              </div>
            </div>
          </div>

          {/* Floating 3D Right Badge */}
          <div
            ref={floatRightRef}
            aria-hidden="true"
            className="hidden xl:flex items-center gap-2.5 absolute -right-10 -bottom-5 z-20 px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-[#0d1424]/95 backdrop-blur-xl border border-slate-200 dark:border-white/15 shadow-xl"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-900 dark:text-white">
                Production Ready
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                Web · Android · Cloud
              </div>
            </div>
          </div>

          {/* Main 3D SaaS Application Window */}
          <div
            ref={stageRef}
            className="rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white/85 dark:bg-[#0a0f1d]/85 backdrop-blur-2xl shadow-[0_30px_90px_rgba(15,23,42,0.12)] dark:shadow-[0_30px_100px_rgba(0,0,0,0.65)] overflow-hidden transition-transform duration-300 ease-out will-change-transform"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Window Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-slate-100/90 dark:bg-[#060912] border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  akainnovations.com / workspace-preview
                </span>
              </div>

              {/* Interactive Product Switcher Tabs */}
              <div
                role="tablist"
                aria-label="AKA SaaS Workspace Switcher"
                className="flex flex-wrap items-center gap-1 bg-white dark:bg-white/5 p-1 rounded-full border border-slate-200 dark:border-white/10"
              >
                {WORKSPACE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeId === tab.id}
                    onClick={() => setActiveId(tab.id)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold transition-all",
                      activeId === tab.id
                        ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SaaS Application Body */}
            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Overview Panel */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  <ActiveIcon className="w-3.5 h-3.5" />
                  <span>{activeTab.badge}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {activeTab.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeTab.subtitle}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeTab.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={activeTab.href}
                    className={cn(
                      "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r shadow-md hover:opacity-95 transition-opacity",
                      activeTab.accent
                    )}
                  >
                    <span>{activeTab.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Interactive 3D Module Stack */}
              <div className="lg:col-span-6 space-y-3">
                {activeTab.modules.map((mod, idx) => (
                  <div
                    key={mod.label}
                    className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-indigo-400/50 dark:hover:border-white/25 transition-all hover:-translate-y-0.5 shadow-sm"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
                        {idx === 0 ? (
                          <Database className="w-4 h-4" />
                        ) : idx === 1 ? (
                          <Smartphone className="w-4 h-4" />
                        ) : (
                          <Cpu className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {mod.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {mod.detail}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 shrink-0">
                      {mod.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
