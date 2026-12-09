"use client";

import { useRef, useState } from "react";
import {
  MessageSquareText,
  PenTool,
  Rocket,
  Repeat,
  TrendingUp,
  CheckCircle,
} from "lucide-react";
import { useGsapContext } from "@/lib/gsap";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  MessageSquareText,
  PenTool,
  Rocket,
  Repeat,
  TrendingUp,
  CheckCircle,
};

interface RawProcessStep {
  title: string;
  description: string;
  icon?: string | null;
}

interface HowWeWorkProps {
  processSteps?: RawProcessStep[];
}

export function HowWeWork({ processSteps }: HowWeWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const displaySteps =
    processSteps && processSteps.length > 0
      ? processSteps.map((s, idx) => ({
          id: String(idx + 1).padStart(2, "0"),
          title: s.title,
          description: s.description,
          icon: ICON_MAP[s.icon || ""] || MessageSquareText,
        }))
      : [];

  useGsapContext(
    ({ gsap, ScrollTrigger, reduced }) => {
      if (!sectionRef.current || !timelineRef.current || displaySteps.length === 0) {
        return;
      }

      const stepNodes = gsap.utils.toArray<HTMLElement>(
        ".how-step-item",
        timelineRef.current
      );

      // Scrubbed vertical timeline beam
      if (lineFillRef.current) {
        if (reduced) {
          gsap.set(lineFillRef.current, { scaleY: 1 });
        } else {
          gsap.fromTo(
            lineFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineRef.current,
                start: "top 65%",
                end: "bottom 65%",
                scrub: 0.35,
              },
            }
          );
        }
      }

      // Per-step subtle entrance + active index sync
      stepNodes.forEach((node, idx) => {
        if (!reduced) {
          gsap.fromTo(
            node,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: node,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: node,
          start: "top 58%",
          end: "bottom 58%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    },
    sectionRef,
    [displaySteps.length]
  );

  if (displaySteps.length === 0) {
    return null;
  }

  const scrollToStep = (idx: number) => {
    const el = document.getElementById(`how-step-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section ref={sectionRef} className="py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* LEFT — STICKY INDEX */}
          <div className="lg:sticky lg:top-28 space-y-12">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
                How we work
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-md">
                Our process is designed to reduce risk, eliminate waste, and compound clarity over time.
              </p>
            </div>

            <div className="w-16 h-px bg-gray-300 dark:bg-gray-700" />

            {/* Live Scroll-Synced Process Index */}
            <nav aria-label="Process steps" className="space-y-3">
              {displaySteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    className={`w-full text-left flex items-center gap-4 text-sm py-1.5 px-2.5 -ml-2.5 rounded-lg transition-all duration-300 ${
                      isActive
                        ? "text-gray-900 dark:text-white font-semibold bg-blue-50/70 dark:bg-blue-950/30"
                        : "text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-blue-600 dark:bg-blue-400 scale-125"
                          : "bg-gray-300 dark:bg-gray-700"
                      }`}
                    />
                    <span className="w-7 font-mono text-xs">{step.id}</span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </nav>

            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
              We don’t separate strategy, design, and engineering.
              Treating them as silos is how products quietly fail.
            </p>
          </div>

          {/* RIGHT — EXECUTION TIMELINE */}
          <div ref={timelineRef} className="relative">
            {/* Static track */}
            <div className="absolute left-[18px] top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800" />
            {/* GSAP ScrollTrigger scrubbed fill beam */}
            <div
              ref={lineFillRef}
              aria-hidden="true"
              className="absolute left-[17.5px] top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />

            <div className="space-y-20">
              {displaySteps.map((step, index) => {
                const IconComp = step.icon;
                const isActive = index === activeIndex;
                const isPassed = index <= activeIndex;

                return (
                  <div
                    id={`how-step-${index}`}
                    key={step.id}
                    className="how-step-item relative flex gap-6"
                  >
                    {/* Icon Node */}
                    <div
                      className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-300 shrink-0 ${
                        isActive
                          ? "bg-blue-600 border-blue-600 text-white shadow-[0_0_0_6px_rgba(37,99,235,0.14)] scale-110"
                          : isPassed
                            ? "bg-blue-50 dark:bg-blue-950/60 border-blue-400/70 dark:border-blue-500/50 text-blue-600 dark:text-blue-400"
                            : "bg-white dark:bg-slate-900 border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>

                    {/* Content */}
                    <div className="max-w-lg">
                      <span
                        className={`block text-xs font-mono font-medium mb-1 transition-colors duration-300 ${
                          isActive
                            ? "text-blue-600 dark:text-blue-400"
                            : "text-gray-400"
                        }`}
                      >
                        {step.id}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
