"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import { batchScrollReveal, useGsapContext } from "@/lib/gsap";
import LogisticsIcon from "@/assets/services/logistics.svg";
import EducationIcon from "@/assets/services/education.svg";
import RetailIcon from "@/assets/services/retail.svg";
import HealthcareIcon from "@/assets/services/healthcare.svg";
import SaasIcon from "@/assets/services/saas.svg";
import { Cpu, Globe, Smartphone, Layers, Code, Server, Database } from "lucide-react";

type IconComponentType = React.ElementType<{ className?: string }>;

const ICON_MAP: Record<string, IconComponentType> = {
  Cpu: Cpu,
  Globe: Globe,
  Smartphone: Smartphone,
  Layers: Layers,
  Code: Code,
  Server: Server,
  Database: Database,
  Logistics: LogisticsIcon,
  Education: EducationIcon,
  Retail: RetailIcon,
  Healthcare: HealthcareIcon,
  Saas: SaasIcon,
};

const DEFAULT_ICONS = [LogisticsIcon, EducationIcon, RetailIcon, HealthcareIcon, SaasIcon];

interface DisplayService {
  id: string | number;
  name: string;
  description: string;
  icon: IconComponentType;
}

interface RawService {
  id?: string | number;
  name: string;
  shortDescription?: string | null;
  icon?: string | null;
}

function TiltCard({ industry }: { industry: DisplayService }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    x.set(px);
    y.set(py);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const IconComponent = industry.icon;

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="service-tilt-card group relative w-full max-w-[190px] cursor-pointer"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-[#7E69FF]/40 via-[#5F9FFF]/40 to-[#FE3D41]/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="relative z-10 flex flex-col items-center text-center space-y-4 p-5 rounded-3xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-white/70 dark:border-white/10 shadow-xl"
      >
        {/* Floating Icon Box */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-28 h-28 rounded-2xl bg-white/70 dark:bg-slate-800/70 border border-white/80 dark:border-white/10 shadow-lg flex items-center justify-center overflow-hidden"
        >
          {/* Icon */}
          <div className="absolute inset-0 transition-all duration-300 group-hover:opacity-10 group-hover:scale-90 group-hover:blur-sm flex items-center justify-center">
            <IconComponent
              className={
                typeof IconComponent === "function"
                  ? "w-12 h-12 text-blue-500"
                  : "w-20 h-20"
              }
            />
          </div>

          {/* Description */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 px-3">
            <p className="text-xs text-gray-800 dark:text-gray-200 font-medium leading-snug">
              {industry.description}
            </p>
          </div>
        </motion.div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-tight">
          {industry.name}
        </h3>
      </motion.div>
    </motion.article>
  );
}

interface ServicesProps {
  services?: RawService[];
}

export function Services({ services }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const displayServices: DisplayService[] = (services && services.length > 0)
    ? services.map((s, idx) => ({
        id: s.id || idx,
        name: s.name,
        description: s.shortDescription || "",
        icon: (s.icon ? ICON_MAP[s.icon] : undefined) || DEFAULT_ICONS[idx % DEFAULT_ICONS.length],
      }))
    : [];

  useGsapContext(
    () => {
      if (!sectionRef.current || displayServices.length === 0) return;
      batchScrollReveal(".service-tilt-card", { y: 22, stagger: 0.08, duration: 0.55 });
    },
    sectionRef,
    [displayServices.length]
  );

  if (displayServices.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} className="relative py-12 md:py-20 px-3 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="text-center space-y-2 mb-8 md:mb-14">
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          Disciplines &amp; Solutions
        </h2>
        <p className="hidden sm:block text-gray-600 dark:text-gray-400 text-sm max-w-xl mx-auto">
          Tailored engineering capabilities managed directly from our core CMS platform.
        </p>
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 md:flex-wrap md:justify-center md:gap-6 lg:gap-8 md:overflow-visible [&>*]:min-w-[78vw] sm:[&>*]:min-w-[280px] md:[&>*]:min-w-0 [&>*]:snap-start">
        {displayServices.map((ind) => (
          <TiltCard key={ind.id} industry={ind} />
        ))}
      </div>
    </section>
  );
}
