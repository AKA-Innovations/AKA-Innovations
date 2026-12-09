"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useGsapContext } from "@/lib/gsap";

export interface HeroSettings {
  headline?: string;
  supportingText?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
}

const PORTFOLIO_PILLARS = [
  {
    index: "01",
    title: "Custom Software & APIs",
    detail: "Full-stack web, mobile & AI workflows",
    href: "/services",
  },
  {
    index: "02",
    title: "School Operating System",
    detail: "Campus operations, fees & parent apps",
    href: "/school-erp",
  },
  {
    index: "03",
    title: "Farm Mitra",
    detail: "Offline agri-ledger with Hinglish voice",
    href: "/farm-mitra",
  },
  {
    index: "04",
    title: "Health Connect",
    detail: "Continuous care & triage architecture",
    href: "/producthealth",
  },
];

export function Hero({ settings }: { settings?: HeroSettings }) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  // Subtle 3D parallax motion values for ambient 3D orbital elements
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 180, damping: 24 });
  const orbitRotateX = useTransform(smoothY, [-0.5, 0.5], ["14deg", "-14deg"]);
  const orbitRotateY = useTransform(smoothX, [-0.5, 0.5], ["-16deg", "16deg"]);
  const gridShiftX = useTransform(smoothX, [-0.5, 0.5], ["14px", "-14px"]);
  const gridShiftY = useTransform(smoothY, [-0.5, 0.5], ["10px", "-10px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(nx);
    my.set(ny);
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  // GSAP 3D ScrollTrigger depth parallax
  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current) return;

      if (beamRef.current) {
        gsap.to(beamRef.current, {
          yPercent: 20,
          scale: 1.08,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (orbitRef.current) {
        gsap.to(orbitRef.current, {
          y: -50,
          rotateZ: 18,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -40,
          rotateX: 8,
          scale: 0.94,
          opacity: 0,
          transformPerspective: 1200,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "15% top",
            end: "82% top",
            scrub: true,
          },
        });
      }

      if (pillarsRef.current) {
        gsap.to(pillarsRef.current, {
          y: -20,
          rotateX: 4,
          opacity: 0,
          transformPerspective: 1200,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "25% top",
            end: "85% top",
            scrub: true,
          },
        });
      }
    },
    sectionRef,
    []
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col justify-between px-3 sm:px-8 lg:px-12 pt-24 sm:pt-36 pb-8 sm:pb-12 overflow-hidden bg-slate-50 dark:bg-[#05060b] font-geist transition-colors duration-300"
      style={{ perspective: "1400px" }}
    >
      {/* Interactive 3D Parallax Dot-Matrix Field */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.24]"
        style={{
          x: gridShiftX,
          y: gridShiftY,
          backgroundImage:
            "radial-gradient(circle, rgba(148,163,184,0.48) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 42%, black 20%, transparent 100%)",
        }}
      />

      {/* Top Subtle Aurora Beam */}
      <div
        ref={beamRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[80vw] max-w-[920px] h-[420px] rounded-full bg-gradient-to-b from-indigo-500/20 via-cyan-400/10 to-transparent blur-[110px]"
      />

      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.1), transparent 60%)`,
        }}
      />

      {/* Weightless Floating 3D Wireframe Orbit Rings behind the Editorial Headline */}
      <div
        ref={orbitRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        <motion.div
          style={{
            rotateX: orbitRotateX,
            rotateY: orbitRotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] opacity-40 dark:opacity-30"
        >
          {/* Outer tilted orbital ring */}
          <div
            className="absolute inset-0 rounded-full border border-indigo-400/25 dark:border-cyan-400/20"
            style={{ transform: "rotateX(68deg) rotateY(14deg)" }}
          />
          {/* Inner counter-tilted orbital ring */}
          <div
            className="absolute inset-12 rounded-full border border-slate-400/25 dark:border-indigo-400/25"
            style={{ transform: "rotateX(64deg) rotateY(-18deg) translateZ(24px)" }}
          />
          {/* Subtle 3D orbital node */}
          <div
            className="absolute top-1/2 left-4 w-2.5 h-2.5 rounded-full bg-cyan-400/70 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
            style={{ transform: "translateZ(40px)" }}
          />
          <div
            className="absolute top-1/3 right-8 w-2 h-2 rounded-full bg-indigo-400/70 shadow-[0_0_14px_rgba(129,140,248,0.8)]"
            style={{ transform: "translateZ(30px)" }}
          />
        </motion.div>
      </div>

      {/* Main Centered Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto py-8 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/profile"
            className="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 dark:bg-white/[0.06] border border-slate-200/90 dark:border-white/15 backdrop-blur-md text-xs font-medium text-slate-700 dark:text-slate-200 shadow-sm hover:border-slate-300 dark:hover:border-white/30 transition-all mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Software Engineering &amp; Product Studio</span>
            <span className="text-slate-300 dark:text-white/20">|</span>
            <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold">
              AKA Profile
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl lg:text-[4.15rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.06] mb-6"
        >
          {settings?.headline ? (
            settings.headline
          ) : (
            <>
              We design and engineer{" "}
              <span className="bg-gradient-to-r from-[#374af2] via-[#7861b5] to-cyan-500 bg-clip-text text-transparent">
                software products
              </span>{" "}
              and custom systems.
            </>
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal mb-9"
        >
          {settings?.supportingText ||
            "AKA Innovations partners with businesses and organizations to build web platforms, mobile apps, and AI-enabled workflows—alongside standalone products like School OS, Farm Mitra, and Health Connect."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-3.5 justify-center items-center w-full sm:w-auto"
        >
          <Link
            href={settings?.primaryCtaUrl || "/contact?subject=Custom+Software+Project"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm shadow-lg hover:opacity-90 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>{settings?.primaryCtaText || "Discuss a project"}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            href={settings?.secondaryCtaUrl || "/products"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/80 dark:bg-white/[0.06] text-slate-900 dark:text-white font-semibold text-sm border border-slate-200 dark:border-white/15 hover:bg-white dark:hover:bg-white/10 backdrop-blur-md transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>{settings?.secondaryCtaText || "View Our Products"}</span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom Architectural Pillar Strip with Interactive 3D Hover Tilt */}
      <motion.div
        ref={pillarsRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-6xl mx-auto pt-8 border-t border-slate-200/80 dark:border-white/10 will-change-transform"
        style={{ perspective: "1000px" }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PORTFOLIO_PILLARS.map((item, idx) => {
            const active = hoveredIdx === idx;
            return (
              <motion.div
                key={item.index}
                whileHover={{
                  y: -6,
                  rotateX: 6,
                  rotateY: idx < 2 ? 4 : -4,
                  scale: 1.02,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group relative block pt-3 pb-3.5 px-3 rounded-2xl border border-transparent hover:border-slate-200/80 dark:hover:border-white/15 hover:bg-white/75 dark:hover:bg-white/[0.04] hover:shadow-lg transition-all duration-300"
                >
                  {/* Top animated accent rule */}
                  <span
                    aria-hidden="true"
                    className={`block h-[2px] w-full mb-3 rounded-full transition-all duration-300 ${
                      active
                        ? "bg-gradient-to-r from-[#374af2] to-cyan-500"
                        : "bg-slate-200 dark:bg-white/10"
                    }`}
                  />
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] tracking-widest text-slate-400 dark:text-slate-500">
                      {item.index}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.detail}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
