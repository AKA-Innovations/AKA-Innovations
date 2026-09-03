import "server-only";

import { db } from "@/lib/db";
import { storage } from "@/lib/storage";

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg+xml",
];
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

export interface UploadedMedia {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

/** Validates, stores the file and records it in the Media library. */
export async function uploadMedia(file: File, alt?: string): Promise<UploadedMedia> {
  if (!file || file.size === 0) throw new Error("No file provided");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 8 MB");
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Unsupported file type — upload an image");
  }

  const stored = await storage.upload(file);
  const media = await db.media.create({
    data: {
      url: stored.url,
      filename: stored.filename,
      mimeType: stored.mimeType,
      size: stored.size,
      alt: alt || null,
    },
  });

  return {
    id: media.id,
    url: media.url,
    filename: media.filename,
    mimeType: media.mimeType,
    size: media.size,
  };
}

export function listMedia(take = 60) {
  return db.media.findMany({ orderBy: { createdAt: "desc" }, take });
}
