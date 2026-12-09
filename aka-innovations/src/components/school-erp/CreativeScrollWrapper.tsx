'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ensureGsap, prefersReducedMotion, ScrollTrigger } from '@/lib/gsap';

function getProgressGradient(pathname: string | null): string {
  if (!pathname) return 'from-blue-500 via-indigo-500 to-purple-500';
  if (
    pathname.startsWith('/school-erp') ||
    pathname.startsWith('/ai-school-erp') ||
    pathname.startsWith('/agentic-school-erp') ||
    pathname.startsWith('/attendance-management') ||
    pathname.startsWith('/examination-management') ||
    pathname.startsWith('/school-fee-management') ||
    pathname.startsWith('/parent-app') ||
    pathname.startsWith('/principal-dashboard') ||
    pathname.startsWith('/school-management-system-india')
  ) {
    return 'from-amber-400 via-amber-500 to-emerald-500';
  }
  if (pathname.startsWith('/producthealth')) {
    return 'from-cyan-400 via-sky-500 to-emerald-400';
  }
  if (pathname.startsWith('/farm-mitra')) {
    return 'from-teal-500 via-emerald-500 to-lime-500';
  }
  if (pathname.startsWith('/services')) {
    return 'from-cyan-400 via-indigo-500 to-emerald-400';
  }
  return 'from-blue-500 via-indigo-500 to-purple-500';
}

export default function CreativeScrollWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return;

    const gsap = ensureGsap();
    const reduced = prefersReducedMotion();

    // Refresh ScrollTrigger measurements after Next.js route navigation settles
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    if (!progressRef.current) {
      return () => window.clearTimeout(refreshId);
    }

    if (reduced) {
      gsap.set(progressRef.current, { scaleX: 0 });
      return () => window.clearTimeout(refreshId);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        }
      );
    });

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [pathname, isAdmin]);

  if (isAdmin) {
    return <>{children}</>;
  }

  const gradientClass = getProgressGradient(pathname);

  return (
    <>
      {/* Subtle, route-theme-adaptive 2px GSAP scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          ref={progressRef}
          className={`h-full w-full origin-left bg-gradient-to-r ${gradientClass} opacity-90 will-change-transform`}
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {children}
    </>
  );
}
