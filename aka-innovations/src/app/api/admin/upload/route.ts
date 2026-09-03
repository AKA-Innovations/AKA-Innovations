import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { uploadMedia } from "@/lib/media";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
    const media = await uploadMedia(file, String(form.get("alt") ?? ""));
    return NextResponse.json(media, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Upload failed" },
      { status: 400 },
    );
  }
}
