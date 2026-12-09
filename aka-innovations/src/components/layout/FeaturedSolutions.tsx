"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useGsapContext } from "@/lib/gsap";

// SVGs
import ServiceAiMl from "@/assets/images/servicesaiml.svg";
import ServiceWebApp from "@/assets/images/servicewebapp.svg";
import ServiceMobileApp from "@/assets/images/servicemobileapp.svg";
import ServiceUiUx from "@/assets/images/serviceuiux.svg";

const services = [
  {
    id: "ai-ml",
    shortLabel: "AI & ML",
    title: "AI & Machine Learning Solutions",
    description:
      "We design and deploy AI systems that convert data into actionable insights. Includes predictive modeling, NLP, and intelligent automation.",
    features: [
      "Predictive modeling & statistical learning",
      "Deep learning & computer vision",
      "Intelligent automation frameworks",
    ],
    Illustration: ServiceAiMl,
    accent: "from-blue-500 to-cyan-400",
    dot: "bg-blue-500",
  },
  {
    id: "web",
    shortLabel: "Web & Cloud",
    title: "Web Application Engineering",
    description:
      "Cloud-native, high-availability web applications built for scale. We emphasize performance, security, and seamless interoperability.",
    features: [
      "Full-stack scalable architectures",
      "Microservices & event-driven APIs",
      "Performance optimization",
    ],
    Illustration: ServiceWebApp,
    accent: "from-indigo-500 to-purple-500",
    dot: "bg-indigo-500",
  },
  {
    id: "mobile",
    shortLabel: "Mobile",
    title: "Mobile Application Engineering",
    description:
      "Resilient, cross-platform mobile apps designed for enterprise integration and seamless user interaction.",
    features: [
      "Native & cross-platform development",
      "Secure API integration",
      "Offline-capable architectures",
    ],
    Illustration: ServiceMobileApp,
    accent: "from-pink-500 to-rose-400",
    dot: "bg-pink-500",
  },
  {
    id: "ui-ux",
    shortLabel: "UI/UX",
    title: "UI/UX Engineering",
    description:
      "User experiences grounded in usability science and design systems. We align user behavior with business objectives.",
    features: [
      "User research & journey mapping",
      "Design systems & hi-fi prototypes",
      "Usability validation",
    ],
    Illustration: ServiceUiUx,
    accent: "from-emerald-500 to-teal-400",
    dot: "bg-emerald-500",
  },
];

export function FeaturedSolutions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeService, setActiveService] = useState(0);

  useGsapContext(
    ({ gsap, ScrollTrigger, reduced }) => {
      if (!containerRef.current) return;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            Math.floor(self.progress * services.length),
            services.length - 1
          );
          setActiveService((prev) => (prev === nextIdx ? prev : nextIdx));

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      if (!reduced && orbsRef.current) {
        gsap.to(orbsRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    containerRef,
    []
  );

  const jumpToService = (index: number) => {
    setActiveService(index);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(containerRef.current.offsetHeight - window.innerHeight, 0);
    const targetY = sectionTop + ((index + 0.15) / services.length) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const ActiveIllustration = services[activeService].Illustration;

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative w-full"
      style={{ height: `${services.length * 85}vh` }}
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 md:px-10 pt-16">
        <div className="relative z-20 text-center mb-5 md:mb-8">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-2 md:mb-3">
            Core Capabilities
          </h2>
          <p className="hidden md:block text-lg text-gray-600 dark:text-gray-300 font-light">
            Engineering excellence across every layer of the stack.
          </p>
        </div>

        {/* Soft Ambient Background Orbs with GSAP scroll drift */}
        <div
          ref={orbsRef}
          className="absolute inset-0 overflow-hidden pointer-events-none transform-gpu opacity-45 dark:opacity-30"
        >
          <div className="absolute top-[15%] left-[12%] w-[220px] h-[220px] rounded-full bg-gradient-to-br from-[#5F9FFF] via-[#7E69FF] to-[#f472b6] blur-3xl" />
          <div className="absolute top-[10%] right-[4%] w-[300px] h-[300px] rounded-full bg-gradient-to-bl from-[#98FFCE] via-[#838FFF] to-[#60B2FF] blur-3xl" />
          <div className="absolute bottom-[5%] left-[6%] w-[320px] h-[320px] rounded-full bg-gradient-to-tr from-[#98FFCE] via-[#5F9FFF] to-[#3F2FA5] blur-3xl" />
        </div>

        {/* Card Wrapper */}
        <div className="relative z-10 w-full max-w-6xl mx-auto">
          {/* Interactive Capability Switcher + Scroll Progress Rail */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            {services.map((srv, i) => {
              const isActive = i === activeService;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => jumpToService(i)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border ${
                    isActive
                      ? "bg-gray-900 dark:bg-white text-white dark:text-slate-900 border-gray-900 dark:border-white shadow-sm"
                      : "bg-white/60 dark:bg-slate-900/60 text-gray-600 dark:text-gray-300 border-gray-200/80 dark:border-white/10 hover:bg-white dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="font-mono opacity-60 mr-1.5">0{i + 1}</span>
                  {srv.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="relative bg-white/60 dark:bg-slate-900/65 backdrop-blur-xl rounded-[2.25rem] border border-white/70 dark:border-white/10 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.12)] dark:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.5)] p-6 sm:p-10 md:p-14 overflow-hidden">
            {/* Subtle top scroll rail inside the showcase card */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gray-200/60 dark:bg-white/5">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500 will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 0.99 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-14"
              >
                {/* Left Content */}
                <div className="flex-1 space-y-6 text-center md:text-left">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      0{activeService + 1} / 0{services.length} — {services[activeService].shortLabel}
                    </span>
                    <h3 className="text-2xl sm:text-4xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                      {services[activeService].title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
                      {services[activeService].description}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {services[activeService].features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-center md:justify-start gap-3 text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base"
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${services[activeService].dot}`}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div>
                    <Link
                      href="/services"
                      aria-label={`Learn more about ${services[activeService].title}`}
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group hover:gap-3 transition-all"
                    >
                      <span className="border-b border-blue-600/0 group-hover:border-blue-600 dark:group-hover:border-blue-400 transition-colors">
                        Learn more
                      </span>
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Right Illustration */}
                <div className="flex-1 w-full flex justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-full max-w-[230px] sm:max-w-[280px] md:max-w-[340px]"
                  >
                    <ActiveIllustration className="w-full h-auto drop-shadow-xl" />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
