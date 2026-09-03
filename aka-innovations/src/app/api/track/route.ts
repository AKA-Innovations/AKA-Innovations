import { NextResponse } from "next/server";

import { isAnalyticsEventType, trackEvent } from "@/lib/analytics";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // Generous limit for busy browser navigation
  if (!rateLimit(`track:${ip}`, { limit: 120, windowMs: 60_000 }).ok) {
    return new NextResponse(null, { status: 204 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const type = String(body.type ?? "");
  if (!isAnalyticsEventType(type)) {
    return new NextResponse(null, { status: 204 });
  }

  await trackEvent({
    type,
    path: str(body.path),
    referrer: str(body.referrer),
    landingPage: str(body.landingPage),
    utmSource: str(body.utmSource),
    utmMedium: str(body.utmMedium),
    utmCampaign: str(body.utmCampaign),
    metadata:
      body.metadata && typeof body.metadata === "object"
        ? (body.metadata as Record<string, unknown>)
        : undefined,
  });

  return new NextResponse(null, { status: 204 });
}

function str(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}
