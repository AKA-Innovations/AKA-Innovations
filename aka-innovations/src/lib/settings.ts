import "server-only";

import { z } from "zod";

import { db } from "@/lib/db";
import { VECTOR_GRAPHIC_KEYS } from "@/lib/vectors";

// ---------------------------------------------------------------------------
// Section schemas — each maps to one SiteSetting row (key = section name).
// ---------------------------------------------------------------------------
const url = z.string().trim().max(400).optional().default("");
const text = z.string().trim().max(400).optional().default("");
const longText = z.string().trim().max(1200).optional().default("");
const vectorEnum = z.enum(VECTOR_GRAPHIC_KEYS);

export const settingsSchemas = {
  general: z.object({
    agencyName: z.string().trim().min(1).max(120).default("AKA Innovations"),
    tagline: text.default("Software products and engineering for real-world operations."),
    description: z.string().trim().max(600).optional().default("Software products and engineering for schools and growing businesses—from school management platforms to custom web, mobile, and automation systems."),
    logo: url.default("/logo.svg"),
    favicon: url.default("/icon.svg"),
  }),
  contact: z.object({
    email: z.string().trim().max(200).optional().default("admin@akainnovations.com"),
    phone: text,
    whatsapp: text,
    whatsappMessage: text,
    location: text.default("Lucknow, Uttar Pradesh, India"),
    calendly: url,
    bookingUrl: url,
  }),
  social: z.object({
    handle: text.default("@akainnovations"),
    googleSearchProfile: url,
    linkedin: url.default("https://in.linkedin.com/in/akainnovations"),
    github: url,
    instagram: url.default("https://www.instagram.com/akainnovations"),
    x: url,
    youtube: url,
    other: url,
  }),
  footer: z.object({
    description: z.string().trim().max(400).optional().default("Software products and engineering for schools and growing businesses."),
    copyright: text,
  }),
  hero: z.object({
    headline: z.string().trim().max(200).optional().default("We build software that keeps essential operations moving."),
    supportingText: z.string().trim().max(400).optional().default("AKA Innovations designs and engineers digital products for schools and growing businesses—from school management platforms to custom web, mobile, and automation systems. Work directly with the people building your product."),
    primaryCtaText: text.default("Discuss a project"),
    primaryCtaUrl: text.default("/contact?subject=Custom+Software+Project"),
    secondaryCtaText: text.default("Explore School ERP"),
    secondaryCtaUrl: text.default("/school-erp"),
  }),
  seo: z.object({
    siteTitle: z.string().trim().max(160).optional().default(""),
    titleTemplate: z.string().trim().max(80).optional().default("%s · AKA Innovations"),
    defaultDescription: z.string().trim().max(320).optional().default(""),
    defaultOgImage: url,
    twitterHandle: text,
    indexable: z.enum(["yes", "no"]).default("yes"),
  }),
  servicesPage: z.object({
    heroBadge: text.default("Product-First Engineering Partner"),
    heroTitle: text.default("We Build the Systems Your Business Runs On."),
    heroSubtitle: longText.default(
      "From AI-powered workflows to enterprise platforms, mobile applications, and scalable cloud infrastructure, AKA designs and engineers software that is built for real-world operations—not just demos.",
    ),
    primaryCtaText: text.default("Start a Project"),
    primaryCtaUrl: url.default("/contact?subject=New+Project"),
    secondaryCtaText: text.default("Explore Capabilities"),
    whatWeBuildBadge: text.default("Production Software"),
    whatWeBuildTitle: text.default("What We Build For You"),
    whatWeBuildSubtitle: longText.default(
      "Select any system category to inspect its interactive architecture graphic, core deliverables, and engineering scope.",
    ),
    capabilitiesBadge: text.default("Technical Disciplines"),
    capabilitiesTitle: text.default("Our Core Engineering Capabilities"),
    capabilitiesSubtitle: longText.default(
      "Every capability is organized around business outcomes: what problems we solve, the concrete systems we build, representative project scopes, and the technology stacks that substantiate our work.",
    ),
    faqBadge: text.default("Commercial Clarity"),
    faqTitle: text.default("Frequently Asked Questions"),
    faqSubtitle: longText.default(
      "Straight answers about intellectual property, engagement pacing, pricing models, and how we collaborate with your team.",
    ),
    ctaBadge: text.default("Direct Engineering Access"),
    ctaTitle: text.default("Have a difficult software problem?"),
    ctaSubtitle: longText.default(
      "Tell us what you're trying to build, what isn't working, or where your existing system is struggling. We'll help you determine the right architecture, scope the work, and identify the fastest path to production.",
    ),
    ctaPrimaryText: text.default("Talk to an Engineer"),
    ctaPrimaryUrl: url.default("/contact?subject=Talk+to+an+Engineer"),
    ctaSecondaryText: text.default("Request Architecture Review"),
    ctaSecondaryUrl: url.default("/contact?subject=Architecture+Review"),
  }),
  productsPage: z.object({
    heroBadge: text.default("Our Flagship Products"),
    heroHeading: text.default("Built for Scale and Speed"),
    schoolErpTitle: text.default("School ERP"),
    schoolErpTagline: text.default("One System. Every School Day. Zero Friction."),
    schoolErpDescription: longText.default(
      "Attendance, exams, fees, homework, transport, and parent communication — handled from a single secure platform built for real school operations.",
    ),
    schoolErpVector: vectorEnum.default("cms-web"),
    healthConnectTitle: text.default("Health Connect"),
    healthConnectTagline: text.default("Proactive Product Health & Monitoring."),
    healthConnectDescription: longText.default(
      "Monitor, analyze, and optimize your healthcare products with intelligent analytics and real-time alerts. Ensure top-tier performance unconditionally.",
    ),
    healthConnectVector: vectorEnum.default("clinical-telemetry"),
    modulesEyebrow: text.default("Explore Specialized Modules"),
    modulesHeading: text.default("Purpose-Built Experiences Across Platforms"),
  }),
  schoolErpPage: z.object({
    heroKicker: text.default("The smart school operating system!"),
    heroTitleLine1: text.default("Run Your School."),
    heroTitleHighlight: text.default("Automate with AI Agents."),
    heroSubtitle: longText.default(
      "Traditional dashboards for administrative records, paired with friendly autonomous AI agents for instant classroom execution.",
    ),
    primaryCtaText: text.default("Book a Demo"),
    primaryCtaUrl: url.default("/contact?subject=School+ERP"),
    secondaryCtaText: text.default("See Live AI Demo"),
    secondaryCtaUrl: url.default("#live-demo"),
    problemKicker: text.default("😩 Why existing school ERPs feel so broken..."),
    problemTitle: text.default("Software shouldn't feel like extra homework."),
    problemSubtitle: longText.default(
      "Traditional school management tools are heavy checklists of empty forms that burden teachers instead of helping them teach.",
    ),
    workforceKicker: text.default("👋 Meet your new digital staff!"),
    workforceTitle: text.default("Autonomous Agent Workforce"),
    workforceSubtitle: longText.default(
      "Role-specific AI agents that take real execution actions across academic logs, attendance, schedules, and parent alerts.",
    ),
    modulesKicker: text.default("🎒 Built cleanly for every school role..."),
    modulesTitle: text.default("Enterprise Module Ecosystem"),
    modulesSubtitle: longText.default(
      "12 connected administrative & academic tools engineered with zero bloat.",
    ),
    erpAdminVector: vectorEnum.default("cms-web"),
    mobileAppVector: vectorEnum.default("mobile-schedule"),
    faqKicker: text.default("❓ Got questions? We have answers!"),
    faqTitle: text.default("Frequently Asked Questions"),
    faqSubtitle: longText.default(
      "Everything you need to know about architecture, data isolation, and deployment.",
    ),
    ctaKicker: text.default("🚀 Ready to transform your campus?"),
    ctaTitle: text.default("Run your school on autopilot."),
    ctaSubtitle: longText.default(
      "Book a 15-minute live walkthrough of both traditional dashboards and Agentic AI execution customized for your campus.",
    ),
    ctaPrimaryText: text.default("Schedule Live Walkthrough"),
    ctaPrimaryUrl: url.default("/contact?subject=School+ERP+Demo"),
  }),
  productHealthPage: z.object({
    heroBadge: text.default("Continuous Care Platform"),
    heroTitleLine1: text.default("Clinical Telemetry &"),
    heroTitleHighlight: text.default("Automated Tele-Triage"),
    heroSubtitle: longText.default(
      "A continuous care healthcare PaaS unifying wearable vitals, automated symptom triage, direct clinician chat, and HL7 / FHIR EHR integration.",
    ),
    primaryCtaText: text.default("Book Clinical Demo"),
    primaryCtaUrl: url.default("/contact?subject=Health+Connect+Demo"),
    secondaryCtaText: text.default("Explore Architecture"),
    secondaryCtaUrl: url.default("#triage-demo"),
    problemsKicker: text.default("🩺 The systemic flaw in current healthcare apps..."),
    problemsTitle: text.default("Isolated consultation apps don't provide continuous care."),
    problemsSubtitle: longText.default(
      "Most digital health tools treat patient health as transactional 10-minute video appointments instead of an ongoing care relationship.",
    ),
    featuresKicker: text.default("🔬 Built for hospitals, clinics, and digital health platforms..."),
    featuresTitle: text.default("Enterprise Clinical Capabilities"),
    featuresSubtitle: longText.default(
      "Every module in Health-Connect operates on unified HL7/FHIR healthcare infrastructure with zero data silos.",
    ),
    telemetryVector: vectorEnum.default("clinical-telemetry"),
    routingVector: vectorEnum.default("cloud-microservices"),
    audienceKicker: text.default("🩺 Tailored for every healthcare stakeholder..."),
    audienceTitle: text.default("Unified Care Delivery Across Stakeholders"),
    audienceSubtitle: longText.default(
      "Health-Connect connects patients, clinicians, clinic administrators, and enterprise health networks into a single clinical loop.",
    ),
    ctaKicker: text.default("🩺 Upgrade your clinical telemetry & care delivery!"),
    ctaTitle: text.default("Ready to Modernize Your Healthcare Platform?"),
    ctaSubtitle: longText.default(
      "Deploy Health-Connect PaaS with continuous vitals telemetry, automated tele-triage, and native HL7 / FHIR EMR integration.",
    ),
    ctaPrimaryText: text.default("Schedule Clinical Demo"),
    ctaPrimaryUrl: url.default("/contact?subject=Health+Connect+Demo"),
  }),
  healthcareServicesPage: z.object({
    heroBadge: text.default("Healthcare & Medical Tech Engineering"),
    heroTitle: text.default("Custom Medical Apps & Healthcare Software"),
    heroSubtitle: longText.default(
      "We engineer HIPAA-compliant digital health applications, AI-assisted diagnostic tools, telemedicine platforms, and seamless EMR/EHR integrations that scale securely.",
    ),
    heroVector: vectorEnum.default("clinical-telemetry"),
    primaryCtaText: text.default("Consult Healthcare Engineers"),
    secondaryCtaText: text.default("Explore All Engineering Services"),
    ctaTitle: text.default("Ready to build HIPAA-ready clinical software?"),
    ctaSubtitle: longText.default(
      "Partner with engineers who understand HL7/FHIR interoperability, secure vitals streaming, and clinical UX.",
    ),
  }),
  farmMitraPage: z.object({
    heroBadge: text.default("Agri-Services & Farmer Ledger · Offline + Sync"),
    heroTitle: text.default("The Smart Bahi Khata Built for Farming Operations."),
    heroSubtitle: longText.default(
      "Built for irrigation suppliers, tractor contractors, spray teams, seed dealers, and farmers—track Bigha rates, speak Hinglish voice entries, and auto-settle pending bills with FIFO logic.",
    ),
    primaryCtaText: text.default("Book Farm Mitra Demo"),
    primaryCtaUrl: url.default("/contact?subject=Farm+Mitra"),
    secondaryCtaText: text.default("Try Live Simulator"),
    screensBadge: text.default("Real Mobile & PWA Views"),
    screensTitle: text.default("Designed for Sunny Fields & Zero-Typing Speed"),
    screensSubtitle: longText.default(
      "High-contrast surfaces, one-tap Hinglish controls, and offline IndexedDB/SQLite reliability across Web and Android/iOS.",
    ),
    featuresTitle: text.default("Everything Khatabook Misses for Agriculture"),
    featuresSubtitle: longText.default(
      "Farm Mitra understands crops, bighas, villages, seasonal billing cycles, and regional voice commands out of the box.",
    ),
    comparisonBadge: text.default("Agri-Native vs. General Ledger Comparison"),
    comparisonTitle: text.default("Built for Agri-Services & Rural Operations"),
    comparisonSubtitle: longText.default(
      "Stop doing Bigha × Rate math on a separate calculator or losing track of which wheat or paddy job was settled first.",
    ),
    ctaTitle: text.default("Ready to Launch or Customize Farm Mitra?"),
    ctaSubtitle: longText.default(
      "Deploy Farm Mitra for your agri-service network, rural co-op, or farmer community with web PWA, mobile apps, and cloud backup.",
    ),
    ctaPrimaryText: text.default("Request Farm Mitra Demo"),
    ctaPrimaryUrl: url.default("/contact?subject=Farm+Mitra+Demo"),
    apkUrl: url.default("/downloads/FarmMitra-v1.5.0.apk"),
    apkVersion: text.default("v1.5.0"),
    apkSize: text.default("56 MB"),
    syncTitle: text.default("Log In Anywhere. Multi-Device Cloud Sync Built In."),
    syncSubtitle: longText.default(
      "Record Bigha work offline on a field Android phone—automatically reconcile & sync live across your owner phone, tablet, and Web PWA using your 4-digit PIN.",
    ),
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
