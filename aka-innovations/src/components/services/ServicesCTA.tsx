'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageSquareCode } from 'lucide-react';
import { PourSection } from '@/components/ui/PourSection';

export interface ServicesCTAContent {
  ctaBadge?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaPrimaryText?: string;
  ctaPrimaryUrl?: string;
  ctaSecondaryText?: string;
  ctaSecondaryUrl?: string;
}

export default function ServicesCTA({ content }: { content?: ServicesCTAContent }) {
  return (
    <PourSection className="py-28 bg-white dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist text-center transition-colors duration-300 relative overflow-hidden">
      {/* Subtle ambient light behind CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 max-w-4xl relative z-10 pour-head">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6">
          <MessageSquareCode className="w-4 h-4" />
          {content?.ctaBadge || "Direct Engineering Access"}
        </span>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.12]">
          {content?.ctaTitle || "Have a difficult software problem?"}
        </h2>

        {/* Narrative Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed mb-10 max-w-2xl mx-auto">
          {content?.ctaSubtitle ||
            "Tell us what you're trying to build, what isn't working, or where your existing system is struggling. We'll help you determine the right architecture, scope the work, and identify the fastest path to production."}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Link
            href={content?.ctaPrimaryUrl || "/contact?subject=Talk+to+an+Engineer"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all duration-150 active:scale-[0.97] text-base shadow-lg shadow-cyan-400/25"
          >
            {content?.ctaPrimaryText || "Talk to an Engineer"}
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            href={content?.ctaSecondaryUrl || "/contact?subject=Architecture+Review"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-150 active:scale-[0.97] text-base"
          >
            {content?.ctaSecondaryText || "Request Architecture Review"}
          </Link>
        </div>

        {/* Underline Subtext Guarantee */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="text-slate-800 dark:text-slate-200 font-semibold">
            No sales handoff
          </span>
          <span>·</span>
          <span className="text-slate-800 dark:text-slate-200 font-semibold">
            Direct engineering conversation
          </span>
          <span>·</span>
          <span className="text-slate-800 dark:text-slate-200 font-semibold">
            Fixed-scope discovery
          </span>
        </div>
      </div>
    </PourSection>
  );
}
