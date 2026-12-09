"use client";

import React, { useEffect, useRef, useState } from "react";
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
import { useTheme } from "next-themes";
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

interface Bubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  wobble: number;
  alpha: number;
}

export function Saas3DShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentClipRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const floatLeftRef = useRef<HTMLDivElement>(null);
  const floatRightRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [activeId, setActiveId] = useState<string>("custom");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeTab =
    WORKSPACE_TABS.find((t) => t.id === activeId) ?? WORKSPACE_TABS[0];
  const ActiveIcon = activeTab.icon;

  // Real-time 60fps Canvas Liquid Physics + Synced Wavy Clip-Path ("Pour Scroll — fills up like a glass")
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const clipEl = contentClipRef.current;
    if (!section || !canvas || !clipEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      clipEl.style.clipPath = "none";
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const waveBandHeight = 96; // top region where the liquid meniscus ripples

    // Deterministic initial bubble particles inside the liquid
    const bubbles: Bubble[] = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 1.5 + (i % 4) * 1.1,
      speed: 0.25 + (i % 5) * 0.12,
      wobble: i * 0.8,
      alpha: 0.14 + (i % 4) * 0.07,
    }));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 400);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(section);

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let smoothVelocity = 0;
    let phase = 0;
    let rafId = 0;

    const onScroll = () => {
      const nowY = window.scrollY;
      scrollVelocity = Math.min(Math.abs(nowY - lastScrollY), 90);
      lastScrollY = nowY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = () => {
      rafId = requestAnimationFrame(render);

      // Decay scroll velocity smoothly so slosh settles naturally when scrolling stops
      scrollVelocity *= 0.9;
      smoothVelocity += (scrollVelocity - smoothVelocity) * 0.14;

      const isDark = resolvedTheme === "dark";
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Progress 0..1 as the top of the section travels from bottom of viewport to top
      const rawProgress = 1 - Math.max(0, Math.min(1, rect.top / vh));
      // Wave amplitude swells with scroll speed and settles gently as the glass fills
      const baseAmp = 10 + smoothVelocity * 0.42;
      const settleFactor = rawProgress > 0.92 ? (1 - rawProgress) / 0.08 : 1;
      const amp = Math.max(4, baseAmp * Math.max(0.35, settleFactor));

      phase += 0.032 + smoothVelocity * 0.0028;

      ctx.clearRect(0, 0, width, height);

      const midY = waveBandHeight * 0.52;
      const steps = 28;
      const wavePoints: { x: number; y: number }[] = [];

      // 1. Back translucent crest wave
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * width;
        const nx = (i / steps) * Math.PI * 2;
        const py =
          midY -
          6 +
          Math.sin(nx * 1.4 - phase * 0.85) * (amp * 0.78) +
          Math.cos(nx * 2.3 + phase * 0.5) * (amp * 0.35);
        ctx.lineTo(px, py);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = isDark
        ? "rgba(34, 211, 238, 0.10)"
        : "rgba(55, 74, 242, 0.08)";
      ctx.fill();

      // 2. Front liquid body wave (synced with content clipPath)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * width;
        const nx = (i / steps) * Math.PI * 2;
        const py =
          midY +
          Math.sin(nx * 1.5 + phase) * amp +
          Math.cos(nx * 2.8 - phase * 0.65) * (amp * 0.38);
        wavePoints.push({ x: (i / steps) * 100, y: py });
        ctx.lineTo(px, py);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      // Rich translucent liquid gradient so the fading hero remains subtly visible near the top
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (isDark) {
        grad.addColorStop(0, "rgba(8, 12, 23, 0.76)");
        grad.addColorStop(0.28, "rgba(8, 12, 23, 0.92)");
        grad.addColorStop(1, "rgba(8, 12, 23, 0.98)");
      } else {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.78)");
        grad.addColorStop(0.28, "rgba(255, 255, 255, 0.93)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0.98)");
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Soft luminous liquid meniscus highlight along the wave crest (no hard border)
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = wavePoints[i];
        const px = (pt.x / 100) * width;
        if (i === 0) ctx.moveTo(px, pt.y);
        else ctx.lineTo(px, pt.y);
      }
      ctx.strokeStyle = isDark
        ? "rgba(103, 232, 249, 0.28)"
        : "rgba(59, 130, 246, 0.24)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 3. Rising micro-bubbles & droplets inside the liquid
      for (const b of bubbles) {
        b.y -= (b.speed * (1 + smoothVelocity * 0.04)) / Math.max(height, 1);
        if (b.y < 0.06) {
          b.y = 0.98;
        }
        const bx =
          b.x * width + Math.sin(phase * 0.7 + b.wobble) * 10;
        const by = b.y * height;
        if (by > midY + amp + 6) {
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(165, 243, 252, ${b.alpha})`
            : `rgba(56, 189, 248, ${b.alpha * 1.25})`;
          ctx.fill();
        }
      }

      // Sync the rising content's clipPath to the exact live wave shape
      const polyPts = wavePoints
        .map((p) => `${p.x.toFixed(2)}% ${p.y.toFixed(1)}px`)
        .join(", ");
      clipEl.style.clipPath = `polygon(${polyPts}, 100% 100%, 0% 100%)`;
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [resolvedTheme]);

  // GSAP 3D perspective stage scrub as section rises into view
  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current) return;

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
      className="relative -mt-24 overflow-visible font-geist"
    >
      {/* Full-section 60fps Liquid Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />

      {/* Content clipped dynamically to the live sloshing waterline */}
      <div
        ref={contentClipRef}
        className="relative z-10 pt-28 pb-20 sm:pb-24 px-4 lg:px-8"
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
