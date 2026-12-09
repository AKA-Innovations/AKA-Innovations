import type { Metadata } from "next";
import { LegalDocumentLayout, type LegalSection } from "@/components/ui/LegalDocumentLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AKA Innovations collects, uses, stores, and protects personal information across akainnovations.com and our software products.",
  alternates: {
    canonical: "https://www.akainnovations.com/privacy-policy",
  },
};

const privacySections: LegalSection[] = [
  {
    id: "scope",
    title: "1. Scope and Overview",
    body: (
      <>
        <p>
          This Privacy Policy explains how <strong>AKA Innovations</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) collects, uses, and protects personal information when you visit{" "}
          <span className="font-medium text-slate-900 dark:text-white">akainnovations.com</span>, submit an inquiry, or use our software products and services, including School Operating System, Farm Mitra, and Health Connect (collectively, the &quot;Services&quot;).
        </p>
        <p>
          By accessing our website or submitting information to us, you acknowledge the practices described in this policy.
        </p>
      </>
    ),
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    body: (
      <>
        <p>We collect only the information necessary to respond to your inquiries, deliver our services, and maintain website reliability:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Contact &amp; Inquiry Details:</strong> Name, email address, phone number, organization name, and project or product requirements that you voluntarily submit through our contact forms or direct email.
          </li>
          <li>
            <strong>Account &amp; Service Data:</strong> Where you hold an account for an AKA Innovations application or administrative workspace, we process authentication credentials and role-based access records required for operation.
          </li>
          <li>
            <strong>Technical &amp; Usage Data:</strong> Standard server logs and basic diagnostic telemetry (such as browser type, device category, and requested URLs) used to keep the website secure and functional.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "3. How We Use Information",
    body: (
      <>
        <p>We use the information we collect for clear, legitimate business purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>To respond to project inquiries, product demo requests, and technical support messages.</li>
          <li>To deliver, maintain, and improve our custom software engineering engagements and standalone software products.</li>
          <li>To protect against unauthorized access, abuse, or security incidents.</li>
          <li>To comply with applicable legal and regulatory obligations.</li>
        </ul>
        <p>
          We do not sell your personal information to third parties.
        </p>
      </>
    ),
  },
  {
    id: "data-sharing",
    title: "4. Data Sharing and Third-Party Processors",
    body: (
      <p>
        We may share limited information with trusted infrastructure and hosting providers (such as cloud hosting, database, and transactional email services) strictly to operate our website and deliver requested services. All such providers are bound by confidentiality and security obligations. We may also disclose information where required by law or valid legal process.
      </p>
    ),
  },
  {
    id: "security-retention",
    title: "5. Data Security and Retention",
    body: (
      <p>
        We apply industry-standard technical and organizational safeguards—including encrypted transport (HTTPS/TLS), access controls, and least-privilege credentials—to protect personal information. We retain personal data only for as long as necessary to fulfill the purpose for which it was collected, support active client relationships, or meet legal requirements.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "6. Your Rights",
    body: (
      <p>
        You may request access to, correction of, or deletion of the personal information we hold about you by emailing{" "}
        <a
          href="mailto:admin@akainnovations.com"
          className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium"
        >
          admin@akainnovations.com
        </a>
        . We will review and respond to verified requests within a reasonable timeframe.
      </p>
    ),
  },
  {
    id: "changes",
    title: "7. Updates to This Policy",
    body: (
      <p>
        We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. When we do, we will revise the &quot;Last Updated&quot; date at the top of this page.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      badge="Legal"
      title="Privacy Policy"
      effectiveDate="January 13, 2026"
      lastUpdated="December 9, 2026"
      summary="AKA Innovations is committed to handling personal and organizational information transparently, securely, and only for legitimate operational purposes."
      sections={privacySections}
    />
  );
}
