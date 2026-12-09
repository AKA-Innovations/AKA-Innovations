import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PourSection } from "@/components/ui/PourSection";
import { getSetting } from "@/lib/cms";
import { FarmHero } from "@/components/farm-mitra/FarmHero";
import { FarmScreensGallery } from "@/components/farm-mitra/FarmScreensShowcase";
import { FarmInteractivePlayground } from "@/components/farm-mitra/FarmInteractivePlayground";
import { FarmComparisonAndCTA } from "@/components/farm-mitra/FarmComparisonAndCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Farm Mitra | Smart Digital Bahi Khata for Farmers & Agri-Services | AKA Innovations",
  description:
    "Offline-first agricultural ledger app for irrigation suppliers, tractor contractors, input dealers, and farmers. Bigha × rate billing, Hinglish voice entry, FIFO auto-settlement, and WhatsApp reminders.",
  keywords: [
    "Farm Mitra",
    "Digital Bahi Khata for Farmers",
    "Agriculture Khatabook alternative",
    "Bigha rate calculator",
    "Irrigation tractor khata app",
    "Offline farmer ledger app",
    "AKA Innovations",
  ],
  alternates: { canonical: "/farm-mitra" },
  openGraph: {
    title: "Farm Mitra | Agri-Native Digital Bahi Khata | AKA Innovations",
    description:
      "Bigha × rate auto-billing, Hinglish voice entry, FIFO settlement, village reports & offline sync — built for rural agricultural operators and farmers.",
    url: "https://www.akainnovations.com/farm-mitra",
    type: "website",
  },
};

export default async function FarmMitraPage() {
  const pageContent = await getSetting("farmMitraPage");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Farm Mitra by AKA Innovations",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web PWA, Android, iOS",
    description:
      "Agricultural digital ledger built for irrigation, tractor, spray, seeds, and farm labor billing with Bigha calculations, Hinglish voice input, FIFO payment allocation, and offline-first sync.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    provider: {
      "@type": "Organization",
      name: "AKA Innovations",
      url: "https://www.akainnovations.com",
    },
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist selection:bg-emerald-500/20 selection:text-emerald-700 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* 1. Split Hero + Interactive Live Phone Preview */}
      <FarmHero content={pageContent} />

      {/* 2. Interactive 4-Screen App Gallery (Dashboard, Voice+Bigha, FIFO Khata, Village Reports) */}
      <PourSection className="py-20 bg-slate-50 dark:bg-[#081916] border-b border-slate-200 dark:border-emerald-950/60 transition-colors duration-300">
        <FarmScreensGallery
          badge={pageContent.screensBadge}
          title={pageContent.screensTitle}
          subtitle={pageContent.screensSubtitle}
        />
      </PourSection>

      {/* 3. Live Voice, Bigha Calculator & FIFO Settlement Playground */}
      <FarmInteractivePlayground />

      {/* 4 & 5. Capabilities, Farm Mitra vs. Khatabook Comparison & Focused CTA */}
      <FarmComparisonAndCTA content={pageContent} />

      <Footer />
    </main>
  );
}
