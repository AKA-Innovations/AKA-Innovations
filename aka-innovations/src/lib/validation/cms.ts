import { z } from "zod";

export const CONTENT_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export const statusEnum = z.enum(CONTENT_STATUSES);

/** Accepts a real string[] or a JSON-encoded array string (from TagInput). */
const stringArray = z.preprocess((val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string" && val.trim() !== "") {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return val
        .split(/[,\n]/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}, z.array(z.string().min(1)).max(40));

const slug = z
  .string()
  .min(1, "Required")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and dashes only");

const optionalUrl = z
  .string()
  .trim()
  .url("Must be a valid URL")
  .or(z.literal(""))
  .optional()
  .transform((v) => (v ? v : null));

const optionalText = z
  .string()
  .trim()
  .max(20000)
  .optional()
  .transform((v) => (v ? v : null));

const orderField = z.coerce.number().int().min(0).max(9999).default(0);

/** JSON string (or array) of {label, value} pairs, from KeyValueEditor. */
const keyValuePairs = z.preprocess((val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string" && val.trim() !== "") {
    try {
      const p = JSON.parse(val);
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  }
  return [];
}, z.array(z.object({ label: z.string().trim().max(60), value: z.string().trim().max(60) })).max(12));

/** JSON string (or array) of ids, from a multi-select. */
const idArray = z.preprocess((val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string" && val.trim() !== "") {
    try {
      const p = JSON.parse(val);
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  }
  return [];
}, z.array(z.string().min(1)).max(50));

// ---------------------------------------------------------------------------
// Service
// ---------------------------------------------------------------------------
export const serviceSchema = z.object({
  name: z.string().min(1, "Required").max(120),
  slug,
  icon: z.string().trim().max(60).optional().transform((v) => v || null),
  shortDescription: z.string().min(1, "Required").max(400),
  detailedDescription: optionalText,
  features: stringArray,
  technologies: stringArray,
  benefits: stringArray,
  pricing: z.string().trim().max(200).optional().transform((v) => v || null),
  ctaText: z.string().trim().max(80).optional().transform((v) => v || null),
  ctaUrl: z.string().trim().max(300).optional().transform((v) => v || null),
  seoTitle: z.string().trim().max(160).optional().transform((v) => v || null),
  seoDescription: z.string().trim().max(320).optional().transform((v) => v || null),
  order: orderField,
  featured: z.coerce.boolean().default(false),
  status: statusEnum.default("DRAFT"),
});
export type ServiceInput = z.input<typeof serviceSchema>;

// ---------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------
export const projectSchema = z.object({
  name: z.string().min(1, "Required").max(160),
  slug,
  coverImage: z.string().trim().max(500).optional().transform((v) => v || null),
  shortDescription: z.string().min(1, "Required").max(400),
  detailedDescription: optionalText,
  client: z.string().trim().max(120).optional().transform((v) => v || null),
  industry: z.string().trim().max(120).optional().transform((v) => v || null),
  categoryId: z.string().trim().optional().transform((v) => v || null),
  services: stringArray,
  technologies: stringArray,
  objectives: optionalText,
  challenges: optionalText,
  solution: optionalText,
  results: optionalText,
  metrics: keyValuePairs,
  teamMemberIds: idArray,
  liveUrl: optionalUrl,
  caseStudyUrl: optionalUrl,
  seoTitle: z.string().trim().max(160).optional().transform((v) => v || null),
  seoDescription: z.string().trim().max(320).optional().transform((v) => v || null),
  order: orderField,
  featured: z.coerce.boolean().default(false),
  status: statusEnum.default("DRAFT"),
});
export type ProjectInput = z.input<typeof projectSchema>;

// ---------------------------------------------------------------------------
// Team member
// ---------------------------------------------------------------------------
export const teamSchema = z.object({
  fullName: z.string().min(1, "Required").max(120),
  slug,
  image: z.string().trim().max(500).optional().transform((v) => v || null),
  role: z.string().min(1, "Required").max(120),
  yearsExperience: z.coerce.number().int().min(0).max(80).default(0),
  shortDescription: z.string().min(1, "Required").max(400),
  bio: optionalText,
  skills: stringArray,
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  portfolioUrl: optionalUrl,
  otherUrl: optionalUrl,
  order: orderField,
  featured: z.coerce.boolean().default(false),
  status: statusEnum.default("DRAFT"),
});
export type TeamInput = z.input<typeof teamSchema>;

// ---------------------------------------------------------------------------
// Testimonial
// ---------------------------------------------------------------------------
export const testimonialSchema = z.object({
  clientName: z.string().min(1, "Required").max(120),
  company: z.string().trim().max(120).optional().transform((v) => v || null),
  position: z.string().trim().max(120).optional().transform((v) => v || null),
  image: z.string().trim().max(500).optional().transform((v) => v || null),
  quote: z.string().min(1, "Required").max(2000),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  projectId: z.string().trim().optional().transform((v) => v || null),
  order: orderField,
  featured: z.coerce.boolean().default(false),
  status: statusEnum.default("DRAFT"),
});
export type TestimonialInput = z.input<typeof testimonialSchema>;

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export const faqSchema = z.object({
  question: z.string().min(1, "Required").max(300),
  answer: z.string().min(1, "Required").max(4000),
  order: orderField,
  status: statusEnum.default("DRAFT"),
});
export type FaqInput = z.input<typeof faqSchema>;

// ---------------------------------------------------------------------------
// Contact inquiry (public form) + Lead (admin)
// ---------------------------------------------------------------------------
export const LEAD_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
] as const;
export const LEAD_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;

const optionalShort = z
  .string()
  .trim()
  .max(200)
  .optional()
  .transform((v) => v || null);

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(200),
  phone: optionalShort,
  company: optionalShort,
  service: optionalShort,
  budget: optionalShort,
  projectType: optionalShort,
  message: z.string().trim().min(10, "Tell us a little more").max(5000),
  preferredContact: optionalShort,
  // hidden context
  utmSource: optionalShort,
  utmMedium: optionalShort,
  utmCampaign: optionalShort,
  referrer: optionalShort,
  landingPage: optionalShort,
});
export type ContactFormInput = z.input<typeof contactFormSchema>;

export const leadUpdateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: optionalShort,
  company: optionalShort,
  service: optionalShort,
  budget: optionalShort,
  projectType: optionalShort,
  message: z.string().trim().max(5000).optional().transform((v) => v || null),
  estimatedValue: z.preprocess(
    (v) => (v === "" || v == null ? null : Number(v)),
    z.number().min(0).max(100_000_000).nullable(),
  ),
  nextFollowUpAt: z.preprocess((val) => {
    if (val instanceof Date) return val;
    if (typeof val === "string" && val.trim() !== "") {
      const d = new Date(val);
      return Number.isNaN(d.getTime()) ? undefined : d;
    }
    return null;
  }, z.date().nullable()),
});

// ---------------------------------------------------------------------------
// Homepage metric
// ---------------------------------------------------------------------------
export const homeMetricSchema = z.object({
  label: z.string().trim().min(1, "Required").max(80),
  value: z.string().trim().min(1, "Required").max(20),
  suffix: z.string().trim().max(8).optional().transform((v) => v || null),
  status: statusEnum.default("PUBLISHED"),
});
export type HomeMetricInput = z.input<typeof homeMetricSchema>;

// ---------------------------------------------------------------------------
// Blog post
// ---------------------------------------------------------------------------
const optionalDate = z.preprocess((val) => {
  if (val instanceof Date) return val;
  if (typeof val === "string" && val.trim() !== "") {
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? undefined : d;
  }
  return null;
}, z.date().nullable());

export const blogPostSchema = z.object({
  title: z.string().min(1, "Required").max(200),
  slug,
  excerpt: z.string().trim().max(400).optional().transform((v) => v || null),
  content: z.string().min(1, "Write some content"),
  featuredImage: z.string().trim().max(500).optional().transform((v) => v || null),
  categoryName: z.string().trim().max(80).optional().transform((v) => v || null),
  tags: stringArray,
  authorId: z.string().trim().optional().transform((v) => v || null),
  seoTitle: z.string().trim().max(160).optional().transform((v) => v || null),
  seoDescription: z.string().trim().max(320).optional().transform((v) => v || null),
  status: statusEnum.default("DRAFT"),
  publishedAt: optionalDate.optional(),
});
export type BlogPostInput = z.input<typeof blogPostSchema>;

// ---------------------------------------------------------------------------
// Process step
// ---------------------------------------------------------------------------
export const processSchema = z.object({
  title: z.string().min(1, "Required").max(160),
  description: z.string().min(1, "Required").max(2000),
  icon: z.string().trim().max(60).optional().transform((v) => v || null),
  number: z.coerce.number().int().min(1).max(99),
  order: orderField,
  status: statusEnum.default("DRAFT"),
});
export type ProcessInput = z.input<typeof processSchema>;
