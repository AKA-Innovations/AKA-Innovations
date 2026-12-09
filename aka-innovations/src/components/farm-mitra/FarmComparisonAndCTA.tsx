"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  Clock,
  CloudOff,
  Droplet,
  Lock,
  MapPin,
  MessageCircle,
  Mic,
  Sprout,
  Tractor,
  Users,
  Wheat,
  X,
} from "lucide-react";
import { PourSection } from "@/components/ui/PourSection";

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
    icon: MapPin,
    title: "Village & Crop Analytics",
    desc: "Filter accounts by Gaon (Village), track revenue by Gehun, Dhan, Ganna, or Aaloo, and spot dues older than 30 days in seconds.",
  },
  {
    icon: MessageCircle,
    title: "1-Tap WhatsApp Ledgers",
    desc: "Send pre-formatted Hinglish, Hindi, or English balance reminders and complete payment receipts straight to any farmer's WhatsApp.",
  },
  {
    icon: CloudOff,
    title: "100% Offline Queue + Cloud Sync",
    desc: "Works reliably inside zero-network agricultural fields via local IndexedDB & SQLite storage, auto-syncing when connectivity returns.",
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
    feature: "Village & Overdue Intelligence",
    farmMitra: "Filter by Gaon (Village) & flag >30-day overdue accounts",
    khatabook: "One mixed contact list sorted only by net balance",
  },
  {
    feature: "Voice Entry in Regional Hinglish",
    farmMitra: 'Auto-parses "3 bigha paani" into structured service & area fields',
    khatabook: "Requires manual number & keypad entry",
  },
  {
    feature: "Field Offline Reliability",
    farmMitra: "Offline IndexedDB / SQLite ledger with auto background sync",
    khatabook: "Built primarily around online account workflows",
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
    win: "Voice-logs every tractor trip in seconds from the driver seat with instant village filtering.",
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

  return (
    <>
      {/* Core Capabilities */}
      <PourSection className="py-20 bg-slate-50 dark:bg-[#081916] text-slate-900 dark:text-slate-100 font-geist transition-colors duration-300">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="pour-head max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Sprout className="w-3.5 h-3.5" /> Field-Ready Engineering
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
              {content?.featuresTitle || "Everything Khatabook Misses for Agriculture"}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {content?.featuresSubtitle ||
                "Farm Mitra understands crops, bighas, villages, seasonal billing cycles, and regional voice commands out of the box."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="pour-item rounded-2xl bg-white dark:bg-[#0c211d] border border-slate-200 dark:border-emerald-900/50 p-6 shadow-sm hover:border-teal-500/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-950/60 border border-teal-200 dark:border-emerald-800/60 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-teal-700 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </PourSection>

      {/* Farm Mitra vs. Khatabook & Audience Section */}
      <PourSection className="py-20 bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist border-t border-slate-200 dark:border-emerald-950/60 transition-colors duration-300">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="pour-head flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Clock className="w-3.5 h-3.5" />
                {content?.comparisonBadge || "Farm Mitra vs. Generic Khatabook"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
                {content?.comparisonTitle ||
                  "Built for Agri-Services, Not Generic Kirana Shops"}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {content?.comparisonSubtitle ||
                  "Stop doing Bigha × Rate math on a separate calculator or losing track of which wheat or paddy job was settled first."}
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 self-start shrink-0">
              <button
                type="button"
                onClick={() => setView("compare")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                  view === "compare"
                    ? "bg-[#0f766e] text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                vs. Khatabook Matrix
              </button>
              <button
                type="button"
                onClick={() => setView("personas")}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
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
            <div className="pour-item overflow-hidden rounded-3xl border border-slate-200 dark:border-emerald-900/50 bg-slate-50/70 dark:bg-[#091c18] shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 border-b border-slate-200 dark:border-emerald-900/50 bg-slate-100/80 dark:bg-[#0d2420] px-6 py-4 text-xs font-bold uppercase tracking-wider">
                <div className="md:col-span-3 text-slate-500 dark:text-slate-400">
                  Workflow Area
                </div>
                <div className="md:col-span-5 text-teal-700 dark:text-emerald-300 flex items-center gap-1.5 mt-1 md:mt-0">
                  <Sprout className="w-3.5 h-3.5" /> Farm Mitra (Agri-Native)
                </div>
                <div className="md:col-span-4 text-slate-500 dark:text-slate-400 mt-1 md:mt-0">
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
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{row.farmMitra}</span>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
                      <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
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
                  <div
                    key={persona.role}
                    className="p-6 rounded-2xl bg-slate-50 dark:bg-[#091c18] border border-slate-200 dark:border-emerald-900/50 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-teal-700 dark:text-emerald-400" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {persona.role}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      <strong className="text-slate-700 dark:text-slate-200">Pain today:</strong>{" "}
                      {persona.pain}
                    </p>
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed font-medium bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/20">
                      <strong>With Farm Mitra:</strong> {persona.win}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </PourSection>

      {/* Clean Focused CTA */}
      <PourSection className="py-20 bg-slate-50 dark:bg-[#081916] text-slate-900 dark:text-slate-100 font-geist border-t border-slate-200 dark:border-emerald-950/60 transition-colors duration-300">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="pour-head rounded-3xl bg-gradient-to-br from-[#0f766e] to-[#134e4a] text-white p-8 sm:p-12 text-center shadow-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-teal-100 text-xs font-bold uppercase tracking-wider mb-4">
              <Lock className="w-3.5 h-3.5" /> Web PWA · Android · iOS · NestJS Cloud Sync
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              {content?.ctaTitle || "Ready to Launch or Customize Farm Mitra?"}
            </h2>
            <p className="text-sm sm:text-base text-teal-100/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              {content?.ctaSubtitle ||
                "Deploy Farm Mitra for your agri-service network, rural co-op, or farmer community with web PWA, mobile apps, and cloud backup."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={content?.ctaPrimaryUrl || "/contact?subject=Farm+Mitra+Demo"}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-[#061311] bg-white hover:bg-teal-50 transition-all active:scale-[0.97] shadow-md"
              >
                {content?.ctaPrimaryText || "Request Farm Mitra Demo"}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-white/10 border border-white/25 hover:bg-white/20 transition-all"
              >
                Explore All Products
              </Link>
            </div>
          </div>
        </div>
      </PourSection>
    </>
  );
}
