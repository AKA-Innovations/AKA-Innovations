import { Metadata } from "next";
import { Suspense } from "react";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk directly with AKA Innovations engineers in Lucknow, Uttar Pradesh about School ERP demos, custom software projects, or product engineering.",
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact AKA Innovations",
    "description": "Contact page for AKA Innovations, offering software products and custom digital engineering.",
    "url": "https://www.akainnovations.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "AKA Innovations",
      "email": "admin@akainnovations.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lucknow",
        "addressRegion": "Uttar Pradesh",
        "addressCountry": "IN"
      }
    }
  };

  return (
    <div className="bg-white dark:bg-[#0a0a0a]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <ContactClient />
      </Suspense>
    </div>
  );
}