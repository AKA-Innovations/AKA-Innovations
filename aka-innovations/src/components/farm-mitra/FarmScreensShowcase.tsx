"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  CloudOff,
  Droplet,
  IndianRupee,
  MapPin,
  MessageCircle,
  Mic,
  Plus,
  Smartphone,
  Tractor,
  TrendingUp,
  Wifi,
} from "lucide-react";

export type FarmLang = "hinglish" | "hindi" | "english";
export type FarmScreenId = "dashboard" | "voice" | "fifo" | "reports";

interface ScreenMeta {
  id: FarmScreenId;
  tabLabel: Record<FarmLang, string>;
  caption: string;
  tag: string;
}

export const FARM_SCREENS: ScreenMeta[] = [
  {
    id: "dashboard",
    tabLabel: { hinglish: "Dashboard", hindi: "डैशबोर्ड", english: "Dashboard" },
    caption: "Pending balance, today's work & offline/cloud sync status at a glance",
    tag: "Screen 01 · Home",
  },
  {
    id: "voice",
    tabLabel: { hinglish: "Voice & Bigha", hindi: "आवाज़ एंट्री", english: "Voice + Bigha" },
    caption: "Speak Hinglish or pick Bighas × Rate — auto-calculates total instantly",
    tag: "Screen 02 · Entry",
  },
  {
    id: "fifo",
    tabLabel: { hinglish: "FIFO Khata", hindi: "बही खाता", english: "FIFO Ledger" },
    caption: "Oldest pending bills settle automatically first + 1-tap WhatsApp alert",
    tag: "Screen 03 · Ledger",
  },
  {
    id: "reports",
    tabLabel: { hinglish: "Gaon Reports", hindi: "गाँव रिपोर्ट", english: "Analytics" },
    caption: "Village-wise dues, crop revenue split & >30 day delayed alerts",
    tag: "Screen 04 · Reports",
  },
];

const COPY = {
  hinglish: {
    biz: "Mitra Sinchai & Tractor",
    stats: "42 Kisan · 118 Entries",
    synced: "Offline Ready",
    pending: "Kul Bacha Paisa",
    todayEntry: "Aaj ki Entries",
    todayPaid: "Aaj Mila Paisa",
    topPending: "Sabse Zyada Baaki",
    voicePrompt: '"Ramveer ko 3 bigha paani diya"',
    calcTotal: "Kul Hisab (3 × ₹100)",
    saveBtn: "Entry Save Karein",
    fifoBanner: "FIFO Auto-Hisaab Chalu Hai",
    whatsappBtn: "WhatsApp Bhejein",
    villageHeader: "Gaon-wise Baaki",
    cropHeader: "Fasal-wise Kamai",
    delayTag: ">30 Din Purana Baaki",
  },
  hindi: {
    biz: "मित्र सिंचाई व ट्रैक्टर सेवा",
    stats: "42 किसान · 118 एंट्री",
    synced: "ऑफ़लाइन तैयार",
    pending: "कुल बकाया राशि",
    todayEntry: "आज की एंट्री",
    todayPaid: "आज प्राप्त राशि",
    topPending: "प्रमुख बकाया किसान",
    voicePrompt: '"रामवीर को 3 बीघा पानी दिया"',
    calcTotal: "कुल हिसाब (3 × ₹100)",
    saveBtn: "एंट्री सेव करें",
    fifoBanner: "पुराना बिल पहले ऑटो-सेटेल",
    whatsappBtn: "व्हाट्सएप भेजें",
    villageHeader: "गाँव अनुसार बकाया",
    cropHeader: "फसल अनुसार कमाई",
    delayTag: "30+ दिन पुराना बकाया",
  },
  english: {
    biz: "Mitra Irrigation Services",
    stats: "42 Farmers · 118 Entries",
    synced: "Offline Ready",
    pending: "Pending Balance",
    todayEntry: "Today's Entries",
    todayPaid: "Today Collected",
    topPending: "Top Pending Farmers",
    voicePrompt: '"Ramveer 3 Bigha Water for Wheat"',
    calcTotal: "Auto Total (3 × ₹100)",
    saveBtn: "Save Service Entry",
    fifoBanner: "FIFO Auto-Allocation Active",
    whatsappBtn: "Send WhatsApp",
    villageHeader: "Village-Wise Dues",
    cropHeader: "Crop-Wise Revenue",
    delayTag: ">30 Days Overdue",
  },
} as const;

export function FarmPhoneScreen({
  screen,
  lang,
}: {
  screen: FarmScreenId;
  lang: FarmLang;
}) {
  const c = COPY[lang];

  return (
    <div className="w-full rounded-[2rem] border-[6px] border-slate-900 dark:border-slate-800 bg-[#f0fdf4] dark:bg-[#091614] text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden select-none">
      {/* Status bar + Dynamic Island */}
      <div className="bg-[#0f766e] px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-semibold text-teal-100">
        <span>9:41</span>
        <div className="w-16 h-3.5 rounded-full bg-slate-950/60" />
        <span className="flex items-center gap-1">
          <Wifi className="w-3 h-3" /> 100%
        </span>
      </div>

      {/* Screen Content */}
      <div className="min-h-[380px] flex flex-col justify-between">
        {screen === "dashboard" && (
          <div>
            {/* Teal Curved Header mirroring FarmMitra */}
            <div className="bg-gradient-to-br from-[#0f766e] to-[#134e4a] px-4 pt-2 pb-12 rounded-b-[24px] text-white">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-teal-200/80 font-bold block">
                    {c.biz}
                  </span>
                  <div className="text-lg font-black tracking-tight mt-0.5">
                    🌾 FarmMitra
                  </div>
                  <div className="text-[10px] text-teal-100/80">{c.stats}</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 text-[9px] font-bold">
                  <CloudOff className="w-2.5 h-2.5 text-amber-300" />
                  {c.synced}
                </span>
              </div>
            </div>

            {/* Floating Pending Card */}
            <div className="px-3 -mt-9">
              <div className="rounded-2xl bg-white dark:bg-[#0d221f] border border-slate-200 dark:border-emerald-900/50 p-3.5 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold block">
                      {c.pending}
                    </span>
                    <span className="text-2xl font-black text-red-600 dark:text-red-400">
                      ₹18,450
                    </span>
                  </div>
                  <span className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    ↑ 84% Settled
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-[10px]">
                  <div>
                    <span className="text-slate-400 block">{c.todayEntry}</span>
                    <span className="font-bold text-slate-800 dark:text-white">₹2,900</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">{c.todayPaid}</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">₹1,500</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Farmers List Preview */}
            <div className="px-3.5 pt-3 pb-3 space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {c.topPending}
              </div>
              {[
                { name: "Ramveer Singh", village: "Rampur", due: "₹5,400", work: "Water · Wheat" },
                { name: "Sukhwinder Gill", village: "Bilaspur", due: "₹4,200", work: "Tractor · Paddy" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200/80 dark:border-emerald-900/40"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{item.name}</div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-teal-600" /> {item.village} · {item.work}
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-red-600 dark:text-red-400">
                    {item.due}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === "voice" && (
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-teal-800 dark:text-emerald-300">
                + {c.saveBtn}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 text-[9px] font-bold">
                Voice AI
              </span>
            </div>

            {/* Mic Bubble */}
            <div className="rounded-xl bg-gradient-to-r from-[#0f766e] to-[#0d9488] p-3 text-white flex items-center gap-2.5 shadow">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Mic className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-[9px] uppercase tracking-wider text-teal-100 font-bold">
                  Auto-Parsed Hinglish
                </div>
                <div className="text-[11px] font-bold truncate">{c.voicePrompt}</div>
              </div>
            </div>

            {/* Service & Crop Chips */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-xl bg-white dark:bg-[#0d221f] border border-teal-500/40 flex items-center gap-2">
                <Droplet className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-400">Service</div>
                  <div className="text-[11px] font-bold">Paani (₹100/B)</div>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200 dark:border-slate-700 flex items-center gap-2">
                <Tractor className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <div className="text-[9px] text-slate-400">Crop</div>
                  <div className="text-[11px] font-bold">🌾 Wheat</div>
                </div>
              </div>
            </div>

            {/* Bigha × Rate Auto Total */}
            <div className="p-3 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200 dark:border-emerald-900/40">
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-slate-500">Area (Bigha)</span>
                <span className="font-black text-teal-700 dark:text-emerald-400">3.0 Bigha</span>
              </div>
              <div className="h-1.5 rounded-full bg-teal-100 dark:bg-slate-800 overflow-hidden mb-2.5">
                <div className="h-full w-3/5 bg-[#0f766e] rounded-full" />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500">{c.calcTotal}</span>
                <span className="text-lg font-black text-slate-900 dark:text-white">₹300</span>
              </div>
            </div>

            <div className="w-full py-2 rounded-xl bg-[#0f766e] text-white text-center text-xs font-bold">
              ✓ {c.saveBtn}
            </div>
          </div>
        )}

        {screen === "fifo" && (
          <div className="p-3.5 space-y-2.5">
            <div className="rounded-xl bg-[#0f766e] text-white p-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-extrabold">Ramveer Singh · Rampur</div>
                <div className="text-[10px] text-teal-100">{c.fifoBanner}</div>
              </div>
              <div className="text-right">
                <div className="text-[9px] text-teal-200">Net Due</div>
                <div className="text-base font-black">₹1,400</div>
              </div>
            </div>

            {/* FIFO Rows */}
            <div className="space-y-1.5">
              {[
                { label: "01 Mar · Water 3 Bigha (Wheat)", amt: "₹300", tag: "PAID", cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300" },
                { label: "08 Mar · Tractor 2 Bigha (Wheat)", amt: "₹1,600", tag: "PARTIAL ₹500", cls: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" },
                { label: "14 Mar · Spray 2 Bigha (Paddy)", amt: "₹300", tag: "PENDING", cls: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold truncate">{row.label}</div>
                    <div className="text-[10px] text-slate-400">Bill: {row.amt}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold shrink-0 ${row.cls}`}>
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-600 text-white text-[11px] font-bold">
              <MessageCircle className="w-3.5 h-3.5" />
              {c.whatsappBtn} (WhatsApp)
            </div>
          </div>
        )}

        {screen === "reports" && (
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-teal-800 dark:text-emerald-300 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> {c.cropHeader}
              </span>
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                ₹46,800 Total
              </span>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200 dark:border-slate-800 space-y-2">
              {[
                { name: "Wheat (Gehun)", pct: 48, amt: "₹22,400", bar: "bg-amber-500" },
                { name: "Paddy (Dhan)", pct: 32, amt: "₹15,000", bar: "bg-emerald-600" },
                { name: "Sugarcane (Ganna)", pct: 20, amt: "₹9,400", bar: "bg-teal-600" },
              ].map((crop) => (
                <div key={crop.name}>
                  <div className="flex justify-between text-[10px] font-semibold mb-1">
                    <span>{crop.name}</span>
                    <span>{crop.amt} ({crop.pct}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full ${crop.bar} rounded-full`} style={{ width: `${crop.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-2.5 rounded-xl bg-white dark:bg-[#0d221f] border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="text-[10px] font-bold text-slate-500 uppercase">{c.villageHeader}</div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Rampur Village</span>
                <span className="text-red-600 font-bold">₹8,400</span>
              </div>
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Bilaspur Village</span>
                <span className="text-amber-600 font-bold">₹4,200</span>
              </div>
            </div>

            <div className="p-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 text-[10px] font-bold text-red-700 dark:text-red-300 text-center">
              ⏰ 3 Farmers in {c.delayTag}
            </div>
          </div>
        )}

        {/* Bottom Mobile Nav Strip */}
        <div className="bg-white dark:bg-[#0b1b18] border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around text-[9px] font-semibold text-slate-400">
          <span className="text-teal-700 dark:text-emerald-400 font-bold">Home</span>
          <span>Kisan</span>
          <span className="w-6 h-6 rounded-full bg-[#0f766e] text-white flex items-center justify-center shadow">
            <Plus className="w-3.5 h-3.5" />
          </span>
          <span>Paisa</span>
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
}

export function FarmScreensShowcase() {
  const [activeScreen, setActiveScreen] = useState<FarmScreenId>("dashboard");
  const [lang, setLang] = useState<FarmLang>("hinglish");

  return (
    <div className="w-full max-w-[440px] mx-auto">
      {/* Top Controls: Language & Screen Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-emerald-400">
          <Smartphone className="w-3.5 h-3.5" /> Interactive App View
        </span>
        <div
          role="tablist"
          aria-label="App Preview Language"
          className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-900 p-0.5 border border-slate-200 dark:border-slate-800 text-[11px] font-semibold"
        >
          {(["hinglish", "hindi", "english"] as FarmLang[]).map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={lang === l}
              onClick={() => setLang(l)}
              className={`px-2.5 py-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                lang === l
                  ? "bg-[#0f766e] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {l === "hindi" ? "हिन्दी" : l === "hinglish" ? "Hinglish" : "English"}
            </button>
          ))}
        </div>
      </div>

      {/* Screen Switch Pills */}
      <div role="tablist" aria-label="Farm Mitra App Screens" className="grid grid-cols-4 gap-1.5 mb-3">
        {FARM_SCREENS.map((scr) => {
          const active = activeScreen === scr.id;
          return (
            <button
              key={scr.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveScreen(scr.id)}
              className={`py-1.5 px-1.5 rounded-lg text-[10px] font-bold border transition-all truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                active
                  ? "bg-teal-50 dark:bg-emerald-950/60 border-teal-500 text-teal-800 dark:text-emerald-300"
                  : "bg-white dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-teal-300"
              }`}
            >
              {scr.tabLabel[lang]}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeScreen}-${lang}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          <FarmPhoneScreen screen={activeScreen} lang={lang} />
        </motion.div>
      </AnimatePresence>

      <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-3 flex items-center justify-center gap-1.5">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>
          {FARM_SCREENS.find((s) => s.id === activeScreen)?.caption}
        </span>
      </p>
    </div>
  );
}

export function FarmScreensGallery({
  badge,
  title,
  subtitle,
}: {
  badge?: string;
  title?: string;
  subtitle?: string;
}) {
  const [lang, setLang] = useState<FarmLang>("hinglish");

  return (
    <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
      <div className="pour-head flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
            <IndianRupee className="w-3.5 h-3.5" />
            {badge || "Real Mobile & PWA Views"}
          </span>
          <h2 id="farm-screens-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            {title || "Designed for Sunny Fields & Zero-Typing Speed"}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {subtitle ||
              "High-contrast surfaces, one-tap Hinglish controls, and offline IndexedDB/SQLite reliability across Web and Android/iOS."}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-[#0d1c19] p-1 border border-slate-200 dark:border-slate-800 shadow-sm shrink-0 self-start">
          {(["hinglish", "hindi", "english"] as FarmLang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                lang === l
                  ? "bg-[#0f766e] text-white"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {l === "hindi" ? "हिन्दी" : l === "hinglish" ? "Hinglish" : "English"}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Screen Live App Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FARM_SCREENS.map((scr) => (
          <div key={scr.id} className="pour-item flex flex-col">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-700 dark:text-emerald-400">
                {scr.tag}
              </span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {scr.tabLabel[lang]}
              </span>
            </div>
            <div className="hover:-translate-y-1 transition-transform duration-200">
              <FarmPhoneScreen screen={scr.id} lang={lang} />
            </div>
            <p className="mt-3 px-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {scr.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
