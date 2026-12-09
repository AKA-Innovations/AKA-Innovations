'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Cpu, Globe, Smartphone, Layers, Sparkles } from 'lucide-react';
import { useGsapContext } from '@/lib/gsap';

export interface ServicesHeroContent {
  heroBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
}

export default function ServicesHero({ content }: { content?: ServicesHeroContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current || !bgRef.current) return;
      gsap.to(bgRef.current, {
        y: 80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    sectionRef,
    []
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative min-h-[85dvh] bg-slate-950 text-white flex items-center pt-32 pb-20 overflow-hidden font-geist">
      {/* Background Gradient & Ambient Glows */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 opacity-30 pointer-events-none will-change-transform"
      >
        <Image
          src="/images/services_hero_parallax.png"
          alt="Engineering Services Parallax Background"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/90 to-slate-950" />
      </div>

      {/* Subtle radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Tagline Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              {content?.heroBadge || "Product-First Engineering Partner"}
            </span>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-6">
              {content?.heroTitle || "We Build the Systems Your Business Runs On."}
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed mb-10 max-w-3xl mx-auto">
              {content?.heroSubtitle ||
                "From AI-powered workflows to enterprise platforms, mobile applications, and scalable cloud infrastructure, AKA designs and engineers software that is built for real-world operations—not just demos."}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
              <Link
                href={content?.primaryCtaUrl || "/contact?subject=New+Project"}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all duration-150 active:scale-[0.97] text-base shadow-lg shadow-cyan-400/25"
              >
                {content?.primaryCtaText || "Start a Project"}
                <ArrowRight className="w-5 h-5" />
              </Link>

              <button
                onClick={() => scrollToSection('what-we-build')}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-slate-200 bg-slate-900/90 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 transition-all duration-150 active:scale-[0.97] text-base backdrop-blur-sm"
              >
                {content?.secondaryCtaText || "Explore Capabilities"}
              </button>
            </div>

            {/* Disciplines Underline Navigation */}
            <div className="pt-8 border-t border-slate-800/80">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4">
                Core Engineering Capabilities
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium text-slate-300">
                <button
                  onClick={() => scrollToSection('capabilities-ai')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors flex items-center gap-2"
                >
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  AI & Automation
                </button>
                <button
                  onClick={() => scrollToSection('capabilities-cloud')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors flex items-center gap-2"
                >
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  Web & Cloud
                </button>
                <button
                  onClick={() => scrollToSection('capabilities-mobile')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors flex items-center gap-2"
                >
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                  Mobile & IoT
                </button>
                <button
                  onClick={() => scrollToSection('capabilities-saas')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-purple-500/50 hover:text-purple-300 transition-colors flex items-center gap-2"
                >
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  SaaS & ERP
                </button>
                <button
                  onClick={() => scrollToSection('capabilities-design')}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 hover:text-amber-300 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Product Design
                </button>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
