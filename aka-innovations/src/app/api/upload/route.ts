import { NextResponse } from "next/server";
import { uploadMedia } from "@/lib/media";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  // 1. IP Rate Limiting (Max 10 uploads per minute per IP to prevent spam/DDoS)
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const rateCheck = rateLimit(`upload:${ip}`, { limit: 10, windowMs: 60_000 });
  if (!rateCheck.ok) {
    return NextResponse.json(
      { error: `Upload rate limit exceeded. Please wait ${rateCheck.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  // 2. Origin / Referer Validation (Block cross-site forged POST requests)
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Invalid origin header" }, { status: 400 });
    }
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  try {
    const media = await uploadMedia(file, String(form.get("alt") ?? "Uploaded Photo"));
    return NextResponse.json(media, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Upload failed" },
      { status: 400 }
    );
  }
}
