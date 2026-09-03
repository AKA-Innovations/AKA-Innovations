"use server";

import { revalidatePath } from "next/cache";
import { rm } from "node:fs/promises";
import path from "node:path";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { fail, ok, type ActionResult } from "@/lib/actions/types";

export async function deleteMedia(id: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const media = await db.media.delete({ where: { id } });
    // Best-effort local file cleanup (no-op for remote providers).
    if (media.url.startsWith("/uploads/")) {
      await rm(
        path.join(process.cwd(), "public", media.url.replace(/^\//, "")),
      ).catch(() => {});
    }
    revalidatePath("/admin/media");
    return ok();
  } catch {
    return fail("Could not delete this file.");
  }
}

export async function updateMediaAlt(
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const alt = String(formData.get("alt") ?? "").trim().slice(0, 300);
  try {
    await db.media.update({ where: { id }, data: { alt: alt || null } });
    revalidatePath("/admin/media");
    return ok();
  } catch {
    return fail("Could not update.");
  }
}
