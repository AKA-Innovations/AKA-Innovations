import { db } from "@/lib/db";
import { getAllSettings } from "@/lib/settings";
import { PageHeader } from "@/components/admin/ui/page-header";
import {
  SettingsSectionForm,
  type SettingsField,
} from "@/components/admin/settings/section-form";
import { MetricsEditor } from "@/components/admin/settings/metrics-editor";
import { ChangePasswordForm } from "@/components/admin/settings/change-password-form";

export const dynamic = "force-dynamic";

const GENERAL: SettingsField[] = [
  { name: "agencyName", label: "Agency name" },
  { name: "tagline", label: "Tagline" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "logo", label: "Logo", type: "image" },
  { name: "favicon", label: "Favicon", type: "image" },
];
const CONTACT: SettingsField[] = [
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "whatsapp", label: "WhatsApp number" },
  { name: "whatsappMessage", label: "WhatsApp default message" },
  { name: "location", label: "Location" },
  { name: "calendly", label: "Calendly URL" },
  { name: "bookingUrl", label: "Other booking URL" },
];
const SOCIAL: SettingsField[] = [
  { name: "handle", label: "Brand handle", hint: "Consistent handle across Google & socials, e.g. @akainnovations" },
  { name: "googleSearchProfile", label: "Google Search Profile URL", hint: "Once granted at profile.google.com, paste https://profile.google.com/@akainnovations" },
  { name: "linkedin", label: "LinkedIn" },
  { name: "github", label: "GitHub" },
  { name: "instagram", label: "Instagram" },
  { name: "x", label: "X" },
  { name: "youtube", label: "YouTube" },
  { name: "other", label: "Other profile" },
];
const FOOTER: SettingsField[] = [
  { name: "description", label: "Footer description", type: "textarea" },
  { name: "copyright", label: "Copyright line" },
];
const HERO: SettingsField[] = [
  { name: "headline", label: "Headline", type: "textarea" },
  { name: "supportingText", label: "Supporting text", type: "textarea" },
  { name: "primaryCtaText", label: "Primary CTA text" },
  { name: "primaryCtaUrl", label: "Primary CTA URL" },
  { name: "secondaryCtaText", label: "Secondary CTA text" },
  { name: "secondaryCtaUrl", label: "Secondary CTA URL" },
];

export default async function SettingsPage() {
  const [settings, metrics, metricCount] = await Promise.all([
    getAllSettings(),
    db.homeMetric.findMany({ orderBy: { order: "asc" } }),
    db.homeMetric.count(),
  ]);

  return (
    <>
      <PageHeader
        title="Settings"
        description="Global site content. Changes publish immediately."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]}
      />

      <div className="max-w-3xl space-y-6">
        <SettingsSectionForm
          section="general"
          title="General"
          fields={GENERAL}
          values={settings.general as unknown as Record<string, string>}
        />
        <SettingsSectionForm
          section="hero"
          title="Homepage hero"
          fields={HERO}
          values={settings.hero as unknown as Record<string, string>}
        />
        <MetricsEditor
          metrics={metrics.map((m) => ({
            id: m.id,
            label: m.label,
            value: m.value,
            suffix: m.suffix,
            status: m.status,
          }))}
          count={metricCount}
        />
        <SettingsSectionForm
          section="contact"
          title="Contact"
          description="Consumed by the contact page, footer and CTAs."
          fields={CONTACT}
          values={settings.contact as unknown as Record<string, string>}
        />
        <SettingsSectionForm
          section="social"
          title="Social profiles"
          fields={SOCIAL}
          values={settings.social as unknown as Record<string, string>}
        />
        <SettingsSectionForm
          section="footer"
          title="Footer"
          fields={FOOTER}
          values={settings.footer as unknown as Record<string, string>}
        />
        <ChangePasswordForm />
      </div>
    </>
  );
}
