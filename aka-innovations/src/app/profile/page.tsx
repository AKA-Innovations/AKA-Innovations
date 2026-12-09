import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  getPublishedServices,
  getPublishedTeam,
  getSiteSettings,
} from "@/lib/cms";
import { BrandSearchProfile } from "@/components/profile/BrandSearchProfile";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Official Search & Brand Profile (@akainnovations)",
  description:
    "All-in-one official brand hub for AKA Innovations: flagship platforms (School ERP, Farm Mitra, Health Connect), engineering services, founders, and verified Google & social links.",
  alternates: { canonical: "/profile" },
  openGraph: {
    title: "AKA Innovations Official Profile (@akainnovations)",
    description:
      "Verified company hub connecting AKA Innovations products, engineering capabilities, leadership team, and official channels.",
    url: "https://www.akainnovations.com/profile",
    type: "profile",
  },
};

export default async function BrandProfilePage() {
  const [settings, services, team] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
    getPublishedTeam(),
  ]);

  const sameAsUrls = [
    settings.social.googleSearchProfile,
    settings.social.linkedin || "https://in.linkedin.com/in/akainnovations",
    settings.social.instagram || "https://www.instagram.com/akainnovations",
    settings.social.github,
    settings.social.x,
    settings.social.youtube,
    settings.social.other,
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: new Date().toISOString(),
    mainEntity: {
      "@type": "Organization",
      "@id": "https://www.akainnovations.com/#organization",
      name: settings.general.agencyName || "AKA Innovations",
      alternateName: settings.social.handle || "@akainnovations",
      url: "https://www.akainnovations.com",
      description: settings.general.description,
      sameAs: sameAsUrls,
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <BrandSearchProfile
        general={settings.general}
        social={settings.social}
        contact={settings.contact}
        services={services}
        team={team}
      />
      <Footer />
    </main>
  );
}
