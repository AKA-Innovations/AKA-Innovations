"use client";

import { useEffect, useLayoutEffect, useRef, type DependencyList } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function ensureGsap() {
  if (typeof window === "undefined") return gsap;
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return gsap;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Runs a GSAP animation setup inside a scoped gsap.context() with automatic cleanup.
 * Automatically respects prefers-reduced-motion by passing `reduced` to the callback.
 */
export function useGsapContext(
  setup: (ctx: {
    gsap: typeof gsap;
    ScrollTrigger: typeof ScrollTrigger;
    reduced: boolean;
  }) => void,
  scopeRef: React.RefObject<HTMLElement | null>,
  deps: DependencyList = []
) {
  const setupRef = useRef(setup);

  useIsomorphicLayoutEffect(() => {
    setupRef.current = setup;
  });

  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    ensureGsap();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      setupRef.current({ gsap, ScrollTrigger, reduced });
    }, scope);

    return () => {
      ctx.revert();
    };
  }, deps);
}

export interface PourRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

/**
 * Uniform "Pour" scroll reveal:
 * Smoothly cascades section headers (.pour-head), cards/items (.pour-item),
 * and visual media frames (.pour-media) as a section enters the viewport.
 */
export function pourSectionReveal(
  scope: HTMLElement,
  options: PourRevealOptions = {}
) {
  const {
    y = 28,
    duration = 0.72,
    stagger = 0.08,
    start = "top 86%",
  } = options;

  const heads = gsap.utils.toArray<HTMLElement>(".pour-head", scope);
  const items = gsap.utils.toArray<HTMLElement>(".pour-item", scope);
  const media = gsap.utils.toArray<HTMLElement>(".pour-media", scope);

  if (prefersReducedMotion()) {
    gsap.set([...heads, ...items, ...media], {
      opacity: 1,
      y: 0,
      scale: 1,
      clearProps: "transform,clipPath,opacity",
    });
    return;
  }

  if (heads.length > 0) {
    gsap.set(heads, {
      opacity: 0,
      y: y * 0.85,
      clipPath: "inset(0% 0% 14% 0%)",
    });
    ScrollTrigger.batch(heads, {
      start,
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration,
          stagger: 0.06,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,clipPath",
        });
      },
    });
  }

  if (items.length > 0) {
    gsap.set(items, {
      opacity: 0,
      y,
      scale: 0.97,
      rotateX: 8,
      transformPerspective: 1100,
      transformOrigin: "center top",
      clipPath: "inset(0% 0% 10% 0%)",
    });
    ScrollTrigger.batch(items, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration,
          stagger,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,clipPath",
        });
      },
    });
  }

  if (media.length > 0) {
    gsap.set(media, {
      opacity: 0,
      y: y * 0.75,
      scale: 1.03,
      clipPath: "inset(8% 0% 8% 0% round 1rem)",
    });
    ScrollTrigger.batch(media, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 1rem)",
          duration: duration + 0.12,
          stagger: 0.08,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,clipPath",
        });
      },
    });
  }
}

export interface BatchRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  start?: string;
}

/**
 * Subtle ScrollTrigger.batch pour reveal for grids and card lists.
 * Shares the exact uniform pour easing, clip-path, and settle rhythm.
 */
export function batchScrollReveal(
  targets: string | Element[] | NodeListOf<Element>,
  options: BatchRevealOptions = {}
) {
  const {
    y = 26,
    duration = 0.72,
    stagger = 0.08,
    start = "top 88%",
  } = options;

  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0, scale: 1, clearProps: "transform,clipPath,opacity" });
    return;
  }

  gsap.set(targets, {
    opacity: 0,
    y,
    scale: 0.985,
    clipPath: "inset(0% 0% 10% 0%)",
  });

  ScrollTrigger.batch(targets, {
    start,
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration,
        stagger,
        ease: "power3.out",
        overwrite: "auto",
        clearProps: "transform,clipPath",
      });
    },
  });
}

/**
 * Parses a display metric such as "99.99%", "250k+", "< 2s", "96.6%", "30s"
 * and animates its numeric portion smoothly when triggered.
 */
export function animateMetricValue(
  el: HTMLElement,
  rawValue: string,
  triggerEl?: HTMLElement | null
) {
  const match = rawValue.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match || prefersReducedMotion()) {
    el.textContent = rawValue;
    return;
  }

  const [, prefix, numStr, suffix] = match;
  const target = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const counter = { val: 0 };

  gsap.to(counter, {
    val: target,
    duration: 1.15,
    ease: "power2.out",
    scrollTrigger: {
      trigger: triggerEl || el,
      start: "top 88%",
      once: true,
    },
    onUpdate: () => {
      const formatted =
        decimals > 0
          ? counter.val.toFixed(decimals)
          : Math.round(counter.val).toString();
      el.textContent = `${prefix}${formatted}${suffix}`;
    },
    onComplete: () => {
      el.textContent = rawValue;
    },
  });
}

export { gsap, ScrollTrigger };
