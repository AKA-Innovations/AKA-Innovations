"use client";

import React, { useRef } from "react";
import { animateMetricValue, useGsapContext } from "@/lib/gsap";

interface ScrollMetricProps {
  value: string;
  className?: string;
}

/**
 * Renders a metric value for SSR/SEO and smoothly animates its numeric portion
 * via GSAP ScrollTrigger when entering the viewport.
 */
export function ScrollMetric({ value, className }: ScrollMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGsapContext(
    () => {
      if (ref.current) {
        animateMetricValue(ref.current, value, ref.current);
      }
    },
    ref,
    [value]
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
