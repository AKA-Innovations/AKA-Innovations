"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GooglePreferredSourceButton } from "@/components/ui/GooglePreferredSourceButton";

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
  const logo3dRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const istTime = useIstClock();

  // GSAP "Wine Pour-Down" scroll reveal + 3D perspective entrance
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

      // 1. Wine curtain pours smoothly from top (0% visible) down to full (100%)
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

      // 2. Liquid meniscus wave glides down with the pour and fades out at bottom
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

      // 3. Content blocks cascade downward like poured liquid settling in 3D space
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

      // 4. Tinted 3D background logo gentle ambient float
      if (logo3dRef.current) {
        gsap.to(logo3dRef.current, {
          y: -14,
          rotateZ: 2,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  // Interactive 3D mouse-tilt for the tinted background logo & bottom scanline wordmark
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const root = footerRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (logo3dRef.current) {
      gsap.to(logo3dRef.current, {
        rotateY: nx * 18,
        rotateX: -ny * 14,
        x: nx * 24,
        duration: 0.9,
        ease: "power2.out",
      });
    }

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
    if (logo3dRef.current) {
      gsap.to(logo3dRef.current, {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        duration: 1.1,
        ease: "power3.out",
      });
    }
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
      className="relative w-full min-h-[88vh] bg-[#04050a] text-slate-200 overflow-hidden font-geist border-t border-white/10 select-none"
      style={{ perspective: "1400px" }}
    >
      {/* Liquid Wine Pour-Down Curtain Wrapper */}
      <div
        ref={wineCurtainRef}
        className="relative w-full min-h-[88vh] flex flex-col justify-between bg-gradient-to-b from-[#070912] via-[#05060c] to-[#020307]"
      >
        {/* Subtle Wine / Indigo-Violet Atmospheric Glow + Tinted 3D Logo Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
        >
          {/* Ambient tinted radial aura */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[75vw] h-[420px] rounded-full bg-gradient-to-b from-[#4f1d3f]/25 via-[#374af2]/15 to-transparent blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[48vw] h-[360px] rounded-full bg-[#7861b5]/15 blur-[130px]" />

          {/* Perspective architectural hairline grid (Thayon-inspired) */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.07]"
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

          {/* Tinted 3D Floating Company Logo Watermark */}
          <div
            ref={logo3dRef}
            className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-[0.08] will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#374af2]/40 via-[#7861b5]/30 to-[#a8325a]/30 blur-3xl scale-110" />
            <Image
              src="/logo.svg"
              alt=""
              fill
              className="object-contain drop-shadow-[0_25px_60px_rgba(120,97,181,0.45)] brightness-150 saturate-150"
            />
          </div>
        </div>

        {/* Liquid Wine Meniscus Wave sweeping down during reveal */}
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
              <stop offset="0%" stopColor="#6b1d45" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#374af2" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7861b5" stopOpacity="0.55" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main Content Container */}
        <div className="relative z-10 container mx-auto px-5 sm:px-8 lg:px-12 max-w-7xl pt-12 pb-8 flex-1 flex flex-col justify-between gap-12">
          {/* Top Architectural Meta Bar */}
          <div className="footer-pour-block flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-[#a8325a] to-[#374af2]" />
              <span>Let&apos;s build software that lasts.</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-slate-500">
                Lucknow, Uttar Pradesh, India
              </span>
              <span className="text-slate-300 font-semibold">
                IST &rarr; {istTime}
              </span>
            </div>
          </div>

          {/* Editorial Hero CTA Row */}
          <div className="footer-pour-block grid grid-cols-1 lg:grid-cols-12 gap-8 items-end py-2">
            <div className="lg:col-span-8">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Ready to build{" "}
                <span className="block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  something bold?
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
                Custom web platforms, mobile apps, and AI-enabled workflows—engineered alongside standalone products including School Operating System, Farm Mitra, and Health Connect.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
              <Link
                href="/contact?subject=Custom+Software+Project"
                className="group inline-flex items-center justify-between gap-6 pb-3 border-b border-white/30 hover:border-white text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-white transition-all"
              >
                <span>Start a Collaboration</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <GooglePreferredSourceButton variant="button" />
            </div>
          </div>

          {/* Navigation & Direct Contact Matrix */}
          <div className="footer-pour-block grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 py-8 border-y border-white/10 text-xs">
            {/* Business Enquiry */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-2 space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Business Enquiry
              </h3>
              <div className="space-y-2 text-sm">
                <a
                  href="mailto:admin@akainnovations.com"
                  className="block font-medium text-white hover:text-cyan-400 transition-colors"
                >
                  E. admin@akainnovations.com
                </a>
                <p className="text-xs text-slate-400">
                  Lucknow, Uttar Pradesh, India
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.instagram.com/akainnovations"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:border-white/35 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://in.linkedin.com/in/akainnovations"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-slate-300 hover:text-white hover:border-white/35 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Company */}
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Company
              </h3>
              <ul className="space-y-2 text-slate-400">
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
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Products
              </h3>
              <ul className="space-y-2 text-slate-400">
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

            {/* Services */}
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Services
              </h3>
              <ul className="space-y-2 text-slate-400">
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

            {/* Legal & Guides */}
            <div className="space-y-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                Legal &amp; Guides
              </h3>
              <ul className="space-y-2 text-slate-400">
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
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] font-mono text-slate-500">
              <p>
                &copy; {new Date().getFullYear()} AKA Innovations. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy-policy"
                  className="hover:text-slate-200 transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="hover:text-slate-200 transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>

            {/* Giant Interactive 3D Scanline Wordmark (TRIONN-inspired) */}
            <div
              ref={wordmarkRef}
              className="relative w-full overflow-hidden pt-2 will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1200 175"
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
                  <linearGradient
                    id="aka-wordmark-tint"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="rgba(168,50,90,0.45)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.35)" />
                    <stop offset="100%" stopColor="rgba(55,74,242,0.45)" />
                  </linearGradient>
                  <mask id="aka-wordmark-mask">
                    <text
                      x="50%"
                      y="138"
                      textAnchor="middle"
                      fill="white"
                      fontSize="124"
                      fontWeight="800"
                      letterSpacing="-3"
                      fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                    >
                      AKA INNOVATIONS
                    </text>
                  </mask>
                </defs>

                {/* Base subtle tinted fill */}
                <rect
                  width="1200"
                  height="175"
                  fill="url(#aka-wordmark-tint)"
                  opacity="0.35"
                  mask="url(#aka-wordmark-mask)"
                />
                {/* Crisp horizontal scanlines */}
                <rect
                  width="1200"
                  height="175"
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
