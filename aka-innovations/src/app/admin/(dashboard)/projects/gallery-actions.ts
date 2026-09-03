"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { uploadMedia } from "@/lib/media";
import { fail, ok, type ActionResult } from "@/lib/actions/types";

async function revalidate(projectId: string) {
  const p = await db.project.findUnique({
    where: { id: projectId },
    select: { slug: true },
  });
  revalidatePath("/work");
  if (p) revalidatePath(`/work/${p.slug}`);
}

export async function addProjectImage(
  projectId: string,
  fd: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const file = fd.get("file");
  if (!(file instanceof File)) return fail("No file provided.");
  try {
    const media = await uploadMedia(file);
    const count = await db.projectImage.count({ where: { projectId } });
    await db.projectImage.create({
      data: {
        projectId,
        url: media.url,
        alt: String(fd.get("alt") ?? "") || null,
        order: count,
      },
    });
    await revalidate(projectId);
    return ok();
  } catch (err) {
    return fail((err as Error).message || "Upload failed.");
  }
}

export async function removeProjectImage(imageId: string): Promise<ActionResult> {
  await requireAdmin();
  try {
    const img = await db.projectImage.delete({ where: { id: imageId } });
    await revalidate(img.projectId);
    return ok();
  } catch {
    return fail("Could not remove the image.");
  }
}

export async function moveProjectImage(
  imageId: string,
  dir: "up" | "down",
): Promise<ActionResult> {
  await requireAdmin();
  try {
    const img = await db.projectImage.findUnique({ where: { id: imageId } });
    if (!img) return fail("Image not found.");
    const siblings = await db.projectImage.findMany({
      where: { projectId: img.projectId },
      orderBy: { order: "asc" },
    });
    const idx = siblings.findIndex((s) => s.id === imageId);
    const swap = dir === "up" ? idx - 1 : idx + 1;
    if (swap < 0 || swap >= siblings.length) return ok();
    const a = siblings[idx];
    const b = siblings[swap];
    await db.projectImage.update({ where: { id: a.id }, data: { order: -1 } });
    await db.projectImage.update({ where: { id: b.id }, data: { order: a.order } });
    await db.projectImage.update({ where: { id: a.id }, data: { order: b.order } });
    await revalidate(img.projectId);
    return ok();
  } catch {
    return fail("Could not reorder images.");
  }
}

export async function setProjectCover(
  projectId: string,
  url: string,
): Promise<ActionResult> {
  await requireAdmin();
  try {
    await db.project.update({ where: { id: projectId }, data: { coverImage: url } });
    await revalidate(projectId);
    return ok();
  } catch {
    return fail("Could not set the cover image.");
  }
}
