import type { Metadata } from "next";
import { LegalDocumentLayout, type LegalSection } from "@/components/ui/LegalDocumentLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing access to akainnovations.com, custom software services, and standalone products offered by AKA Innovations.",
  alternates: {
    canonical: "https://www.akainnovations.com/terms-conditions",
  },
};

const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: (
      <p>
        These Terms and Conditions govern your access to and use of{" "}
        <span className="font-medium text-slate-900 dark:text-white">akainnovations.com</span> and any publicly available materials, demos, or downloads provided by <strong>AKA Innovations</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By accessing or using this website, you agree to be bound by these terms. If you do not agree, please discontinue use of the site.
      </p>
    ),
  },
  {
    id: "services-scope",
    title: "2. Services and Product Agreements",
    body: (
      <p>
        Information on this website—including service descriptions, interactive simulations, and product overviews for School Operating System, Farm Mitra, and Health Connect—is provided for general informational purposes. Custom software engineering engagements and enterprise product deployments are governed by separate written Statements of Work (SOW), master service agreements, or product-specific licenses executed between AKA Innovations and the client.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property",
    body: (
      <p>
        All website content, software code, visual designs, trademarks, logos, and documentation published on this site are the property of AKA Innovations or its licensors and are protected under applicable copyright and intellectual property laws. You may not reproduce, redistribute, scrape, or create derivative works from site materials without prior written permission.
      </p>
    ),
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Use",
    body: (
      <>
        <p>When using our website or interactive demos, you agree not to:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Attempt to gain unauthorized access to our servers, databases, or administrative routes.</li>
          <li>Use automated scraping, harvesting, or stress-testing tools to extract data or disrupt service availability.</li>
          <li>Submit false, misleading, or unlawful information through contact or inquiry forms.</li>
        </ul>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "5. Disclaimers and Limitation of Liability",
    body: (
      <>
        <p>
          This website and its public interactive previews are provided on an &quot;as-is&quot; and &quot;as-available&quot; basis without warranties of any kind, express or implied. While we strive for accuracy, we do not warrant that website content or simulations are error-free or uninterrupted.
        </p>
        <p>
          To the fullest extent permitted by applicable law, AKA Innovations shall not be liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, this website.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "6. Governing Law",
    body: (
      <p>
        These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in Lucknow, Uttar Pradesh, India.
      </p>
    ),
  },
  {
    id: "updates",
    title: "7. Changes to These Terms",
    body: (
      <p>
        We may update these Terms and Conditions from time to time. Continued use of the website after updates are posted constitutes acceptance of the revised terms.
      </p>
    ),
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalDocumentLayout
      badge="Legal"
      title="Terms & Conditions"
      effectiveDate="January 13, 2026"
      lastUpdated="December 9, 2026"
      summary="These terms outline the rules for using the AKA Innovations website, public product previews, and downloadable materials."
      sections={termsSections}
    />
  );
}
