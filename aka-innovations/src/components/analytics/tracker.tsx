"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { track, getAndSetPrevPath } from "@/lib/track";

const DEBOUNCE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes deduplication window

/**
 * Client analytics collector for AKA Innovations:
 * - Excludes all /admin and /api routes completely.
 * - Deduplicates page refreshes and reloads so refreshing doesn't inflate counters.
 * - Tracks unique page views, content views, CTAs, and external links for public visitors only.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // 1. Never track admin or API routes
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    // 2. Prevent page refresh / reload from incrementing the counter
    const pvStorageKey = `aka:pv:${pathname}`;
    let isDuplicateRefresh = false;

    try {
      const lastRecordedTime = Number(sessionStorage.getItem(pvStorageKey) || 0);
      const now = Date.now();
      if (now - lastRecordedTime < DEBOUNCE_WINDOW_MS) {
        isDuplicateRefresh = true;
      } else {
        sessionStorage.setItem(pvStorageKey, String(now));
      }
    } catch {
      // Storage unavailable fallback
    }

    if (!isDuplicateRefresh) {
      const prevPath = getAndSetPrevPath(pathname);
      track({
        type: "page_view",
        path: pathname,
        metadata: {
          prevPath: prevPath && prevPath !== pathname ? prevPath : undefined,
        },
      });

      const detail = matchDetail(pathname);
      if (detail) {
        track({ type: detail.type, path: pathname, metadata: { slug: detail.slug, prevPath } });
      }
    }
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      // Never track clicks while inside admin portal
      if (typeof window !== "undefined" && window.location.pathname.startsWith("/admin")) {
        return;
      }

      const el = (e.target as HTMLElement | null)?.closest("a, button, [data-track]");
      if (!el) return;

      const trackAttr = el.getAttribute("data-track");
      if (trackAttr === "cta") {
        track({
          type: "cta_click",
          path: window.location.pathname,
          metadata: {
            label:
              el.getAttribute("data-track-label") ||
              el.textContent?.trim().slice(0, 60),
          },
        });
        return;
      }

      if (el.tagName === "A") {
        const href = el.getAttribute("href") ?? "";
        if (/^https?:\/\//i.test(href) && !href.includes(window.location.host)) {
          track({
            type: "external_link",
            path: window.location.pathname,
            metadata: { href: href.slice(0, 300) },
          });
        }
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

function matchDetail(
  path: string,
): { type: "service_view" | "project_view" | "blog_view"; slug: string } | null {
  const m = /^\/(services|products|blog)\/([^/]+)$/.exec(path) ?? null;
  if (!m) return null;
  const map = {
    services: "service_view",
    products: "project_view",
    blog: "blog_view",
  } as const;
  return { type: map[m[1] as keyof typeof map], slug: m[2] };
}
