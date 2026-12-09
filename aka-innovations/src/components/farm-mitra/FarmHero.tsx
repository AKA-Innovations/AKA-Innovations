"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CloudOff, Mic, ShieldCheck, Sprout } from "lucide-react";
import { useGsapContext } from "@/lib/gsap";
import { FarmScreensShowcase } from "./FarmScreensShowcase";

export interface FarmHeroContent {
  heroBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
}

export function FarmHero({ content }: { content?: FarmHeroContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current || !floatRef.current) return;
      gsap.to(floatRef.current, {
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    sectionRef,
    [],
  );

  const scrollToDemo = () => {
    const el = document.getElementById("farm-playground");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[88dvh] bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 flex items-center pt-28 pb-16 overflow-hidden font-geist border-b border-slate-100 dark:border-emerald-950/60 transition-colors duration-300"
    >
      {/* Subtle agricultural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-5">
                <Sprout className="w-3.5 h-3.5" />
                {content?.heroBadge || "Agri-Services & Farmer Ledger · Offline + Sync"}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] mb-5">
                {content?.heroTitle ||
                  "The Smart Bahi Khata Built for Farming Operations."}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
                {content?.heroSubtitle ||
                  "Built for irrigation suppliers, tractor contractors, spray teams, seed dealers, and farmers—track Bigha rates, speak Hinglish voice entries, and auto-settle pending bills with FIFO logic."}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-9">
                <Link
                  href={content?.primaryCtaUrl || "/contact?subject=Farm+Mitra"}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-[#0f766e] hover:bg-[#115e59] transition-all duration-150 active:scale-[0.97] shadow-lg shadow-teal-700/25"
                >
                  {content?.primaryCtaText || "Book Farm Mitra Demo"}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={scrollToDemo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-150 active:scale-[0.97]"
                >
                  {content?.secondaryCtaText || "Try Live Simulator"}
                </button>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CloudOff className="w-4 h-4 text-teal-600 dark:text-emerald-400" /> Works 100% Offline
                </span>
                <span className="flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-teal-600 dark:text-emerald-400" /> Hinglish &amp; Hindi Voice
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-emerald-400" /> Web PWA + iOS/Android
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive App Showcase */}
          <div ref={floatRef} className="lg:col-span-6 will-change-transform">
            <FarmScreensShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
