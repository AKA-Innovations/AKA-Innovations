"use client";

import React, { useRef } from "react";
import { pourSectionReveal, useGsapContext } from "@/lib/gsap";

interface PourSectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: "section" | "div";
}

/**
 * Wraps a page section so all `.pour-head`, `.pour-item`, and `.pour-media`
 * descendants pour smoothly into view using the site-wide uniform GSAP ScrollTrigger rhythm.
 */
export function PourSection({
  children,
  as = "section",
  className = "",
  ...rest
}: PourSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      if (ref.current) {
        pourSectionReveal(ref.current);
      }
    },
    ref,
    []
  );

  if (as === "div") {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={className}
        {...(rest as React.HTMLAttributes<HTMLDivElement>)}
      >
        {children}
      </div>
    );
  }

  return (
    <section ref={ref} className={className} {...rest}>
      {children}
    </section>
  );
}
