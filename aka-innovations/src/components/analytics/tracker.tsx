"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { track } from "@/lib/track";

/**
 * Client analytics collector for AKA Innovations:
 * - page_view on every route change
 * - product_view / service_view / blog_view for content pages
 * - cta_click for [data-track="cta"] elements
 * - external_link for outbound links
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;

    track({ type: "page_view", path: pathname });

    const detail = matchDetail(pathname);
    if (detail) {
      track({ type: detail.type, path: pathname, metadata: { slug: detail.slug } });
    }
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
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
