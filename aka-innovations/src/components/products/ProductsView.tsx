"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Activity,
  LayoutDashboard,
  CheckCircle2,
  Sprout,
} from "lucide-react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PourSection } from "@/components/ui/PourSection";
import { LiquidPourSection } from "@/components/ui/LiquidPourSection";
import {
  CmsWebArchitectureVector,
  ClinicalTelemetryVector,
  MobileScheduleVector,
  AiAgentPipelineVector,
  CloudMicroservicesVector,
  resolveVectorComponent,
} from "@/components/graphics/InteractiveVectors";

export interface ProductsPageContent {
  heroBadge?: string;
  heroHeading?: string;
  schoolErpTitle?: string;
  schoolErpTagline?: string;
  schoolErpDescription?: string;
  schoolErpVector?: string;
  healthConnectTitle?: string;
  healthConnectTagline?: string;
  healthConnectDescription?: string;
  healthConnectVector?: string;
  modulesEyebrow?: string;
  modulesHeading?: string;
}

const ecosystemModules = [
  {
    title: "Parent Companion App",
    subtitle: "iOS & Android",
    Vector: MobileScheduleVector,
    href: "/parent-app",
  },
  {
    title: "AI & Agentic School ERP",
    subtitle: "Natural Language Execution",
    Vector: AiAgentPipelineVector,
    href: "/ai-school-erp",
  },
  {
    title: "Attendance & Biometrics",
    subtitle: "RFID & Instant Alerts",
    Vector: CloudMicroservicesVector,
    href: "/attendance-management",
  },
  {
    title: "Continuous Patient Care",
    subtitle: "Care Telemetry Arch.",
    Vector: ClinicalTelemetryVector,
    href: "/producthealth",
  },
];

interface ProductCardItem {
  id: string;
  readiness: string;
  audience: string;
  name: string;
  tagline: string;
  description: string;
  Vector: React.ComponentType<{ className?: string }>;
  icon: typeof GraduationCap;
  border: string;
  iconBg: string;
  link: string;
  ctaLabel: string;
  features: string[];
  architectureHighlight: string;
}

export function ProductsView({ content }: { content?: ProductsPageContent }) {
  const products: ProductCardItem[] = [
    {
      id: "school-erp",
      readiness: "Flagship · Live Product",
      audience: "For K-12 Schools & Principals",
      name: content?.schoolErpTitle || "School ERP",
      tagline: content?.schoolErpTagline || "One System. Every School Day. Zero Friction.",
      description:
        content?.schoolErpDescription ||
        "Attendance, exams, fees, homework, transport, and parent communication handled from a unified platform combining classic dashboards with AI-assisted workflows.",
      Vector: resolveVectorComponent(content?.schoolErpVector, CmsWebArchitectureVector),
      icon: GraduationCap,
      border: "border-amber-200 dark:border-amber-500/30",
      iconBg: "bg-amber-600",
      link: "/school-erp",
      ctaLabel: "Explore School ERP",
      features: [
        "Role-based Admin, Teacher & Parent portals",
        "Structured database per school tenant",
        "Automated fee ledger & digital receipts",
      ],
      architectureHighlight: "Dual mode: traditional dashboard UI + guided AI commands",
    },
    {
      id: "farm-mitra",
      readiness: "Active App & Android APK",
      audience: "For Agri-Operators & Farmers",
      name: "Farm Mitra",
      tagline: "Agri-First Digital Bahi Khata for Field Work.",
      description:
        "Bigha × Rate auto-billing, Hinglish voice entry, oldest-first FIFO settlement, village-wise due tracking, and offline storage with multi-device sync.",
      Vector: MobileScheduleVector,
      icon: Sprout,
      border: "border-teal-200 dark:border-emerald-500/30",
      iconBg: "bg-[#0f766e]",
      link: "/farm-mitra",
      ctaLabel: "Explore Farm Mitra",
      features: [
        "Bigha × Rate math for Water, Tractor & Spray",
        "Hinglish, Hindi & English interface",
        "Android APK (v1.5.0) + Web PWA sync",
      ],
      architectureHighlight: "Works offline in 0-signal fields and syncs via 4-digit PIN",
    },
    {
      id: "health-connect",
      readiness: "Architecture & Pilot Platform",
      audience: "For Clinics & Digital Health Teams",
      name: content?.healthConnectTitle || "Health Connect",
      tagline: content?.healthConnectTagline || "Continuous Care & Telemetry Platform.",
      description:
        content?.healthConnectDescription ||
        "Modular PaaS architecture built to unify wearable vitals streams, structured symptom triage workflows, and HL7 / FHIR integration endpoints.",
      Vector: resolveVectorComponent(content?.healthConnectVector, ClinicalTelemetryVector),
      icon: Activity,
      border: "border-cyan-200 dark:border-cyan-500/30",
      iconBg: "bg-cyan-600",
      link: "/producthealth",
      ctaLabel: "Explore Health Connect",
      features: [
        "Encrypted vitals telemetry & care timelines",
        "Configurable clinical escalation rules",
        "HL7 / FHIR data-exchange adapters",
      ],
      architectureHighlight: "Compliance certification managed jointly with deploying provider",
    },
  ];

  const headingWords = (content?.heroHeading || "Software Built for Real Operations").split(" ");

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#0a0a0a] overflow-x-clip transition-colors duration-500">
      <Header />
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <AmbientBackground />
      </div>

      <div className="sticky top-0 z-0">
        <section className="relative min-h-[80vh] lg:min-h-screen flex flex-col justify-start lg:justify-center pt-28 pb-16 px-4 sm:px-12 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md mb-6 sm:mb-8 shadow-sm mx-auto"
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium tracking-wide">
              {content?.heroBadge || "Product Directory"}
            </span>
          </motion.div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-5 tracking-tight leading-tight flex flex-wrap justify-center gap-x-3">
            {headingWords.map((word, wIdx) => (
              <span key={wIdx} className="inline-block py-0.5">
                {word}
              </span>
            ))}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Flagship School ERP leads our suite today, supported by specialized products for rural agri-services and digital care workflows. All specs and capabilities are shown directly below.
          </p>
        </section>
      </div>

      {/* Rising Emerald Liquid Pour over Sticky Hero */}
      <div className="relative z-10">
        <LiquidPourSection theme="products" contentClassName="pt-24 sm:pt-28 pb-8 sm:pb-10">
          {/* Always-Readable Product Cards — horizontal swipe on mobile, 3-col grid on lg+ */}
          <PourSection className="relative px-3 sm:px-12 pb-8 sm:pb-12 max-w-7xl mx-auto z-10">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible [&>*]:min-w-[85vw] sm:[&>*]:min-w-[360px] lg:[&>*]:min-w-0 [&>*]:snap-start">
          {products.map((product) => {
            const VectorScene = product.Vector;
            const Icon = product.icon;
            return (
              <article
                key={product.id}
                className={`pour-item flex flex-col justify-between p-7 sm:p-8 bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border rounded-3xl ${product.border} shadow-md hover:shadow-xl transition-all duration-300`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 mb-2">
                        {product.readiness}
                      </span>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {product.audience}
                      </div>
                    </div>
                    <div
                      className={`w-11 h-11 rounded-2xl ${product.iconBg} flex items-center justify-center shadow-sm shrink-0`}
                    >
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="py-2 mb-4 flex justify-center">
                    <VectorScene className="w-full max-w-[230px]" />
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
                    {product.name}
                  </h2>
                  <p className="text-emerald-700 dark:text-emerald-400 font-semibold mb-3 text-xs uppercase tracking-wide">
                    {product.tagline}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5">
                    {product.description}
                  </p>

                  <ul className="mb-5 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                    {product.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-slate-700 dark:text-slate-300 text-xs font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-3 py-2 rounded-xl border border-slate-200/70 dark:border-slate-800">
                    {product.architectureHighlight}
                  </p>
                </div>

                <Link
                  href={product.link}
                  className="mt-6 inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  {product.ctaLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </PourSection>
        </LiquidPourSection>

        <div className="bg-[#F8FAFC] dark:bg-[#0a0a0a]">
      {/* Interactive Flat-Vector Ecosystem Modules — desktop md+ */}
      <PourSection className="hidden md:block relative px-6 sm:px-12 pb-28 pt-10 max-w-7xl mx-auto z-10">
        <div className="pour-head text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold block mb-2">
            {content?.modulesEyebrow || "Explore Specialized Modules"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {content?.modulesHeading || "Purpose-Built Experiences Across Platforms"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ecosystemModules.map((mod) => {
            const VectorScene = mod.Vector;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="pour-item group rounded-2xl overflow-hidden bg-white/85 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col p-5"
              >
                <div className="py-2 mb-3 flex justify-center">
                  <VectorScene className="w-full max-w-[200px]" />
                </div>
                <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold block">
                      {mod.subtitle}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {mod.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </PourSection>
      <Footer />
        </div>
      </div>
    </div>
  );
}
