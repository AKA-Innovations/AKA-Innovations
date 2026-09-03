import "server-only";

import type { Metadata } from "next";

import { env } from "@/lib/env";
import { getSettingsSection } from "@/lib/settings";

const BASE = env.NEXT_PUBLIC_SITE_URL;

interface BuildMetadataInput {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string | null;
  type?: "website" | "article";
  noindex?: boolean;
}

/** Builds page metadata from the global SEO settings + per-page overrides. */
export async function buildMetadata({
  title,
  description,
  path = "/",
  ogImage,
  type = "website",
  noindex,
}: BuildMetadataInput): Promise<Metadata> {
  const seo = await getSettingsSection("seo");
  const globallyIndexable = seo.indexable !== "no";

  const resolvedTitle = title
    ? title
    : seo.siteTitle || "interyt — Premium Digital Agency";
  const resolvedDescription =
    description ||
    seo.defaultDescription ||
    "interyt is a premium digital agency building high-end websites, web apps, mobile apps and data platforms.";
  const image = ogImage || seo.defaultOgImage || undefined;
  const url = new URL(path, BASE).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: url },
    robots:
      noindex || !globallyIndexable
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: {
      type,
      url,
      title: resolvedTitle,
      description: resolvedDescription,
      siteName: seo.siteTitle || "interyt",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: resolvedTitle,
      description: resolvedDescription,
      site: seo.twitterHandle || undefined,
      images: image ? [image] : undefined,
    },
  };
}

export { BASE as SITE_URL };
