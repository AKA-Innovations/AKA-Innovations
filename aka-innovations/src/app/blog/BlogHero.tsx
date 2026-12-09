"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export function BlogHero() {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 90]);

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
      <motion.div 
        style={{ y: yParallax }}
        className="absolute inset-0 z-0 opacity-20 dark:opacity-25 pointer-events-none"
      >
        <Image
          src="/images/blog_editorial_hero_bg.png"
          alt="Editorial Background"
          fill
          className="object-cover scale-110"
          priority
        />
      </motion.div>

      <div className="container mx-auto px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <span className="font-doctor text-3xl text-amber-600 dark:text-amber-400 block mb-2 font-bold -rotate-1">
              ✍️ Architectural Essays & Systems Analysis
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6 font-newsreader">
              The AKA Engineering Journal
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-6 max-w-2xl mx-auto">
              Deep dives, system design patterns, and case studies on Agentic AI, School ERP architectures, continuous health telemetry, and modern web infrastructure.
            </p>

            <div className="mb-8 flex justify-center">
              <Link
                href="/blog/submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-amber-400 hover:bg-amber-300 text-slate-950 transition-all shadow-md shadow-amber-400/20 active:scale-95"
              >
                ✍️ Write & Submit Article for Review
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center gap-6 text-xs text-slate-500 font-mono">
              <span>PUBLISHED WEEKLY</span>
              <span>•</span>
              <span>PEER-REVIEWED CONTENT</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
