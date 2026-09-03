import { db } from "@/lib/db";
import { env } from "@/lib/env";

export const ANALYTICS_EVENT_TYPES = [
  "page_view",
  "cta_click",
  "external_link",
  "contact_submission",
  "service_view",
  "project_view",
  "blog_view",
] as const;
export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number];

export function isAnalyticsEventType(v: string): v is AnalyticsEventType {
  return (ANALYTICS_EVENT_TYPES as readonly string[]).includes(v);
}

export interface TrackEventInput {
  type: AnalyticsEventType | string;
  path?: string;
  referrer?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Records an analytics event.
 */
export async function trackEvent(input: TrackEventInput): Promise<void> {
  if (env.ANALYTICS_PROVIDER !== "internal") return;
  try {
    await db.analyticsEvent.create({
      data: {
        type: input.type,
        path: clip(input.path, 512),
        referrer: clip(input.referrer, 512),
        landingPage: clip(input.landingPage, 512),
        utmSource: clip(input.utmSource, 200),
        utmMedium: clip(input.utmMedium, 200),
        utmCampaign: clip(input.utmCampaign, 200),
        metadata: input.metadata as never,
      },
    });
  } catch (error) {
    console.error("[analytics] failed to record event", error);
  }
}

function clip(v: string | undefined | null, max: number): string | null {
  if (!v) return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
}
