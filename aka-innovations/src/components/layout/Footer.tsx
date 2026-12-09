"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GooglePreferredSourceButton } from "@/components/ui/GooglePreferredSourceButton";
import { AkaLogo3D } from "@/components/layout/AkaLogo3D";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Engineering Team", href: "/team" },
  { label: "Brand & Search Profile", href: "/profile" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "All Products Overview", href: "/products" },
  { label: "School Operating System", href: "/school-erp" },
  { label: "Health-Connect App", href: "/producthealth" },
  { label: "Farm Mitra Ledger", href: "/farm-mitra" },
];

const SERVICE_LINKS = [
  { label: "Services Overview", href: "/services" },
  { label: "AI & Automation", href: "/services#capabilities-ai" },
  { label: "Web & Cloud Systems", href: "/services#capabilities-cloud" },
  { label: "Mobile App Engineering", href: "/services#capabilities-mobile" },
  { label: "Custom ERPs & SaaS", href: "/services#capabilities-saas" },
  { label: "Healthcare Software", href: "/services/healthcare-software-development" },
];

const LEGAL_GUIDE_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
  { label: "What is School ERP?", href: "/guides/what-is-school-erp" },
  { label: "Traditional vs AI ERP", href: "/compare/traditional-school-erp" },
  { label: "How to Choose ERP", href: "/guides/choose-school-erp" },
];

function useIstClock() {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("IST");
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const wineCurtainRef = useRef<HTMLDivElement>(null);
  const wineWaveRef = useRef<SVGSVGElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const istTime = useIstClock();

  // GSAP "Wine Pour-Down" scroll reveal
  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      if (wineCurtainRef.current) {
        wineCurtainRef.current.style.clipPath = "inset(0% 0% 0% 0%)";
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          end: "top 25%",
          once: true,
        },
      });

      // 1. Liquid curtain pours smoothly from top down to bottom
      if (wineCurtainRef.current) {
        tl.fromTo(
          wineCurtainRef.current,
          { clipPath: "inset(0% 0% 96% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
          },
          0
        );
      }

      // 2. Liquid meniscus wave glides down with the pour
      if (wineWaveRef.current) {
        tl.fromTo(
          wineWaveRef.current,
          { yPercent: -10, opacity: 0.9 },
          {
            yPercent: 180,
            opacity: 0,
            duration: 1.15,
            ease: "power3.inOut",
          },
          0
        );
      }

      // 3. Content blocks cascade downward into place
      const pourBlocks = root.querySelectorAll(".footer-pour-block");
      if (pourBlocks.length > 0) {
        tl.fromTo(
          pourBlocks,
          { y: -32, opacity: 0, rotateX: 10 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power3.out",
          },
          0.18
        );
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Pointer tracking for the 3D WebGL logo model and bottom scanline wordmark
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const root = footerRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    pointerRef.current.x = nx;
    pointerRef.current.y = ny;

    if (wordmarkRef.current) {
      gsap.to(wordmarkRef.current, {
        rotateY: nx * 6,
        rotateX: -ny * 5,
        duration: 0.8,
        ease: "power2.out",
      });
    }
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    if (wordmarkRef.current) {
      gsap.to(wordmarkRef.current, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    }
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-0 lg:min-h-[88vh] bg-[#0a0d14] text-slate-200 overflow-hidden font-geist border-t border-white/10 select-none"
      style={{ perspective: "1400px" }}
    >
      {/* Liquid Wine Pour-Down Curtain Wrapper — Balanced Dark Surface */}
      <div
        ref={wineCurtainRef}
        className="relative w-full min-h-0 lg:min-h-[88vh] flex flex-col justify-between bg-[#0a0d14]"
      >
        {/* Architectural Hairline Grid + Softened, Dormant 3D Extruded AKA Logo Model */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center"
        >
          <svg
            className="hidden md:block absolute inset-0 w-full h-full opacity-[0.04]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="footer-arch-grid"
                width="160"
                height="160"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 160 0 L 0 0 0 160"
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="0.75"
                />
                <path
                  d="M -4 -4 L 4 4 M 4 -4 L -4 4"
                  stroke="rgba(255,255,255,0.7)"
                  strokeWidth="0.9"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-arch-grid)" />
          </svg>

          {/* Dormant, softly blurred WebGL 3D AKA Monogram behind balanced dark scrim */}
          <AkaLogo3D
            pointerRef={pointerRef}
            className="w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] opacity-25 blur-[6px]"
          />
          <div className="absolute inset-0 bg-[#0a0d14]/40 backdrop-blur-[1px]" />
        </div>

        {/* Liquid Meniscus Wave sweeping down during reveal */}
        <svg
          ref={wineWaveRef}
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 w-full h-24 z-30 opacity-0"
        >
          <path
            d="M0,40 C240,110 480,0 720,55 C960,110 1200,15 1440,50 L1440,0 L0,0 Z"
            fill="url(#wine-pour-gradient)"
          />
          <defs>
            <linearGradient id="wine-pour-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main Content Container */}
        <div className="relative z-20 container mx-auto px-4 sm:px-8 lg:px-12 max-w-7xl pt-8 pb-6 lg:pt-12 lg:pb-8 flex-1 flex flex-col justify-between gap-8 lg:gap-12">
          {/* Top Architectural Meta Bar */}
          <div className="footer-pour-block flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-200">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-white/80" />
              <span>Let&apos;s build software that lasts.</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-slate-300">
                Lucknow, Uttar Pradesh, India
              </span>
              <span className="text-white font-semibold">
                IST &rarr; {istTime}
              </span>
            </div>
          </div>

          {/* Editorial Hero CTA Row */}
          <div className="footer-pour-block grid grid-cols-1 lg:grid-cols-12 gap-8 items-end py-2">
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.05]">
                Ready to build{" "}
                <span className="block text-slate-200">
                  something bold?
                </span>
              </h2>
              <p className="hidden sm:block mt-4 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                Custom web platforms, mobile apps, and AI-enabled workflows—engineered alongside standalone products including School Operating System, Farm Mitra, and Health Connect.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
              <Link
                href="/contact?subject=Custom+Software+Project"
                className="group inline-flex items-center justify-between gap-6 pb-3 border-b border-white/40 hover:border-white text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-white transition-all"
              >
                <span>Start a Collaboration</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <div className="hidden sm:block">
                <GooglePreferredSourceButton variant="button" />
              </div>
            </div>
          </div>

          {/* Navigation & Direct Contact Matrix */}
          <div className="footer-pour-block grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-white/15 text-xs">
            {/* Business Enquiry */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Business Enquiry
              </h3>
              <div className="space-y-1.5 text-sm">
                <a
                  href="mailto:admin@akainnovations.com"
                  className="block font-medium text-white hover:text-cyan-300 transition-colors"
                >
                  E. admin@akainnovations.com
                </a>
                <p className="text-xs text-slate-300">
                  Lucknow, Uttar Pradesh, India
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.instagram.com/akainnovations"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs text-slate-200 hover:text-white hover:border-white/45 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://in.linkedin.com/in/akainnovations"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs text-slate-200 hover:text-white hover:border-white/45 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Company
              </h3>
              <ul className="space-y-2 text-slate-200">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Products
              </h3>
              <ul className="space-y-2 text-slate-200">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services — desktop md+ */}
            <div className="hidden md:block space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Services
              </h3>
              <ul className="space-y-2 text-slate-200">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Guides — desktop md+ (Privacy & Terms stay in bottom bar) */}
            <div className="hidden md:block space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
                Legal &amp; Guides
              </h3>
              <ul className="space-y-2 text-slate-200">
                {LEGAL_GUIDE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright + Interactive 3D Scanline Wordmark */}
          <div className="footer-pour-block space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] font-mono text-slate-300">
              <p>
                &copy; {new Date().getFullYear()} AKA Innovations. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>

            {/* Giant Interactive 3D Scanline Wordmark (Monochrome) */}
            <div
              ref={wordmarkRef}
              className="relative w-full overflow-hidden pt-2 will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1320 165"
                className="w-full h-auto block"
                role="img"
                aria-label="AKA Innovations"
              >
                <defs>
                  <pattern
                    id="aka-scanlines"
                    width="10"
                    height="6"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="2"
                      x2="10"
                      y2="2"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.8"
                    />
                  </pattern>
                  <mask id="aka-wordmark-mask">
                    <text
                      x="50%"
                      y="128"
                      textAnchor="middle"
                      fill="white"
                      fontSize="106"
                      fontWeight="800"
                      letterSpacing="-2"
                      fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                    >
                      AKA INNOVATIONS
                    </text>
                  </mask>
                </defs>

                {/* Base subtle monochrome fill */}
                <rect
                  width="1320"
                  height="165"
                  fill="rgba(255,255,255,0.08)"
                  mask="url(#aka-wordmark-mask)"
                />
                {/* Crisp horizontal scanlines */}
                <rect
                  width="1320"
                  height="165"
                  fill="url(#aka-scanlines)"
                  mask="url(#aka-wordmark-mask)"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
