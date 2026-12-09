"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export type LiquidPourTheme =
  | "saas"
  | "services"
  | "products"
  | "blog"
  | "school"
  | "health"
  | "farm";

interface ThemePalette {
  backWaveDark: string;
  backWaveLight: string;
  darkRgb: string;
  lightRgb: string;
  crestDark: string;
  crestLight: string;
  bubbleDark: string;
  bubbleLight: string;
}

const LIQUID_THEMES: Record<LiquidPourTheme, ThemePalette> = {
  saas: {
    backWaveDark: "rgba(34, 211, 238, 0.10)",
    backWaveLight: "rgba(55, 74, 242, 0.08)",
    darkRgb: "8, 12, 23",
    lightRgb: "255, 255, 255",
    crestDark: "rgba(103, 232, 249, 0.28)",
    crestLight: "rgba(59, 130, 246, 0.24)",
    bubbleDark: "165, 243, 252",
    bubbleLight: "56, 189, 248",
  },
  services: {
    backWaveDark: "rgba(6, 182, 212, 0.12)",
    backWaveLight: "rgba(14, 165, 233, 0.10)",
    darkRgb: "7, 13, 24",
    lightRgb: "255, 255, 255",
    crestDark: "rgba(34, 211, 238, 0.34)",
    crestLight: "rgba(2, 132, 199, 0.28)",
    bubbleDark: "103, 232, 249",
    bubbleLight: "14, 165, 233",
  },
  products: {
    backWaveDark: "rgba(16, 185, 129, 0.12)",
    backWaveLight: "rgba(16, 185, 129, 0.10)",
    darkRgb: "10, 10, 10",
    lightRgb: "248, 250, 252",
    crestDark: "rgba(52, 211, 153, 0.32)",
    crestLight: "rgba(5, 150, 105, 0.26)",
    bubbleDark: "110, 231, 183",
    bubbleLight: "16, 185, 129",
  },
  blog: {
    backWaveDark: "rgba(245, 158, 11, 0.12)",
    backWaveLight: "rgba(217, 119, 6, 0.10)",
    darkRgb: "7, 17, 31",
    lightRgb: "250, 248, 245",
    crestDark: "rgba(251, 191, 36, 0.32)",
    crestLight: "rgba(217, 119, 6, 0.26)",
    bubbleDark: "253, 230, 138",
    bubbleLight: "217, 119, 6",
  },
  school: {
    backWaveDark: "rgba(245, 158, 11, 0.13)",
    backWaveLight: "rgba(245, 158, 11, 0.10)",
    darkRgb: "9, 13, 22",
    lightRgb: "255, 255, 255",
    crestDark: "rgba(251, 191, 36, 0.34)",
    crestLight: "rgba(217, 119, 6, 0.28)",
    bubbleDark: "253, 230, 138",
    bubbleLight: "217, 119, 6",
  },
  health: {
    backWaveDark: "rgba(34, 211, 238, 0.13)",
    backWaveLight: "rgba(6, 182, 212, 0.10)",
    darkRgb: "7, 17, 31",
    lightRgb: "255, 255, 255",
    crestDark: "rgba(34, 211, 238, 0.34)",
    crestLight: "rgba(6, 182, 212, 0.28)",
    bubbleDark: "165, 243, 252",
    bubbleLight: "6, 182, 212",
  },
  farm: {
    backWaveDark: "rgba(16, 185, 129, 0.13)",
    backWaveLight: "rgba(15, 118, 110, 0.10)",
    darkRgb: "6, 19, 17",
    lightRgb: "248, 250, 252",
    crestDark: "rgba(52, 211, 153, 0.34)",
    crestLight: "rgba(15, 118, 110, 0.28)",
    bubbleDark: "110, 231, 183",
    bubbleLight: "15, 118, 110",
  },
};

interface Bubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  wobble: number;
  alpha: number;
}

interface LiquidPourSectionProps {
  children: React.ReactNode;
  theme?: LiquidPourTheme;
  id?: string;
  ariaLabelledBy?: string;
  className?: string;
  contentClassName?: string;
  sectionRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Reusable 60fps HTML5 Canvas Liquid Pour Scroll wrapper.
 * Renders dynamic wave physics, scroll-velocity sloshing, rising micro-bubbles,
 * and a synced wavy clipPath tailored to each page's light/dark theme palette.
 */
export function LiquidPourSection({
  children,
  theme = "saas",
  id,
  ariaLabelledBy,
  className,
  contentClassName,
  sectionRef: externalRef,
}: LiquidPourSectionProps) {
  const internalRef = useRef<HTMLElement>(null);
  const sectionRef = externalRef ?? internalRef;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentClipRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const clipEl = contentClipRef.current;
    if (!section || !canvas || !clipEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      clipEl.style.clipPath = "none";
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = LIQUID_THEMES[theme];
    let width = 0;
    let height = 0;
    const waveBandHeight = 96;

    const bubbles: Bubble[] = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 37) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 1.5 + (i % 4) * 1.1,
      speed: 0.25 + (i % 5) * 0.12,
      wobble: i * 0.8,
      alpha: 0.14 + (i % 4) * 0.07,
    }));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 360);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(section);

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let smoothVelocity = 0;
    let phase = 0;
    let rafId = 0;

    const onScroll = () => {
      const nowY = window.scrollY;
      scrollVelocity = Math.min(Math.abs(nowY - lastScrollY), 90);
      lastScrollY = nowY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = () => {
      rafId = requestAnimationFrame(render);

      scrollVelocity *= 0.9;
      smoothVelocity += (scrollVelocity - smoothVelocity) * 0.14;

      const isDark = resolvedTheme === "dark";
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const rawProgress = 1 - Math.max(0, Math.min(1, rect.top / vh));
      const baseAmp = 10 + smoothVelocity * 0.42;
      const settleFactor = rawProgress > 0.92 ? (1 - rawProgress) / 0.08 : 1;
      const amp = Math.max(4, baseAmp * Math.max(0.35, settleFactor));

      phase += 0.032 + smoothVelocity * 0.0028;

      ctx.clearRect(0, 0, width, height);

      const midY = waveBandHeight * 0.52;
      const steps = 28;
      const wavePoints: { x: number; y: number }[] = [];

      // 1. Back translucent crest wave
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * width;
        const nx = (i / steps) * Math.PI * 2;
        const py =
          midY -
          6 +
          Math.sin(nx * 1.4 - phase * 0.85) * (amp * 0.78) +
          Math.cos(nx * 2.3 + phase * 0.5) * (amp * 0.35);
        ctx.lineTo(px, py);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = isDark ? palette.backWaveDark : palette.backWaveLight;
      ctx.fill();

      // 2. Front liquid body wave (synced with content clipPath)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i <= steps; i++) {
        const px = (i / steps) * width;
        const nx = (i / steps) * Math.PI * 2;
        const py =
          midY +
          Math.sin(nx * 1.5 + phase) * amp +
          Math.cos(nx * 2.8 - phase * 0.65) * (amp * 0.38);
        wavePoints.push({ x: (i / steps) * 100, y: py });
        ctx.lineTo(px, py);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      const rgb = isDark ? palette.darkRgb : palette.lightRgb;
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, `rgba(${rgb}, 0.84)`);
      grad.addColorStop(0.16, `rgba(${rgb}, 0.97)`);
      grad.addColorStop(0.35, `rgba(${rgb}, 1)`);
      grad.addColorStop(1, `rgba(${rgb}, 1)`);
      ctx.fillStyle = grad;
      ctx.fill();

      // Soft luminous liquid meniscus highlight along the wave crest
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const pt = wavePoints[i];
        const px = (pt.x / 100) * width;
        if (i === 0) ctx.moveTo(px, pt.y);
        else ctx.lineTo(px, pt.y);
      }
      ctx.strokeStyle = isDark ? palette.crestDark : palette.crestLight;
      ctx.lineWidth = 2;
      ctx.stroke();

      // 3. Rising micro-bubbles & droplets inside the liquid
      const bRgb = isDark ? palette.bubbleDark : palette.bubbleLight;
      for (const b of bubbles) {
        b.y -= (b.speed * (1 + smoothVelocity * 0.04)) / Math.max(height, 1);
        if (b.y < 0.06) {
          b.y = 0.98;
        }
        const bx = b.x * width + Math.sin(phase * 0.7 + b.wobble) * 10;
        const by = b.y * height;
        if (by > midY + amp + 6) {
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${bRgb}, ${isDark ? b.alpha : b.alpha * 1.2})`;
          ctx.fill();
        }
      }

      const polyPts = wavePoints
        .map((p) => `${p.x.toFixed(2)}% ${p.y.toFixed(1)}px`)
        .join(", ");
      clipEl.style.clipPath = `polygon(${polyPts}, 100% 100%, 0% 100%)`;
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [resolvedTheme, theme, sectionRef]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("relative -mt-24 overflow-visible", className)}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      />
      <div
        ref={contentClipRef}
        className={cn("relative z-10 pt-28 pb-16", contentClassName)}
      >
        {children}
      </div>
    </section>
  );
}
