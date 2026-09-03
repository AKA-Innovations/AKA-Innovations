import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { listMedia } from "@/lib/media";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const media = await listMedia(60);
  return NextResponse.json(
    media.map((m) => ({ id: m.id, url: m.url, filename: m.filename, alt: m.alt })),
  );
}
