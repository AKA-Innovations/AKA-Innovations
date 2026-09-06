import "server-only";

import { db } from "@/lib/db";
import { storage } from "@/lib/storage";

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
];
export const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export interface UploadedMedia {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

/** Check image magic bytes for security against polyglot/malicious files */
function validateImageMagicBytes(buffer: Uint8Array): boolean {
  if (buffer.length < 4) return false;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;
  // PNG: 89 50 4E 47
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return true;
  // GIF: GIF8
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) return true;
  // WebP: RIFF ... WEBP
  if (buffer.length >= 12 &&
      buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46 &&
      buffer[8] === 0x57 && buffer[9] === 0x45 && buffer[10] === 0x42 && buffer[11] === 0x50) return true;
  // AVIF: ftypavif
  if (buffer.length >= 12) {
    const headerStr = String.fromCharCode(...buffer.slice(4, 12));
    if (headerStr.includes("ftyp")) return true;
  }
  return false;
}

/** Validates, stores the file and records it in the Media library. */
export async function uploadMedia(file: File, alt?: string): Promise<UploadedMedia> {
  if (!file || file.size === 0) throw new Error("No file provided");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 5 MB");

  // Validate declared MIME type
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Invalid file type. Allowed formats: JPG, PNG, WEBP, GIF, AVIF");
  }

  // Validate file extension
  const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    throw new Error("Invalid file extension.");
  }

  // Inspect first bytes (magic numbers) to prevent disguised scripts
  const headerSlice = new Uint8Array(await file.slice(0, 32).arrayBuffer());
  if (!validateImageMagicBytes(headerSlice)) {
    throw new Error("Corrupted or invalid image file structure.");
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
