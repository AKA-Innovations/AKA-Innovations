import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { getPublishedTeam } from "@/lib/cms";
import TeamClient from "./TeamClient";

export const revalidate = 60; // Revalidate dynamic team page every 60s

export const metadata: Metadata = {
  title: "Engineering Team | AKA Innovations",
  description: "Meet the product engineers, architects, and technical leads building scalable SaaS, School ERP, and healthcare monitoring platforms at AKA Innovations.",
  alternates: { canonical: '/team' },
};

export default async function TeamPage() {
  const team = await getPublishedTeam();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Engineering Team | AKA Innovations",
    "description": "Product-first engineering team for early and mid-stage businesses, specializing in SaaS, Cloud School ERP, and Healthcare monitoring systems.",
    "url": "https://www.akainnovations.com/team",
    "publisher": {
      "@type": "Organization",
      "name": "AKA Innovations",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.akainnovations.com/logo.svg"
      }
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col bg-white dark:bg-[#080d1a] text-slate-900 dark:text-slate-100 font-geist transition-colors duration-300 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AmbientBackground />
      <Header />
      
      <TeamClient team={team} />

      <Footer />
    </main>
  );
}
