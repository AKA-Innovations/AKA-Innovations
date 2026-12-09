import Link from "next/link";
import { getAllSettings } from "@/lib/settings";
import { VECTOR_GRAPHIC_OPTIONS } from "@/lib/vectors";
import { PageHeader } from "@/components/admin/ui/page-header";
import {
  SettingsSectionForm,
  type SettingsField,
} from "@/components/admin/settings/section-form";

export const dynamic = "force-dynamic";

const VECTOR_SELECT = VECTOR_GRAPHIC_OPTIONS.map((v) => ({
  value: v.value,
  label: v.label,
}));

const SERVICES_PAGE_FIELDS: SettingsField[] = [
  { name: "heroBadge", label: "Hero badge" },
  { name: "heroTitle", label: "Hero headline" },
  { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" },
  { name: "primaryCtaText", label: "Primary CTA label" },
  { name: "primaryCtaUrl", label: "Primary CTA URL" },
  { name: "secondaryCtaText", label: "Secondary CTA label" },
  { name: "whatWeBuildBadge", label: "What We Build badge" },
  { name: "whatWeBuildTitle", label: "What We Build headline" },
  { name: "whatWeBuildSubtitle", label: "What We Build subtitle", type: "textarea" },
  { name: "capabilitiesBadge", label: "Capabilities section badge" },
  { name: "capabilitiesTitle", label: "Capabilities headline" },
  { name: "capabilitiesSubtitle", label: "Capabilities subtitle", type: "textarea" },
  { name: "faqBadge", label: "FAQ section badge" },
  { name: "faqTitle", label: "FAQ headline" },
  { name: "faqSubtitle", label: "FAQ subtitle", type: "textarea" },
  { name: "ctaBadge", label: "CTA badge" },
  { name: "ctaTitle", label: "CTA headline" },
  { name: "ctaSubtitle", label: "CTA subtitle", type: "textarea" },
  { name: "ctaPrimaryText", label: "CTA primary button" },
  { name: "ctaPrimaryUrl", label: "CTA primary URL" },
  { name: "ctaSecondaryText", label: "CTA secondary button" },
  { name: "ctaSecondaryUrl", label: "CTA secondary URL" },
];

const PRODUCTS_PAGE_FIELDS: SettingsField[] = [
  { name: "heroBadge", label: "Hero badge" },
  { name: "heroHeading", label: "Hero heading" },
  { name: "schoolErpTitle", label: "Card 1 title (School ERP)" },
  { name: "schoolErpTagline", label: "Card 1 tagline" },
  { name: "schoolErpDescription", label: "Card 1 description", type: "textarea" },
  {
    name: "schoolErpVector",
    label: "Card 1 interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  { name: "healthConnectTitle", label: "Card 2 title (Health Connect)" },
  { name: "healthConnectTagline", label: "Card 2 tagline" },
  { name: "healthConnectDescription", label: "Card 2 description", type: "textarea" },
  {
    name: "healthConnectVector",
    label: "Card 2 interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  { name: "modulesEyebrow", label: "Ecosystem modules eyebrow" },
  { name: "modulesHeading", label: "Ecosystem modules heading" },
];

const SCHOOL_ERP_PAGE_FIELDS: SettingsField[] = [
  { name: "heroKicker", label: "Hero kicker" },
  { name: "heroTitleLine1", label: "Hero headline line 1" },
  { name: "heroTitleHighlight", label: "Hero headline highlight" },
  { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" },
  { name: "primaryCtaText", label: "Primary CTA label" },
  { name: "primaryCtaUrl", label: "Primary CTA URL" },
  { name: "secondaryCtaText", label: "Secondary CTA label" },
  { name: "secondaryCtaUrl", label: "Secondary CTA URL" },
  { name: "problemKicker", label: "Problem section kicker" },
  { name: "problemTitle", label: "Problem section title" },
  { name: "problemSubtitle", label: "Problem section subtitle", type: "textarea" },
  { name: "workforceKicker", label: "Agent workforce kicker" },
  { name: "workforceTitle", label: "Agent workforce title" },
  { name: "workforceSubtitle", label: "Agent workforce subtitle", type: "textarea" },
  { name: "modulesKicker", label: "Modules section kicker" },
  { name: "modulesTitle", label: "Modules section title" },
  { name: "modulesSubtitle", label: "Modules section subtitle", type: "textarea" },
  {
    name: "erpAdminVector",
    label: "ERP card interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  {
    name: "mobileAppVector",
    label: "Mobile app card interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  { name: "faqKicker", label: "FAQ kicker" },
  { name: "faqTitle", label: "FAQ title" },
  { name: "faqSubtitle", label: "FAQ subtitle", type: "textarea" },
  { name: "ctaKicker", label: "CTA kicker" },
  { name: "ctaTitle", label: "CTA title" },
  { name: "ctaSubtitle", label: "CTA subtitle", type: "textarea" },
  { name: "ctaPrimaryText", label: "CTA button text" },
  { name: "ctaPrimaryUrl", label: "CTA button URL" },
];

const PRODUCT_HEALTH_PAGE_FIELDS: SettingsField[] = [
  { name: "heroBadge", label: "Hero badge" },
  { name: "heroTitleLine1", label: "Hero headline line 1" },
  { name: "heroTitleHighlight", label: "Hero headline highlight" },
  { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" },
  { name: "primaryCtaText", label: "Primary CTA label" },
  { name: "primaryCtaUrl", label: "Primary CTA URL" },
  { name: "secondaryCtaText", label: "Secondary CTA label" },
  { name: "secondaryCtaUrl", label: "Secondary CTA URL" },
  { name: "problemsKicker", label: "Problems section kicker" },
  { name: "problemsTitle", label: "Problems section title" },
  { name: "problemsSubtitle", label: "Problems section subtitle", type: "textarea" },
  { name: "featuresKicker", label: "Features section kicker" },
  { name: "featuresTitle", label: "Features section title" },
  { name: "featuresSubtitle", label: "Features section subtitle", type: "textarea" },
  {
    name: "telemetryVector",
    label: "Telemetry Bento interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  {
    name: "routingVector",
    label: "Routing Bento interactive graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  { name: "audienceKicker", label: "Audience section kicker" },
  { name: "audienceTitle", label: "Audience section title" },
  { name: "audienceSubtitle", label: "Audience section subtitle", type: "textarea" },
  { name: "ctaKicker", label: "CTA kicker" },
  { name: "ctaTitle", label: "CTA title" },
  { name: "ctaSubtitle", label: "CTA subtitle", type: "textarea" },
  { name: "ctaPrimaryText", label: "CTA button text" },
  { name: "ctaPrimaryUrl", label: "CTA button URL" },
];

const HEALTHCARE_SERVICES_PAGE_FIELDS: SettingsField[] = [
  { name: "heroBadge", label: "Hero badge" },
  { name: "heroTitle", label: "Hero headline" },
  { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" },
  {
    name: "heroVector",
    label: "Hero interactive vector graphic",
    type: "select",
    options: VECTOR_SELECT,
  },
  { name: "primaryCtaText", label: "Primary CTA label" },
  { name: "secondaryCtaText", label: "Secondary CTA label" },
  { name: "ctaTitle", label: "Bottom CTA headline" },
  { name: "ctaSubtitle", label: "Bottom CTA subtitle", type: "textarea" },
];

const FARM_MITRA_PAGE_FIELDS: SettingsField[] = [
  { name: "heroBadge", label: "Hero badge" },
  { name: "heroTitle", label: "Hero headline" },
  { name: "heroSubtitle", label: "Hero subtitle", type: "textarea" },
  { name: "primaryCtaText", label: "Primary CTA label" },
  { name: "primaryCtaUrl", label: "Primary CTA URL" },
  { name: "secondaryCtaText", label: "Secondary CTA label" },
  { name: "screensBadge", label: "Screenshots section badge" },
  { name: "screensTitle", label: "Screenshots section title" },
  { name: "screensSubtitle", label: "Screenshots section subtitle", type: "textarea" },
  { name: "featuresTitle", label: "Features section title" },
  { name: "featuresSubtitle", label: "Features section subtitle", type: "textarea" },
  { name: "comparisonBadge", label: "Comparison badge" },
  { name: "comparisonTitle", label: "Comparison headline" },
  { name: "comparisonSubtitle", label: "Comparison subtitle", type: "textarea" },
  { name: "ctaTitle", label: "Bottom CTA headline" },
  { name: "ctaSubtitle", label: "Bottom CTA subtitle", type: "textarea" },
  { name: "ctaPrimaryText", label: "CTA primary button" },
  { name: "ctaPrimaryUrl", label: "CTA primary URL" },
  { name: "apkUrl", label: "Android APK download URL" },
  { name: "apkVersion", label: "Android APK version tag" },
  { name: "apkSize", label: "Android APK size label" },
  { name: "syncTitle", label: "Multi-device sync headline" },
  { name: "syncSubtitle", label: "Multi-device sync subtitle", type: "textarea" },
];

export default async function AdminPagesEditorPage() {
  const settings = await getAllSettings();

  return (
    <>
      <PageHeader
        title="Pages & Copy"
        description="Edit headlines, copy, CTAs, and interactive vector graphics across your Services and Product landing pages."
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Pages & Copy" }]}
      />

      <div className="mb-6 rounded-xl border border-border bg-surface p-4 text-sm text-muted flex flex-wrap items-center gap-x-6 gap-y-2">
        <span>Also managed via collections:</span>
        <Link href="/admin/services" className="text-accent hover:underline font-medium">
          Core Services (/services cards)
        </Link>
        <Link href="/admin/projects" className="text-accent hover:underline font-medium">
          Products &amp; Case Studies
        </Link>
        <Link href="/admin/faqs" className="text-accent hover:underline font-medium">
          FAQs
        </Link>
        <Link href="/admin/settings" className="text-accent hover:underline font-medium">
          Homepage Hero &amp; Global Settings
        </Link>
      </div>

      <div className="max-w-3xl space-y-6">
        <SettingsSectionForm
          section="servicesPage"
          title="Services Page (/services)"
          description="Controls hero, section headers, and bottom CTA on /services. Capability cards pull from Admin → Services."
          fields={SERVICES_PAGE_FIELDS}
          values={settings.servicesPage as unknown as Record<string, string>}
        />

        <SettingsSectionForm
          section="productsPage"
          title="Products Overview Page (/products)"
          description="Edit flagship product cards, copy, and interactive vector illustrations on /products."
          fields={PRODUCTS_PAGE_FIELDS}
          values={settings.productsPage as unknown as Record<string, string>}
        />

        <SettingsSectionForm
          section="schoolErpPage"
          title="School ERP Page (/school-erp)"
          description="Edit hero, section headers, Bento interactive vectors, and CTA on /school-erp. FAQs pull from Admin → FAQs."
          fields={SCHOOL_ERP_PAGE_FIELDS}
          values={settings.schoolErpPage as unknown as Record<string, string>}
        />

        <SettingsSectionForm
          section="productHealthPage"
          title="Health-Connect Page (/producthealth)"
          description="Edit hero, section headers, Bento interactive vectors, and CTA on /producthealth."
          fields={PRODUCT_HEALTH_PAGE_FIELDS}
          values={settings.productHealthPage as unknown as Record<string, string>}
        />

        <SettingsSectionForm
          section="healthcareServicesPage"
          title="Healthcare Engineering Page (/services/healthcare-software-development)"
          description="Edit healthcare services copy and hero interactive vector graphic."
          fields={HEALTHCARE_SERVICES_PAGE_FIELDS}
          values={settings.healthcareServicesPage as unknown as Record<string, string>}
        />

        <SettingsSectionForm
          section="farmMitraPage"
          title="Farm Mitra Page (/farm-mitra)"
          description="Edit hero, app screenshot section headers, Khatabook comparison heading, and CTA on /farm-mitra."
          fields={FARM_MITRA_PAGE_FIELDS}
          values={settings.farmMitraPage as unknown as Record<string, string>}
        />
      </div>
    </>
  );
}
