"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useGsapContext } from "@/lib/gsap";

const emptySubscribe = () => () => {};

export interface HeroSettings {
  headline?: string;
  supportingText?: string;
  primaryCtaText?: string;
  primaryCtaUrl?: string;
  secondaryCtaText?: string;
  secondaryCtaUrl?: string;
}

export function Hero({ settings }: { settings?: HeroSettings }) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Subtle 3D Tilt & Spotlight Motion Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-4deg", "4deg"]);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / rect.width);
    y.set((event.clientY - rect.top - rect.height / 2) / rect.height);
    setSpotlight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  // GSAP ScrollTrigger: subtle depth parallax & scroll-cue fade
  useGsapContext(
    ({ gsap, reduced }) => {
      if (reduced || !sectionRef.current) return;

      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (cardWrapperRef.current) {
        gsap.to(cardWrapperRef.current, {
          y: -28,
          scale: 0.985,
          opacity: 0.85,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "20% top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "22% top",
            scrub: true,
          },
        });
      }
    },
    sectionRef,
    []
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-20 overflow-hidden pt-24 md:pt-20 dark:bg-[#0a0a0a] [perspective:1000px]"
    >
      {/* Background Image with subtle GSAP scroll parallax */}
      <div
        ref={backdropRef}
        className="absolute inset-0 pointer-events-none select-none will-change-transform dark:opacity-10"
      >
        <motion.div
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={isDark ? "/heroBack_dark.svg" : "/heroBack.svg"}
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>

      {/* Soft Gradient Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[70vw] max-w-[700px] h-[70vw] max-h-[700px] rounded-full bg-gradient-to-tr from-blue-400/15 via-indigo-400/10 to-purple-400/15 blur-[90px]" />

      {/* Glass Card */}
      <div ref={cardWrapperRef} className="relative z-10 w-full max-w-7xl flex flex-col items-center will-change-transform">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
          className="w-full flex flex-col items-center"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            style={{
              rotateX: rotateX,
              rotateY: rotateY,
              transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
              x.set(0);
              y.set(0);
              setSpotlight((prev) => ({ ...prev, active: false }));
            }}
            className="relative overflow-hidden p-6 sm:p-10 md:px-16 md:py-14 w-full rounded-[2rem] md:rounded-[3rem] bg-white/55 dark:bg-slate-900/45 backdrop-blur-lg border border-white/50 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] text-center will-change-transform transition-shadow duration-300 hover:shadow-2xl dark:hover:shadow-[0_20px_80px_rgba(139,92,246,0.16)]"
          >
            {/* Subtle interactive cursor spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: spotlight.active ? 1 : 0,
                background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.09), transparent 60%)`,
              }}
            />

            {/* Heading */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="relative z-10 text-3xl sm:text-4xl lg:text-5xl xl:text-5xl font-bold tracking-tight text-[#1a1a1a] dark:text-white mb-6 leading-tight"
            >
              {settings?.headline ? (
                settings.headline
              ) : (
                <>
                  We build software that keeps
                  <span className="bg-gradient-to-r from-[#374af2] via-[#7861b5] to-[#f28686] bg-clip-text text-transparent block mt-2">
                    essential operations moving.
                  </span>
                </>
              )}
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="relative z-10 text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-light"
            >
              {settings?.supportingText ||
                "AKA Innovations designs and engineers digital products for schools and growing businesses—from school management platforms to custom web, mobile, and automation systems. Work directly with the people building your product."}
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-10 w-full sm:w-auto"
          >
            <Link
              href={settings?.primaryCtaUrl || "/contact?subject=Custom+Software+Project"}
              className="
                w-full sm:w-auto text-center
                px-8 py-3.5 rounded-full
                bg-white dark:bg-[#A78BFA] text-[#1a1a1a] dark:text-slate-900 font-semibold
                border border-white/60 dark:border-transparent
                shadow-md hover:shadow-lg dark:hover:bg-[#8b5cf6]
                transition-all duration-300
                hover:-translate-y-[1px] active:scale-[0.98]
              "
            >
              {settings?.primaryCtaText || "Discuss a project"}
            </Link>

            <Link
              href={settings?.secondaryCtaUrl || "/school-erp"}
              className="
                w-full sm:w-auto flex justify-center items-center gap-2
                px-8 py-3.5 rounded-full
                bg-white/80 dark:bg-white/10 text-[#1a1a1a] dark:text-white font-semibold
                hover:bg-white dark:hover:bg-white/20
                border border-transparent dark:border-white/20
                transition-all duration-300
                hover:-translate-y-[1px] active:scale-[0.98]
              "
            >
              {settings?.secondaryCtaText || "Explore School ERP"}
              <Play className="w-4 h-4 fill-current" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle SaaS Scroll Cue */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-gray-500 dark:text-gray-400"
      >
        <span className="text-[11px] uppercase tracking-[0.2em] font-medium">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-gray-400/70 to-transparent dark:from-gray-500/70 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-indigo-500 dark:bg-indigo-400"
          />
        </div>
      </div>
    </section>
  );
}
