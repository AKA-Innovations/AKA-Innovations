import { z } from "zod";

/**
 * Server-side environment validation.
 */
const schema = z.object({
  DATABASE_URL: z.string().min(1),
  DIRECT_URL: z.string().optional().default(""),
  AUTH_SECRET: z.string().min(1).default("aka-innovations-secret-key-32chars-secure-jwt-00000000"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),

  EMAIL_PROVIDER: z.enum(["console", "resend", "smtp"]).default("smtp"),
  EMAIL_FROM: z.string().default("admin@akainnovations.com"),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  CONTACT_EMAIL: z.string().optional().default("admin@akainnovations.com"),

  STORAGE_PROVIDER: z
    .enum(["local", "s3", "cloudinary", "supabase"])
    .default("s3"),
  AWS_ENDPOINT_URL_S3: z.string().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_REGION: z.string().optional().default("us-east-2"),
  S3_BUCKET_NAME: z.string().optional().default("akawebsite"),

  ANALYTICS_PROVIDER: z
    .enum(["internal", "ga", "plausible", "posthog"])
    .default("internal"),
  ANALYTICS_ID: z.string().optional().default(""),

  ADMIN_EMAIL: z.string().email().optional().default("admin@akainnovations.com"),
  ADMIN_PASSWORD: z.string().optional().default("Admin123!"),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error("Invalid environment variables");
}

export const env = parsed.data;
