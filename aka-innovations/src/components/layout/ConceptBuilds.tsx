"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Layers, ShieldCheck, Cpu } from "lucide-react";
import Link from "next/link";
import { batchScrollReveal, useGsapContext } from "@/lib/gsap";

interface RawProject {
  id?: string | number;
  name: string;
  industry?: string | null;
  category?: { name?: string | null } | null;
  challenges?: string | null;
  objectives?: string | null;
  shortDescription?: string | null;
  solution?: string | null;
  results?: string | null;
  detailedDescription?: string | null;
  technologies?: unknown;
}

interface DisplayProject {
  id: string | number;
  title: string;
  category: string;
  problem: string;
  solution: string;
  stack: string[];
  icon: React.ComponentType<{ className?: string }>;
}

interface ConceptBuildsProps {
  projects?: RawProject[];
}

function ConceptCard({ project }: { project: DisplayProject }) {
  const IconComp = project.icon;
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="concept-card group relative flex flex-col p-8 bg-gray-50/90 dark:bg-slate-900/50 rounded-3xl border border-gray-200/80 dark:border-white/10 hover:border-blue-300/80 dark:hover:border-blue-500/30 hover:bg-white dark:hover:bg-slate-800/80 hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      {/* Subtle SaaS pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(59, 130, 246, 0.08), transparent 65%)`,
        }}
      />

      {/* Icon */}
      <div className="relative z-10 w-12 h-12 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-white/10 flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 group-hover:border-blue-300 dark:group-hover:border-blue-500/40 transition-all duration-300">
        <IconComp className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
      </div>

      {/* Title */}
      <div className="relative z-10 mb-5">
        <span className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase block mb-2">
          {project.category}
        </span>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-4 mb-8 flex-grow">
        <div>
          <span className="text-sm font-semibold text-gray-900 dark:text-white block mb-1">
            Problem / Requirement
          </span>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {project.problem}
          </p>
        </div>
        <div>
          <span className="text-sm font-semibold text-gray-900 dark:text-white block mb-1">
            Architectural Solution
          </span>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      {project.stack.length > 0 && (
        <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech: string) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function ConceptBuilds({ projects: rawProjects }: ConceptBuildsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const displayProjects: DisplayProject[] =
    rawProjects && rawProjects.length > 0
      ? rawProjects.map((p, idx) => ({
          id: p.id || idx,
          title: p.name,
          category: `${p.industry || "Enterprise Systems"} • ${p.category?.name || "Digital Engineering"}`,
          problem: p.challenges || p.objectives || p.shortDescription || "",
          solution:
            p.solution || p.results || p.detailedDescription || p.shortDescription || "",
          stack: Array.isArray(p.technologies)
            ? p.technologies.filter((t): t is string => typeof t === "string")
            : [],
          icon: idx % 3 === 0 ? ShieldCheck : idx % 3 === 1 ? Layers : Cpu,
        }))
      : [];

  useGsapContext(
    () => {
      if (!sectionRef.current || displayProjects.length === 0) return;
      batchScrollReveal(".concept-card", { y: 26, stagger: 0.09, duration: 0.65 });
    },
    sectionRef,
    [displayProjects.length]
  );

  if (displayProjects.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} className="py-28 px-4 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Proof of Capability
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-light leading-relaxed">
              These are real systems built to handle scale, complexity, and operational responsibility.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all"
          >
            Explore Services <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Cards — horizontal snap-scroll on mobile, grid on md+ */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-10 md:overflow-visible [&>*]:min-w-[84vw] sm:[&>*]:min-w-[320px] md:[&>*]:min-w-0 [&>*]:snap-start">
          {displayProjects.map((project) => (
            <ConceptCard key={project.id} project={project} />
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-14 md:hidden flex justify-center">
          <Link
            href="/services"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold"
          >
            Explore Services <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
