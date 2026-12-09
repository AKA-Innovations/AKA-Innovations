"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  GraduationCap,
  Activity,
  LayoutDashboard,
  CheckCircle2,
  Zap,
  Sprout,
} from "lucide-react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Header } from "@/components/layout/Header";
import { PourSection } from "@/components/ui/PourSection";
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
    subtitle: "Wearable Telemetry",
    Vector: ClinicalTelemetryVector,
    href: "/producthealth",
  },
];

interface ProductCardItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  Vector: React.ComponentType<{ className?: string }>;
  icon: typeof GraduationCap;
  gradient: string;
  border: string;
  iconBg: string;
  link: string;
  features: string[];
  backDetails: {
    title: string;
    points: string[];
    metric: string;
  };
}

export function ProductsView({ content }: { content?: ProductsPageContent }) {
  const products: ProductCardItem[] = [
    {
      id: "school-erp",
      name: content?.schoolErpTitle || "School ERP",
      tagline: content?.schoolErpTagline || "One System. Every School Day. Zero Friction.",
      description:
        content?.schoolErpDescription ||
        "Attendance, exams, fees, homework, transport, and parent communication — handled from a single secure platform built for real school operations.",
      Vector: resolveVectorComponent(content?.schoolErpVector, CmsWebArchitectureVector),
      icon: GraduationCap,
      gradient: "from-blue-100 via-indigo-50 to-blue-50",
      border: "border-blue-200 dark:border-blue-500/30",
      iconBg: "bg-blue-600",
      link: "/school-erp",
      features: [
        "Role-Based Dashboards",
        "Live Activity Feed",
        "Automated Fee Collection",
      ],
      backDetails: {
        title: "Why it works",
        points: [
          "99.9% Uptime for critical exam periods",
          "End-to-end data encryption for student privacy",
          "Mobile-first design for busy parents",
        ],
        metric: "40% reduction in admin overhead",
      },
    },
    {
      id: "health-connect",
      name: content?.healthConnectTitle || "Health Connect",
      tagline: content?.healthConnectTagline || "Proactive Product Health & Monitoring.",
      description:
        content?.healthConnectDescription ||
        "Monitor, analyze, and optimize your healthcare products with intelligent analytics and real-time alerts. Ensure top-tier performance unconditionally.",
      Vector: resolveVectorComponent(content?.healthConnectVector, ClinicalTelemetryVector),
      icon: Activity,
      gradient: "from-orange-100 via-red-50 to-orange-50",
      border: "border-orange-200 dark:border-cyan-500/30",
      iconBg: "bg-orange-500",
      link: "/producthealth",
      features: [
        "Real-time Vitals Monitoring",
        "Compliance Tracking",
        "Predictive Analytics",
      ],
      backDetails: {
        title: "Enterprise Grade",
        points: [
          "HIPAA & GDPR compliant architecture",
          "Instant SMS/Email incident alerts",
          "Deep-link diagnostic reporting",
        ],
        metric: "2ms average latency tracking",
      },
    },
    {
      id: "farm-mitra",
      name: "Farm Mitra",
      tagline: "Agri-First Digital Bahi Khata for Farmers & Contractors.",
      description:
        "Bigha × Rate auto-billing, Hinglish voice entry, FIFO bill settlement, village-wise due reports, and 100% offline sync for rural operations.",
      Vector: MobileScheduleVector,
      icon: Sprout,
      gradient: "from-teal-100 via-emerald-50 to-teal-50",
      border: "border-teal-200 dark:border-emerald-500/30",
      iconBg: "bg-teal-700",
      link: "/farm-mitra",
      features: [
        "Bigha × Rate Auto-Math",
        "Hinglish Voice & FIFO Ledger",
        "Offline-First + WhatsApp Alerts",
      ],
      backDetails: {
        title: "Why It Beats Khatabook",
        points: [
          "Understands Sinchai, Tractor, Spray, Seeds & Crops",
          "Auto-settles oldest farmer dues first via FIFO",
          "Hindi, Hinglish & English UI + 4-digit PIN security",
        ],
        metric: "Works offline in 0-signal fields",
      },
    },
  ];

  const headingWords = (content?.heroHeading || "Built for Scale and Speed").split(" ");

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#0a0a0a] overflow-hidden transition-colors duration-500">
      <Header />
      <div className="absolute inset-0 opacity-40">
        <AmbientBackground />
      </div>

      <section className="relative pt-32 pb-14 px-6 sm:px-12 max-w-7xl mx-auto z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md mb-8 shadow-sm"
        >
          <LayoutDashboard className="w-4 h-4 text-emerald-600" />
          <span className="text-slate-600 dark:text-slate-300 text-sm font-medium tracking-wide">
            {content?.heroBadge || "Our Flagship Products"}
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight flex flex-wrap justify-center gap-x-4">
          {headingWords.map((word, wIdx) => (
            <span key={wIdx} className="inline-block overflow-hidden py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: wIdx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${
                  word === "Scale" || word === "Speed" || word === "and"
                    ? "bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
      </section>

      <PourSection className="relative px-6 sm:px-12 pb-20 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="pour-item">
              <FlipCard product={product} />
            </div>
          ))}
        </div>
      </PourSection>

      {/* Interactive Flat-Vector Ecosystem Modules */}
      <PourSection className="relative px-6 sm:px-12 pb-28 max-w-7xl mx-auto z-10">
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
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </PourSection>
    </div>
  );
}

function FlipCard({ product }: { product: ProductCardItem }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const router = useRouter();
  const VectorScene = product.Vector;

  return (
    <div
      className="group h-[640px] [perspective:1500px] cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => router.push(product.link)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.3, ease: [0.55, 0.055, 0.675, 0.19] }}
      >
        {/* --- FRONT SIDE --- */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-40 blur-xl z-0`}
          />
          <div
            className={`relative h-full flex flex-col p-7 sm:p-9 bg-white/85 dark:bg-slate-800/85 backdrop-blur-xl border border-white dark:border-slate-700 rounded-3xl ${product.border} shadow-xl z-10 overflow-hidden`}
          >
            {/* Clean Un-boxed Vector Stage */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div
                className={`w-12 h-12 rounded-2xl ${product.iconBg} flex items-center justify-center shadow-md shrink-0`}
              >
                <product.icon className="w-6 h-6 text-white" />
              </div>
              <div className="w-44 sm:w-52 ml-auto">
                <VectorScene className="w-full" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {product.name}
            </h2>
            <h3 className="text-emerald-600 dark:text-emerald-400 font-semibold mb-3 text-xs uppercase tracking-wide">
              {product.tagline}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5 flex-1">
              {product.description}
            </p>
            <ul className="mb-6 space-y-2">
              {product.features.map((f: string, i: number) => (
                <li
                  key={i}
                  className="flex items-center text-slate-600 dark:text-slate-300 text-xs font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2.5" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="text-xs text-slate-400 font-medium italic">
              Hover to see technical specs →
            </div>
          </div>
        </div>

        {/* --- BACK SIDE --- */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div
            className={`relative h-full flex flex-col p-8 sm:p-10 bg-slate-900 rounded-3xl border-2 ${product.border} shadow-2xl z-10`}
          >
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`w-12 h-12 rounded-xl ${product.iconBg} flex items-center justify-center`}
              >
                <product.icon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {product.name} Details
              </h2>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h4 className="text-emerald-400 text-sm font-bold uppercase mb-3">
                  {product.backDetails.title}
                </h4>
                <div className="space-y-4">
                  {product.backDetails.points.map((point: string, i: number) => (
                    <div key={i} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-slate-300 text-sm leading-snug">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-orange-400" />
                  <span className="text-xs text-slate-400 uppercase font-bold">
                    Key Performance
                  </span>
                </div>
                <div className="text-xl font-semibold text-white">
                  {product.backDetails.metric}
                </div>
              </div>
            </div>

            <Link
              href={product.link}
              onClick={(e) => e.stopPropagation()}
              className="mt-6 inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl text-white font-semibold transition-all duration-300 bg-white/10 border border-white/20 hover:bg-white hover:text-slate-900"
            >
              Get Started with {product.name}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
