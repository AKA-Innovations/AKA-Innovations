"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Droplet,
  MessageCircle,
  Mic,
  ShieldAlert,
  Sparkles,
  Tractor,
  Users,
  Wheat,
} from "lucide-react";
import { PourSection } from "@/components/ui/PourSection";

const SERVICES = [
  { id: "water", label: "Water / Sinchai", hi: "पानी", rate: 100, icon: Droplet },
  { id: "tractor", label: "Tractor / Jotai", hi: "ट्रैक्टर", rate: 800, icon: Tractor },
  { id: "spray", label: "Spray / Dawai", hi: "स्प्रे", rate: 150, icon: ShieldAlert },
  { id: "seeds", label: "Seeds / Khad", hi: "बीज/खाद", rate: 400, icon: Wheat },
  { id: "labor", label: "Labor / Mazdoori", hi: "मज़दूरी", rate: 350, icon: Users },
] as const;

const CROPS = ["Wheat (Gehun)", "Paddy (Dhan)", "Potato (Aaloo)", "Sugarcane (Ganna)", "Mustard (Sarso)"];

const VOICE_PRESETS = [
  {
    text: "Ramveer ko 3 bigha paani diya",
    farmer: "Ramveer Singh",
    service: "water",
    crop: "Wheat (Gehun)",
    bigha: 3,
  },
  {
    text: "Sukhwinder ko 2.5 bigha tractor se jota",
    farmer: "Sukhwinder Gill",
    service: "tractor",
    crop: "Paddy (Dhan)",
    bigha: 2.5,
  },
  {
    text: "Mahesh ko 4 bigha dawai spray ganna",
    farmer: "Mahesh Yadav",
    service: "spray",
    crop: "Sugarcane (Ganna)",
    bigha: 4,
  },
];

const SAMPLE_FIFO_ENTRIES = [
  { id: "e1", date: "01 Mar", work: "Water · 3 Bigha (Wheat)", total: 300 },
  { id: "e2", date: "08 Mar", work: "Tractor · 2.5 Bigha (Wheat)", total: 2000 },
  { id: "e3", date: "14 Mar", work: "Spray · 4 Bigha (Paddy)", total: 600 },
];

function computeFifoSettlement(paymentAmt: number) {
  let remainingPay = paymentAmt;
  const rows = [];
  for (const entry of SAMPLE_FIFO_ENTRIES) {
    const paidHere = Math.min(remainingPay, entry.total);
    remainingPay -= paidHere;
    const balance = entry.total - paidHere;
    const status = balance === 0 ? "PAID" : paidHere > 0 ? "PARTIAL" : "PENDING";
    rows.push({ ...entry, paidHere, balance, status });
  }
  const totalPending = rows.reduce((sum, r) => sum + r.balance, 0);
  return { rows, advanceCredit: remainingPay, totalPending };
}

export function FarmInteractivePlayground() {
  const [tab, setTab] = useState<"voice" | "fifo">("voice");

  // Voice + Bigha state
  const [farmerName, setFarmerName] = useState("Ramveer Singh");
  const [selectedService, setSelectedService] = useState<string>("water");
  const [selectedCrop, setSelectedCrop] = useState<string>(CROPS[0]);
  const [bigha, setBigha] = useState<number>(3);
  const [activeTranscript, setActiveTranscript] = useState<string>(VOICE_PRESETS[0].text);

  // FIFO settlement simulator state
  const [paymentAmt, setPaymentAmt] = useState<number>(1500);

  const serviceObj = SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];
  const calcTotal = Math.round(bigha * serviceObj.rate);

  const applyPreset = (preset: (typeof VOICE_PRESETS)[number]) => {
    setActiveTranscript(preset.text);
    setFarmerName(preset.farmer);
    setSelectedService(preset.service);
    setSelectedCrop(preset.crop);
    setBigha(preset.bigha);
  };

  // Real FIFO allocation logic mirroring FarmMitra/src/lib/fifo.ts
  const fifoResult = useMemo(
    () => computeFifoSettlement(paymentAmt),
    [paymentAmt],
  );

  return (
    <PourSection
      id="farm-playground"
      aria-labelledby="farm-playground-heading"
      className="py-20 bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist border-y border-slate-200 dark:border-emerald-950/60 transition-colors duration-300"
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="pour-head flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Product Simulation
            </span>
            <h2 id="farm-playground-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Preview Bigha Billing, Hinglish Voice &amp; FIFO Math
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
              Browser-based simulation of Farm Mitra&apos;s Android ledger calculations. Download the APK above to run it offline on your device.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Interactive Simulator Modes"
            className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "voice"}
              onClick={() => setTab("voice")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                tab === "voice"
                  ? "bg-[#0f766e] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              1. Voice &amp; Bigha Calculator
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "fifo"}
              onClick={() => setTab("fifo")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                tab === "fifo"
                  ? "bg-[#0f766e] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              2. FIFO Auto-Settlement
            </button>
          </div>
        </div>

        {tab === "voice" ? (
          <div className="pour-item grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-slate-50 dark:bg-[#0a1d1a] border border-slate-200 dark:border-emerald-900/50 p-6 sm:p-8 shadow-sm">
            {/* Left controls */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Tap a sample Hinglish Voice Command
                </span>
                <div className="flex flex-wrap gap-2">
                  {VOICE_PRESETS.map((p) => (
                    <button
                      key={p.text}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        activeTranscript === p.text
                          ? "bg-[#0f766e] text-white border-[#0f766e]"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-400"
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5" /> &ldquo;{p.text}&rdquo;
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Service Type (Custom Rate / Bigha)
                </span>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((srv) => {
                    const Icon = srv.icon;
                    const active = selectedService === srv.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setSelectedService(srv.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                          active
                            ? "bg-teal-50 dark:bg-emerald-950/60 border-teal-500 text-teal-800 dark:text-emerald-300"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{srv.label}</span>
                        <span className="text-[10px] opacity-75">₹{srv.rate}/B</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="farm-bigha-range"
                    className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2"
                  >
                    <span>Land Area (Bigha)</span>
                    <span className="text-teal-700 dark:text-emerald-400">{bigha} Bigha</span>
                  </label>
                  <input
                    id="farm-bigha-range"
                    type="range"
                    min="0.5"
                    max="15"
                    step="0.5"
                    value={bigha}
                    onChange={(e) => setBigha(Number(e.target.value))}
                    className="w-full accent-[#0f766e]"
                  />
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                    Crop (Fasal)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CROPS.slice(0, 3).map((crop) => (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => setSelectedCrop(crop)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                          selectedCrop === crop
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent"
                            : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {crop.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Entry + WhatsApp Preview */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#071512] border border-slate-200 dark:border-emerald-900/50 p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-teal-600 dark:text-emerald-400 font-bold">
                      Parsed Farm Entry
                    </span>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {farmerName}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Auto-Total</span>
                    <span className="text-2xl font-black text-teal-700 dark:text-emerald-400">
                      ₹{calcTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-400 text-[10px] block">Work &amp; Rate</span>
                    <span className="font-bold">
                      {serviceObj.hi} (₹{serviceObj.rate}/Bigha)
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900">
                    <span className="text-slate-400 text-[10px] block">Crop &amp; Area</span>
                    <span className="font-bold">
                      {bigha} Bigha · {selectedCrop.split(" ")[0]}
                    </span>
                  </div>
                </div>

                {/* Auto WhatsApp Receipt Preview */}
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                    <MessageCircle className="w-3.5 h-3.5" /> 1-Tap WhatsApp Alert Preview
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-mono text-[11px]">
                    Namaste {farmerName}, {bigha} Bigha {serviceObj.label} ({selectedCrop.split(" ")[0]}) ke *₹{calcTotal}* FarmMitra par darj ho gaye hain.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="pour-item grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-slate-50 dark:bg-[#0a1d1a] border border-slate-200 dark:border-emerald-900/50 p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-emerald-400 block mb-1">
                  Oldest-First Auto Settlement
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Simulate Lump-Sum Farmer Payment
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  Unlike Khatabook which lumps everything into one running figure, FarmMitra settles Ramveer&apos;s oldest service bills first via FIFO allocation.
                </p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>Cash / UPI Payment Received</span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    ₹{paymentAmt.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  id="farm-fifo-payment-range"
                  aria-label="Simulated Cash or UPI Payment Amount"
                  type="range"
                  min="0"
                  max="3500"
                  step="100"
                  value={paymentAmt}
                  onChange={(e) => setPaymentAmt(Number(e.target.value))}
                  className="w-full accent-[#0f766e]"
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {[300, 1500, 2900, 3200].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPaymentAmt(amt)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                        paymentAmt === amt
                          ? "bg-[#0f766e] text-white border-[#0f766e]"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Remaining Due</span>
                  <span className="text-lg font-black text-red-600 dark:text-red-400">
                    ₹{fifoResult.totalPending.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Advance Credit</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                    ₹{fifoResult.advanceCredit.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {fifoResult.rows.map((row) => (
                <div
                  key={row.id}
                  className="p-4 rounded-2xl bg-white dark:bg-[#071512] border border-slate-200 dark:border-emerald-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">{row.date}</span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {row.work}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      Billed: ₹{row.total.toLocaleString("en-IN")} · Paid via FIFO: ₹{row.paidHere.toLocaleString("en-IN")} · Unpaid: ₹{row.balance.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold self-start sm:self-center ${
                      row.status === "PAID"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                        : row.status === "PARTIAL"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                          : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                    }`}
                  >
                    {row.status === "PAID" && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PourSection>
  );
}
