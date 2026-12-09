import { NextResponse } from "next/server";

import { isAnalyticsEventType, trackEvent } from "@/lib/analytics";
import { rateLimit } from "@/lib/rate-limit";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // Generous rate limit for busy browser navigation
  if (!rateLimit(`track:${ip}`, { limit: 120, windowMs: 60_000 }).ok) {
    return new NextResponse(null, { status: 204 });
  }

  // Check if user is an authenticated admin (exclude admin traffic completely)
  const cookieHeader = request.headers.get("cookie") || "";
  const isAdminSession =
    cookieHeader.includes("authjs.session-token") ||
    cookieHeader.includes("__Secure-authjs.session-token") ||
    cookieHeader.includes("next-auth.session-token");

  if (isAdminSession) {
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

  const path = str(body.path) || "";

  // Strictly block admin portal and API routes from ever being recorded in public analytics
  if (path.startsWith("/admin") || path.startsWith("/api")) {
    return new NextResponse(null, { status: 204 });
  }

  try {
    // Server-side deduplication: prevent page refreshes / rapid reloads from inflating the counter
    if (type === "page_view") {
      const tenMinsAgo = new Date(Date.now() - 10 * 60 * 1000);
      const recentDuplicate = await db.analyticsEvent.findFirst({
        where: {
          type: "page_view",
          path,
          createdAt: { gte: tenMinsAgo },
        },
        select: { id: true },
      });

      if (recentDuplicate) {
        return new NextResponse(null, { status: 204 });
      }
    }

    await trackEvent({
      type,
      path,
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
  } catch {
    // Do not surface analytics DB errors to public visitors
  }

  return new NextResponse(null, { status: 204 });
}

function str(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}
