import Link from "next/link";

import { getAllSettings } from "@/lib/settings";
import { env } from "@/lib/env";
import { PageHeader } from "@/components/admin/ui/page-header";
import {
  SettingsSectionForm,
  type SettingsField,
} from "@/components/admin/settings/section-form";

export const dynamic = "force-dynamic";

const SEO_FIELDS: SettingsField[] = [
  { name: "siteTitle", label: "Site title", hint: "Used as the homepage <title> and default." },
  {
    name: "titleTemplate",
    label: "Title template",
    hint: "%s is replaced by the page name, e.g. “%s · AKA Innovations”.",
  },
  { name: "defaultDescription", label: "Default meta description", type: "textarea" },
  { name: "defaultOgImage", label: "Default OG image", type: "image" },
  { name: "twitterHandle", label: "Twitter / X handle", hint: "e.g. @akainnovations" },
  {
    name: "indexable",
    label: "Search engine indexing",
    type: "select",
    options: [
      { value: "yes", label: "Allow indexing" },
      { value: "no", label: "Discourage indexing (noindex)" },
    ],
  },
];

export default async function SeoPage() {
  const settings = await getAllSettings();
  const base = env.NEXT_PUBLIC_SITE_URL;

  return (
    <>
      <PageHeader
        title="SEO"
        description="Global SEO defaults. Per-page SEO title & description live on each content item."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "SEO" }]}
      />

      <div className="max-w-3xl space-y-6">
        <SettingsSectionForm
          section="seo"
          title="Global SEO"
          fields={SEO_FIELDS}
          values={settings.seo as unknown as Record<string, string>}
        />

        <section className="rounded-xl border border-border bg-surface p-6 text-sm">
          <h2 className="text-lg font-semibold text-foreground">
            Generated files
          </h2>
          <ul className="mt-3 space-y-2 text-muted">
            <li>
              <Link
                href="/sitemap.xml"
                target="_blank"
                className="text-accent hover:underline"
              >
                {base}/sitemap.xml
              </Link>{" "}
              — all published services, projects, team members and posts.
            </li>
            <li>
              <Link
                href="/robots.txt"
                target="_blank"
                className="text-accent hover:underline"
              >
                {base}/robots.txt
              </Link>{" "}
              — follows the indexing setting above.
            </li>
          </ul>
          <p className="mt-3 text-muted-2">
            Per-page SEO: edit any service, project, team member or blog post and
            fill in its “SEO title” and “SEO description”.
          </p>
        </section>
      </div>
    </>
  );
}
