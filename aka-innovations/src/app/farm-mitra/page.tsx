import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PourSection } from "@/components/ui/PourSection";
import { LiquidPourSection } from "@/components/ui/LiquidPourSection";
import { getSetting } from "@/lib/cms";
import { FarmHero } from "@/components/farm-mitra/FarmHero";
import { FarmScreensGallery } from "@/components/farm-mitra/FarmScreensShowcase";
import { FarmInteractivePlayground } from "@/components/farm-mitra/FarmInteractivePlayground";
import { FARM_FAQS } from "@/components/farm-mitra/farmFaqData";
import { FarmComparisonAndCTA } from "@/components/farm-mitra/FarmComparisonAndCTA";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Farm Mitra App & APK Download | Digital Bahi Khata Better Than Khatabook for Farmers",
  description:
    "Download Farm Mitra Android APK (v1.5.0) or run the Web PWA. Built for farmers, tractor contractors & irrigation suppliers with Bigha × rate auto-billing, Hinglish voice entry, FIFO ledger settlement, offline mode, and multi-device cloud sync.",
  keywords: [
    "Farm Mitra",
    "Farm Mitra APK download",
    "FarmMitra app",
    "Digital Bahi Khata for Farmers",
    "Best Khatabook alternative for farmers",
    "Agriculture khata app",
    "Irrigation sinchai tractor hisab app",
    "Multi-device farmer ledger sync",
    "Bigha rate calculator app",
    "Offline kisan bahi khata",
    "AKA Innovations",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: "/farm-mitra" },
  openGraph: {
    title: "Farm Mitra | Smart Agri Bahi Khata & APK Download | AKA Innovations",
    description:
      "Bigha × rate auto-billing, Hinglish voice entry, FIFO settlement, village analytics & multi-device offline cloud sync — better than Khatabook for farmers.",
    url: "https://www.akainnovations.com/farm-mitra",
    siteName: "AKA Innovations",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farm Mitra App & APK | Smart Digital Khata for Farmers",
    description:
      "Download Farm Mitra APK v1.5.0: offline-first farmer ledger with Bigha math, Hinglish voice input & multi-device cloud sync.",
  },
};

export default async function FarmMitraPage() {
  const pageContent = await getSetting("farmMitraPage");
  const apkFullUrl = pageContent.apkUrl?.startsWith("http")
    ? pageContent.apkUrl
    : `https://www.akainnovations.com${pageContent.apkUrl || "/downloads/FarmMitra-v1.5.0.apk"}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Farm Mitra by AKA Innovations",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android 8.0+, iOS, Web PWA",
      softwareVersion: pageContent.apkVersion || "1.5.0",
      fileSize: pageContent.apkSize || "56MB",
      downloadUrl: apkFullUrl,
      installUrl: apkFullUrl,
      description:
        "Agricultural digital ledger built for irrigation, tractor, spray, seeds, and farm labor billing with Bigha calculations, Hinglish voice input, FIFO payment allocation, and multi-device offline-first cloud sync.",
      featureList: [
        "Bigha × Rate per Bigha automatic billing calculation",
        "Hinglish & Hindi voice command ledger entry",
        "FIFO oldest-first automatic payment allocation",
        "Multi-device cloud sync across Android APK, Web PWA & tablet",
        "Village-wise pending dues & crop analytics",
        "Offline-first IndexedDB & SQLite sync queue",
      ],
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
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.akainnovations.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "https://www.akainnovations.com/products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Farm Mitra",
          item: "https://www.akainnovations.com/farm-mitra",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FARM_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-white dark:bg-[#061311] text-slate-900 dark:text-slate-100 font-geist selection:bg-emerald-500/20 selection:text-emerald-700 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* 1. Sticky Hero + APK Download behind rising teal/emerald liquid pour */}
      <div className="sticky top-0 z-0">
        <FarmHero content={pageContent} />
      </div>

      <div className="relative z-10">
        {/* 2. Interactive 4-Screen App Gallery rising with Farm Mitra liquid pour */}
        <LiquidPourSection theme="farm" contentClassName="pt-24 pb-0">
          <PourSection
            aria-labelledby="farm-screens-heading"
            className="py-20 border-b border-slate-200 dark:border-emerald-950/60 transition-colors duration-300"
          >
            <FarmScreensGallery
              badge={pageContent.screensBadge}
              title={pageContent.screensTitle}
              subtitle={pageContent.screensSubtitle}
            />
          </PourSection>
        </LiquidPourSection>

        <div className="bg-white dark:bg-[#061311]">
          {/* 3. Live Voice, Bigha Calculator & FIFO Settlement Playground (desktop md+) */}
          <div className="hidden md:block">
            <FarmInteractivePlayground />
          </div>

          {/* 4 & 5. Features, Multi-Device Sync + APK Card, Khatabook Matrix, FAQ & CTA */}
          <FarmComparisonAndCTA content={pageContent} />

          <Footer />
        </div>
      </div>
    </main>
  );
}
