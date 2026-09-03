import "server-only";

import { z } from "zod";

import { db } from "@/lib/db";

// ---------------------------------------------------------------------------
// Section schemas — each maps to one SiteSetting row (key = section name).
// ---------------------------------------------------------------------------
const url = z.string().trim().max(400).optional().default("");
const text = z.string().trim().max(400).optional().default("");

export const settingsSchemas = {
  general: z.object({
    agencyName: z.string().trim().min(1).max(120).default("AKA Innovations"),
    tagline: text,
    description: z.string().trim().max(600).optional().default("Digital Engineering & Agentic AI School ERP"),
    logo: url.default("/logo.svg"),
    favicon: url.default("/icon.svg"),
  }),
  contact: z.object({
    email: z.string().trim().max(200).optional().default(""),
    phone: text,
    whatsapp: text,
    whatsappMessage: text,
    location: text,
    calendly: url,
    bookingUrl: url,
  }),
  social: z.object({
    linkedin: url,
    github: url,
    instagram: url,
    x: url,
    youtube: url,
    other: url,
  }),
  footer: z.object({
    description: z.string().trim().max(400).optional().default(""),
    copyright: text,
  }),
  hero: z.object({
    headline: z.string().trim().max(200).optional().default(""),
    supportingText: z.string().trim().max(400).optional().default(""),
    primaryCtaText: text,
    primaryCtaUrl: text,
    secondaryCtaText: text,
    secondaryCtaUrl: text,
  }),
  seo: z.object({
    siteTitle: z.string().trim().max(160).optional().default(""),
    titleTemplate: z.string().trim().max(80).optional().default("%s · AKA Innovations"),
    defaultDescription: z.string().trim().max(320).optional().default(""),
    defaultOgImage: url,
    twitterHandle: text,
    indexable: z.enum(["yes", "no"]).default("yes"),
  }),
} as const;

export type SettingsKey = keyof typeof settingsSchemas;
export type SettingsValues = {
  [K in SettingsKey]: z.infer<(typeof settingsSchemas)[K]>;
};

export function isSettingsKey(key: string): key is SettingsKey {
  return key in settingsSchemas;
}

/** One section, parsed through its schema so defaults always apply. */
export async function getSettingsSection<K extends SettingsKey>(
  key: K,
): Promise<SettingsValues[K]> {
  try {
    const row = await db.siteSetting.findUnique({ where: { key } });
    return settingsSchemas[key].parse(row?.value ?? {}) as SettingsValues[K];
  } catch {
    return settingsSchemas[key].parse({}) as SettingsValues[K];
  }
}

export async function getAllSettings(): Promise<SettingsValues> {
  const entries = await Promise.all(
    (Object.keys(settingsSchemas) as SettingsKey[]).map(
      async (k) => [k, await getSettingsSection(k)] as const,
    ),
  );
  return Object.fromEntries(entries) as SettingsValues;
}

export async function saveSettingsSection<K extends SettingsKey>(
  key: K,
  data: unknown,
) {
  const parsed = settingsSchemas[key].parse(data);
  await db.siteSetting.upsert({
    where: { key },
    update: { value: parsed },
    create: { key, value: parsed },
  });
  return parsed;
}
