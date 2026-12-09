"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  CloudOff,
  Download,
  Droplet,
  Laptop,
  Lock,
  MapPin,
  Mic,
  RefreshCw,
  Smartphone,
  Sprout,
  Tablet,
  Tractor,
  Users,
  Wheat,
  X,
} from "lucide-react";
import { PourSection } from "@/components/ui/PourSection";
import { FARM_FAQS } from "./farmFaqData";

export interface FarmComparisonContent {
  featuresTitle?: string;
  featuresSubtitle?: string;
  comparisonBadge?: string;
  comparisonTitle?: string;
  comparisonSubtitle?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaPrimaryText?: string;
  ctaPrimaryUrl?: string;
  apkUrl?: string;
  apkVersion?: string;
  apkSize?: string;
  syncTitle?: string;
  syncSubtitle?: string;
}

const FEATURES = [
  {
    icon: Calculator,
    title: "Bigha × Rate Auto-Math",
    desc: "Set custom per-Bigha rates for Water (₹100), Tractor (₹800), Spray, Seeds, and Labor. Enter 0.5 Bigha steps with zero manual calculation.",
  },
  {
    icon: Mic,
    title: "Hinglish & Hindi Voice Input",
    desc: 'Speak naturally like "Ramveer ko 3 bigha paani diya" or "Sukhwinder 1500 jama" and FarmMitra extracts farmer, work, crop & quantity.',
  },
  {
    icon: Check,
    title: "FIFO Oldest-First Settlement",
    desc: "Lump-sum payments via Cash, UPI, or Bank transfer automatically settle oldest pending service entries first and track advance credit.",
  },
  {
    icon: RefreshCw,
    title: "Multi-Device Cloud Sync",
    desc: "Record work on a field driver's phone and inspect balances instantly on the owner's mobile, tablet, or Web PWA using the same 4-digit PIN.",
  },
  {
    icon: MapPin,
    title: "Village & Crop Analytics",
    desc: "Filter accounts by Gaon (Village), track revenue by Gehun, Dhan, Ganna, or Aaloo, and spot dues older than 30 days in seconds.",
  },
  {
    icon: CloudOff,
    title: "100% Offline Queue + WhatsApp",
    desc: "Saves entries locally in IndexedDB & SQLite even with zero tower in remote fields, plus sends 1-tap WhatsApp balance alerts.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Land Area & Rate Calculation",
    farmMitra: "Native Bigha × Rate/Bigha auto-total (e.g. 2.5 × ₹800)",
    khatabook: "Flat rupee entry only; calculate externally first",
  },
  {
    feature: "Service & Crop Tracking",
    farmMitra: "Tags Water, Tractor, Spray, Seeds, Labor + Crop (Wheat/Paddy)",
    khatabook: "Generic '+ Gave / - Got' with free-form memo text",
  },
  {
    feature: "Bill Settlement Logic",
    farmMitra: "FIFO allocates payments to oldest jobs first (Paid/Partial/Pending)",
    khatabook: "Single running balance; cannot close specific older jobs",
  },
  {
    feature: "Multi-Device Field Sync",
    farmMitra: "Instant Android APK + Web PWA sync with offline batch reconciliation",
    khatabook: "Built primarily as single-shop online cashbook",
  },
  {
    feature: "Village & Overdue Intelligence",
    farmMitra: "Filter by Gaon (Village) & flag >30-day overdue accounts",
    khatabook: "One mixed contact list sorted only by net balance",
  },
  {
    feature: "Voice Entry in Regional Hinglish",
    farmMitra: 'Auto-parses "3 bigha paani" into structured service & area fields',
    khatabook: "Requires manual number & keypad entry",
  },
];

const TARGET_PERSONAS = [
  {
    icon: Droplet,
    role: "Irrigation & Tubewell Owners",
    pain: "Tracking hourly/bigha water supply per crop season across 30+ farmers without disputes.",
    win: "Sets Water rate once; records every Paani entry by crop & settles bills via FIFO at harvest.",
  },
  {
    icon: Tractor,
    role: "Tractor & Harvester Contractors",
    pain: "Remembering which half-bigha ploughing or rotavator run is still unpaid weeks later.",
    win: "Voice-logs every tractor trip in seconds from the driver seat with multi-device sync to the owner.",
  },
  {
    icon: Wheat,
    role: "Seeds, Khad & Spray Suppliers",
    pain: "Managing seasonal credit until mandi harvest without losing itemized delivery proof.",
    win: "Shares crop-tagged itemized WhatsApp summaries & highlights >30-day overdue buyers.",
  },
  {
    icon: Users,
    role: "Farmers & Co-op Groups",
    pain: "Confusion over total pending khata across multiple workers, fertilizers, and part-payments.",
    win: "Transparent trilingual (Hindi/Hinglish/English) receipts with 4-digit PIN privacy.",
  },
];

export function FarmComparisonAndCTA({
  content,
}: {
  content?: FarmComparisonContent;
}) {
  const [view, setView] = useState<"compare" | "personas">("compare");
  const [syncStage, setSyncStage] = useState<"offline" | "synced">("synced");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const apkUrl = content?.apkUrl || "/downloads/FarmMitra-v1.5.0.apk";
  const apkVersion = content?.apkVersion || "v1.5.0";
  const apkSize = content?.apkSize || "56 MB";

  return (
    <>
      {/* 1. Core Capabilities */}
      <PourSection
        aria-labelledby="farm-features-heading"
        className="py-20 bg-slate-50 dark:bg-[#081916] text-slate-900 dark:text-slate-100 font-geist transition-colors duration-300"
      >
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="pour-head max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-800 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Sprout className="w-3.5 h-3.5" aria-hidden="true" /> Field-Ready Engineering
            </span>
            <h2
              id="farm-features-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
            >
              {content?.featuresTitle || "Everything Khatabook Misses for Agriculture"}
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {content?.featuresSubtitle ||
                "Farm Mitra understands crops, bighas, villages, seasonal billing cycles, multi-device sync, and regional voice commands out of the box."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="pour-item rounded-2xl bg-white dark:bg-[#0c211d] border border-slate-200 dark:border-emerald-900/50 p-6 shadow-sm hover:border-teal-500/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-950/60 border border-teal-200 dark:border-emerald-800/60 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-teal-700 dark:text-emerald-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {feat.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </PourSection>

      {/* 2. Multi-Device Cloud Sync + Direct Android APK Download Band */}
      <PourSection
        id="multi-device-sync"
        aria-labelledby="farm-sync-heading"
        className="py-20 bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist border-t border-slate-200 dark:border-emerald-950/60 transition-colors duration-300"
      >
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Multi-Device Cloud Sync Architecture Card */}
            <div className="pour-item lg:col-span-7 rounded-3xl bg-slate-50 dark:bg-[#0a1d1a] border border-slate-200 dark:border-emerald-900/50 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Multi-Device Sync Engine
                  </span>

                  <div
                    role="tablist"
                    aria-label="Simulate Sync Connectivity State"
                    className="inline-flex rounded-lg bg-white dark:bg-slate-900 p-0.5 border border-slate-200 dark:border-slate-800 text-[11px] font-bold"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={syncStage === "offline"}
                      onClick={() => setSyncStage("offline")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        syncStage === "offline"
                          ? "bg-amber-600 text-white"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      In Field (0-Signal)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={syncStage === "synced"}
                      onClick={() => setSyncStage("synced")}
                      className={`px-2.5 py-1 rounded-md transition-colors ${
                        syncStage === "synced"
                          ? "bg-[#0f766e] text-white"
                          : "text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      Cloud Synced (Live)
                    </button>
                  </div>
                </div>

                <h2
                  id="farm-sync-heading"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
                >
                  {content?.syncTitle || "Log In Anywhere. Multi-Device Cloud Sync Built In."}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  {content?.syncSubtitle ||
                    "Record Bigha work offline on a field Android phone—automatically reconcile & sync live across your owner phone, tablet, and Web PWA using your 4-digit PIN."}
                </p>
              </div>

              {/* 3-Node Live Device Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white dark:bg-[#071512] border border-slate-200 dark:border-emerald-900/50">
                  <div className="flex items-center justify-between mb-2">
                    <Smartphone className="w-5 h-5 text-teal-700 dark:text-emerald-400" aria-hidden="true" />
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 dark:bg-emerald-950/60 text-teal-800 dark:text-emerald-300">
                      Device 1
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Field Android Phone</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    {syncStage === "offline"
                      ? "Saved in local SQLite queue (+1 Water entry)"
                      : "Batch queue pushed · 0 pending"}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[#071512] border border-slate-200 dark:border-emerald-900/50">
                  <div className="flex items-center justify-between mb-2">
                    <Cloud className="w-5 h-5 text-teal-700 dark:text-emerald-400" aria-hidden="true" />
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        syncStage === "offline"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                      }`}
                    >
                      {syncStage === "offline" ? "Queued" : "Synced"}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">FIFO Cloud Ledger</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    Reconciles farmers, villages &amp; oldest-first dues automatically
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[#071512] border border-slate-200 dark:border-emerald-900/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1 text-teal-700 dark:text-emerald-400">
                      <Tablet className="w-4 h-4" aria-hidden="true" />
                      <Laptop className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 dark:bg-emerald-950/60 text-teal-800 dark:text-emerald-300">
                      Device 2+
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Owner Tablet &amp; Web</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                    {syncStage === "offline"
                      ? "Shows last snapshot until field signal returns"
                      : "Instant live totals & WhatsApp reminders ready"}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Android APK Download Card */}
            <div
              id="download-apk"
              className="pour-item lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#0f766e] to-[#134e4a] text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-teal-50 text-xs font-bold uppercase tracking-wider">
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" /> Android App Download
                  </span>
                  <span className="font-mono text-xs font-bold bg-black/20 px-2.5 py-1 rounded-lg">
                    {apkVersion} · {apkSize}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
                  Download Farm Mitra APK
                </h3>
                <p className="text-sm text-teal-100 leading-relaxed mb-6">
                  Install the signed Android APK directly on any Android 8.0+ phone. Works smoothly without Play Store limits across rural devices.
                </p>

                <ul className="space-y-2 text-xs text-teal-50/95 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>Step 1: Tap &ldquo;Download APK Now&rdquo; ({apkSize})</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>Step 2: Allow &ldquo;Install from Browser&rdquo; if prompted</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>Step 3: Sign in with your phone + 4-digit PIN to sync</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <a
                  href={apkUrl}
                  download={`FarmMitra-${apkVersion}.apk`}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-extrabold text-[#061311] bg-white hover:bg-teal-50 transition-all active:scale-[0.98] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Download className="w-5 h-5" aria-hidden="true" />
                  Download APK Now ({apkVersion})
                </a>
                <Link
                  href="/contact?subject=Farm+Mitra"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold text-teal-50 bg-black/20 border border-white/20 hover:bg-black/30 transition-colors"
                >
                  Need help or co-op setup? Contact Lucknow Team →
                </Link>
                <p className="text-[11px] font-mono text-center text-teal-100/80">
                  Built for North India Bigha billing · Local IndexedDB/SQLite backup + Cloud sync · Support: admin@akainnovations.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </PourSection>

      {/* 3. Farm Mitra vs. Khatabook & Audience Section */}
      <PourSection
        aria-labelledby="farm-compare-heading"
        className="py-20 bg-slate-50 dark:bg-[#081916] text-slate-900 dark:text-slate-100 font-geist border-t border-slate-200 dark:border-emerald-950/60 transition-colors duration-300"
      >
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="pour-head flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-800 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {content?.comparisonBadge || "Agri-Native vs. General Ledger Comparison"}
              </span>
              <h2
                id="farm-compare-heading"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
              >
                {content?.comparisonTitle ||
                  "Built for Agri-Services, Not Generic Kirana Shops"}
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {content?.comparisonSubtitle ||
                  "Stop doing Bigha × Rate math on a separate calculator or losing track of which wheat or paddy job was settled first."}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Comparison and Audience Views"
              className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 self-start shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === "compare"}
                onClick={() => setView("compare")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  view === "compare"
                    ? "bg-[#0f766e] text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                vs. Khatabook Matrix
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === "personas"}
                onClick={() => setView("personas")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  view === "personas"
                    ? "bg-[#0f766e] text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Who Uses Farm Mitra
              </button>
            </div>
          </div>

          {view === "compare" ? (
            <div className="pour-item overflow-hidden rounded-3xl border border-slate-200 dark:border-emerald-900/50 bg-white dark:bg-[#091c18] shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-200 dark:border-emerald-900/50 bg-slate-100/80 dark:bg-[#0d2420] px-6 py-4 text-xs font-bold uppercase tracking-wider">
                <div className="md:col-span-3 text-slate-600 dark:text-slate-400">
                  Workflow Area
                </div>
                <div className="md:col-span-5 text-teal-800 dark:text-emerald-300 flex items-center gap-1.5 mt-1 md:mt-0">
                  <Sprout className="w-3.5 h-3.5" aria-hidden="true" /> Farm Mitra (Agri-Native)
                </div>
                <div className="md:col-span-4 text-slate-600 dark:text-slate-400 mt-1 md:mt-0">
                  Generic Khatabook
                </div>
              </div>

              <div className="divide-y divide-slate-200/80 dark:divide-emerald-900/40">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-4 items-center text-sm"
                  >
                    <div className="md:col-span-3 font-bold text-slate-900 dark:text-white">
                      {row.feature}
                    </div>
                    <div className="md:col-span-5 flex items-start gap-2 text-emerald-800 dark:text-emerald-300 font-medium">
                      <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.farmMitra}</span>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                      <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.khatabook}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="pour-item grid grid-cols-1 md:grid-cols-2 gap-6">
              {TARGET_PERSONAS.map((persona) => {
                const Icon = persona.icon;
                return (
                  <article
                    key={persona.role}
                    className="p-6 rounded-2xl bg-white dark:bg-[#091c18] border border-slate-200 dark:border-emerald-900/50 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-teal-700 dark:text-emerald-400" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {persona.role}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <strong className="text-slate-800 dark:text-slate-200">Pain today:</strong>{" "}
                      {persona.pain}
                    </p>
                    <p className="text-xs text-emerald-900 dark:text-emerald-300 leading-relaxed font-medium bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/20">
                      <strong>With Farm Mitra:</strong> {persona.win}
                    </p>
                  </article>
                );
              })}
            </div>
          )}

          {/* Compact Accessible FAQ for SEO + Buyer Confidence */}
          <div className="mt-16 max-w-3xl mx-auto">
            <h2
              id="farm-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white text-center mb-6"
            >
              Common Questions About Farm Mitra
            </h2>
            <div className="space-y-3">
              {FARM_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-white dark:bg-[#091c18] border border-slate-200 dark:border-emerald-900/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-teal-700 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-teal-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-emerald-950/60">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </PourSection>

      {/* 4. Clean Focused CTA */}
      <PourSection
        aria-labelledby="farm-cta-heading"
        className="py-20 bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist border-t border-slate-200 dark:border-emerald-950/60 transition-colors duration-300"
      >
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="pour-head rounded-3xl bg-gradient-to-br from-[#0f766e] to-[#134e4a] text-white p-8 sm:p-12 text-center shadow-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-teal-50 text-xs font-bold uppercase tracking-wider mb-4">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" /> Web PWA · Android APK ({apkVersion}) · Multi-Device Sync
            </span>
            <h2
              id="farm-cta-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
            >
              {content?.ctaTitle || "Ready to Launch or Customize Farm Mitra?"}
            </h2>
            <p className="text-sm sm:text-base text-teal-50/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              {content?.ctaSubtitle ||
                "Deploy Farm Mitra for your agri-service network, rural co-op, or farmer community with web PWA, Android APK, and multi-device cloud backup."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={apkUrl}
                download={`FarmMitra-${apkVersion}.apk`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-[#061311] bg-white hover:bg-teal-50 transition-all active:scale-[0.97] shadow-md"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download APK ({apkVersion})
              </a>
              <Link
                href={content?.ctaPrimaryUrl || "/contact?subject=Farm+Mitra+Demo"}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-black/20 border border-white/25 hover:bg-black/30 transition-all"
              >
                {content?.ctaPrimaryText || "Request Farm Mitra Demo"}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </PourSection>
    </>
  );
}
