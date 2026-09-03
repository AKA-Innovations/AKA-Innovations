"use client";

export interface TrackPayload {
  type: string;
  path?: string;
  referrer?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  metadata?: Record<string, unknown>;
}

/** Fire-and-forget event send. Uses sendBeacon when available. */
export function track(payload: TrackPayload): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const body = JSON.stringify({
    referrer: document.referrer || undefined,
    landingPage: sessionLanding(),
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    ...payload,
  });

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track",
        new Blob([body], { type: "application/json" }),
      );
      return;
    }
  } catch {
    /* fall through to fetch */
  }
  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

const LANDING_KEY = "aka:landing";
function sessionLanding(): string {
  try {
    const existing = sessionStorage.getItem(LANDING_KEY);
    if (existing) return existing;
    const value = window.location.pathname + window.location.search;
    sessionStorage.setItem(LANDING_KEY, value);
    return value;
  } catch {
    return window.location.pathname;
  }
}
