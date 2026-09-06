'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Cpu, Globe, Smartphone, Layers, Sparkles, CheckCircle2, ArrowRight, Code, Server, Database } from 'lucide-react';
import Link from 'next/link';

interface Discipline {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  accentBg: string;
  badgeBorder: string;
  icon: React.ComponentType<{ className?: string }>;
  bgImage?: string;
  features: string[];
  deliverables: string[];
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu: Cpu,
  Globe: Globe,
  Smartphone: Smartphone,
  Layers: Layers,
  Sparkles: Sparkles,
  Code: Code,
  Server: Server,
  Database: Database,
};

const ACCENTS = [
  {
    accentColor: "text-cyan-600 dark:text-cyan-400",
    accentBg: "bg-cyan-50 dark:bg-cyan-500/10",
    badgeBorder: "border-cyan-200 dark:border-cyan-500/30",
    bgImage: "/images/services_ai_ml_bg.png",
  },
  {
    accentColor: "text-indigo-600 dark:text-indigo-400",
    accentBg: "bg-indigo-50 dark:bg-indigo-500/10",
    badgeBorder: "border-indigo-200 dark:border-indigo-500/30",
    bgImage: "/images/services_cloud_web_bg.png",
  },
  {
    accentColor: "text-emerald-600 dark:text-emerald-400",
    accentBg: "bg-emerald-50 dark:bg-emerald-500/10",
    badgeBorder: "border-emerald-200 dark:border-emerald-500/30",
    bgImage: "/images/services_mobile_iot_bg.png",
  },
  {
    accentColor: "text-purple-600 dark:text-purple-400",
    accentBg: "bg-purple-50 dark:bg-purple-500/10",
    badgeBorder: "border-purple-200 dark:border-purple-500/30",
    bgImage: "/images/services_cloud_web_bg.png",
  },
];

interface DisciplineCardProps {
  disc: Discipline;
  idx: number;
}

function DisciplineCard({ disc, idx }: DisciplineCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const IconComponent = disc.icon;

  return (
    <div 
      ref={containerRef}
      className="relative min-h-[90vh] py-24 flex items-center border-b border-slate-200 dark:border-slate-800/60 overflow-hidden"
    >
      {/* Background Graphic Image */}
      {disc.bgImage && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-10 dark:opacity-20 pointer-events-none z-0">
          <Image
            src={disc.bgImage}
            alt={disc.title}
            fill
            className="object-contain object-right"
          />
        </div>
      )}

      <div className="container mx-auto px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Left Pane */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              {/* Badge Phase Header */}
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${disc.accentBg} ${disc.badgeBorder} border mb-6`}>
                <IconComponent className={`w-4 h-4 ${disc.accentColor}`} />
                <span className={`text-xs font-mono font-bold tracking-widest ${disc.accentColor}`}>
                  {disc.phase}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-4">
                {disc.title}
              </h2>

              <p className={`text-lg sm:text-xl font-medium ${disc.accentColor} mb-4 leading-snug`}>
                {disc.subtitle}
              </p>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {disc.description}
              </p>
            </motion.div>

            {/* Features Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3 pt-2"
            >
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                CORE ENGINEERING CAPABILITIES
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {disc.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${disc.accentColor}`} />
                    <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Primary Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-4"
            >
              <Link
                href={`/contact?service=${encodeURIComponent(disc.id)}`}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:opacity-90 transition-all shadow-md active:scale-95`}
              >
                Inquire About {disc.title.split(" ")[0]} Engineering
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Pane Deliverables Specs Box */}
          <div className="lg:col-span-5">
            <div className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 lg:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                  SHIPPED DELIVERABLES
                </span>
                <Sparkles className={`w-4 h-4 ${disc.accentColor}`} />
              </div>

              <div className="space-y-3">
                {disc.deliverables.map((deliv, dIdx) => (
                  <div 
                    key={dIdx} 
                    className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 text-xs font-mono font-medium text-slate-800 dark:text-slate-200"
                  >
                    <span>{deliv}</span>
                    <span className={`text-[10px] font-bold ${disc.accentColor}`}>READY</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

interface ServicesStorylineProps {
  services?: any[];
}

export default function ServicesStoryline({ services }: ServicesStorylineProps) {
  const formattedDisciplines: Discipline[] = (services && services.length > 0)
    ? services.map((s, idx) => {
        const accent = ACCENTS[idx % ACCENTS.length];
        const IconComponent = ICON_MAP[s.icon || ''] || Layers;
        return {
          id: s.slug || `service-${idx}`,
          phase: `PHASE ${String(idx + 1).padStart(2, '0')} — ${s.name.toUpperCase()}`,
          title: s.name,
          subtitle: s.shortDescription || "",
          description: s.detailedDescription || s.shortDescription || "",
          accentColor: accent.accentColor,
          accentBg: accent.accentBg,
          badgeBorder: accent.badgeBorder,
          icon: IconComponent,
          bgImage: accent.bgImage,
          features: Array.isArray(s.features) ? s.features : [],
          deliverables: Array.isArray(s.benefits) && s.benefits.length > 0 
            ? s.benefits 
            : (Array.isArray(s.technologies) ? s.technologies : []),
        };
      })
    : [];

  if (formattedDisciplines.length === 0) {
    return (
      <section className="py-24 text-center text-slate-500 font-mono text-sm">
        No published services found in CMS.
      </section>
    );
  }

  return (
    <section id="engineering-disciplines">
      {formattedDisciplines.map((disc, idx) => (
        <DisciplineCard key={disc.id} disc={disc} idx={idx} />
      ))}
    </section>
  );
}
