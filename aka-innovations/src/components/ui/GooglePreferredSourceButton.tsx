"use client";

import React from "react";
import { ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";

interface GooglePreferredSourceProps {
  variant?: "badge" | "button" | "card";
  domain?: string;
  className?: string;
}

export function GooglePreferredSourceButton({
  variant = "button",
  domain = "akainnovations.com",
  className = "",
}: GooglePreferredSourceProps) {
  // Official Google Preferred Sources deeplink URL
  const googlePreferencesUrl = `https://www.google.com/preferences/source?q=${encodeURIComponent(domain)}`;

  // SVG Google 4-color 'G' icon
  const GoogleIcon = () => (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );

  // Variant 1: Compact Navbar / Header Badge
  if (variant === "badge") {
    return (
      <a
        href={googlePreferencesUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="cta"
        data-track-label="Google Preferred Source - Navbar"
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-750 dark:text-slate-200 shadow-sm transition-all hover:scale-105 ${className}`}
        title="Add AKA Innovations as a Preferred Source on Google"
      >
        <GoogleIcon />
        <span className="hidden sm:inline">Add to Google</span>
        <ExternalLink className="w-3 h-3 text-slate-400" />
      </a>
    );
  }

  // Variant 2: Standard CTA Button (Footer / Sidebar)
  if (variant === "button") {
    return (
      <a
        href={googlePreferencesUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="cta"
        data-track-label="Google Preferred Source - Button"
        className={`group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow transition-all hover:border-blue-400 dark:hover:border-blue-500 ${className}`}
      >
        <GoogleIcon />
        <span>Set as Preferred Source</span>
        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors" />
      </a>
    );
  }

  // Variant 3: Rich Engaging Callout Card (for Blog articles & High-Visibility Sections)
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-[#0d1527] dark:via-[#0a101f] dark:to-[#081226] p-6 shadow-md transition-all hover:border-blue-400/40 ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
              <GoogleIcon />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Google Search Preferred Source
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
            Follow AKA Innovations on Google Search
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Add <strong className="text-slate-900 dark:text-white font-medium">{domain}</strong> to your Google Source Preferences to get our latest software architecture deep-dives, School ERP updates, and engineering insights highlighted first in your search results and AI Overviews.
          </p>
        </div>

        <a
          href={googlePreferencesUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="cta"
          data-track-label="Google Preferred Source - Blog Card"
          className="shrink-0 inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
        >
          <GoogleIcon />
          <span>Add Preferred Source</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>

      {/* Trust pill footer */}
      <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Domain-level verified
        </span>
        <span>•</span>
        <span>Prioritized in Google Search & AI Overviews</span>
        <span>•</span>
        <span>No sign-up required</span>
      </div>
    </div>
  );
}
