import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

import { env } from "@/lib/env";

export interface StoredFile {
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}

export interface StorageProvider {
  upload(file: File): Promise<StoredFile>;
}

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

/** Local disk provider — writes to /public/uploads (fallback for local dev). */
const localProvider: StorageProvider = {
  async upload(file) {
    await mkdir(UPLOAD_DIR, { recursive: true });
    const ext = path.extname(file.name) || "";
    const filename = `${randomUUID()}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOAD_DIR, filename), bytes);
    return {
      url: `/uploads/${filename}`,
      filename,
      mimeType: file.type || "application/octet-stream",
      size: bytes.byteLength,
    };
  },
};

/** S3-compatible provider for Neon Object Storage / AWS S3 */
function createS3Provider(): StorageProvider {
  const endpoint = env.AWS_ENDPOINT_URL_S3;
  const accessKeyId = env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = env.AWS_SECRET_ACCESS_KEY;
  const region = env.AWS_REGION || "us-east-2";
  const bucket = env.S3_BUCKET_NAME || "akawebsite";

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    console.warn("⚠️ S3 credentials not fully configured; falling back to local storage provider.");
    return localProvider;
  }

  const s3 = new S3Client({
    endpoint,
    region,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    forcePathStyle: true,
  });

  return {
    async upload(file: File) {
      const ext = path.extname(file.name) || "";
      const filename = `${randomUUID()}${ext}`;
      const bytes = Buffer.from(await file.arrayBuffer());
      const contentType = file.type || "application/octet-stream";

      try {
        await s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: filename,
            Body: bytes,
            ContentType: contentType,
          })
        );

        // Build public CDN / object storage URL
        const cleanEndpoint = endpoint.replace(/\/+$/, "");
        const url = `${cleanEndpoint}/${bucket}/${filename}`;

        return {
          url,
          filename,
          mimeType: contentType,
          size: bytes.byteLength,
        };
      } catch (err: any) {
        console.warn(`⚠️ S3 upload failed ("${err?.message || err}"). Falling back to local disk storage.`);
        return localProvider.upload(file);
      }
    },
  };
}

export const storage: StorageProvider =
  env.STORAGE_PROVIDER === "s3" && env.AWS_ENDPOINT_URL_S3
    ? createS3Provider()
    : localProvider;
