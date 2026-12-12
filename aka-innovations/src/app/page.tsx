import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/layout/Hero";
import { Saas3DShowcase } from "@/components/layout/Saas3DShowcase";
import { FeaturedSolutions } from "@/components/layout/FeaturedSolutions";
import { Services } from "@/components/layout/Services";
import { Contact } from "@/components/layout/Contact";
import { Team } from "@/components/layout/Team";
import { HowWeWork } from "@/components/layout/HowWeWork";
import { ConceptBuilds } from "@/components/layout/ConceptBuilds";
import { AmbientBackground } from "@/components/layout/AmbientBackground";

import {
  getPublishedServices,
  getPublishedProjects,
  getPublishedTeam,
  getPublishedProcessSteps,
  getSetting,
} from "@/lib/cms";

export const revalidate = 60; // Revalidate static ISR cache every 60 seconds

export const metadata: Metadata = {
  title: { absolute: "AKA Innovations | Software Products & Custom Engineering" },
  description: "AKA Innovations builds and supports software for schools and growing businesses—from Agentic School ERP to custom web, mobile, and automation systems.",
  alternates: { canonical: '/' },
};

export default async function Home() {
  const [services, projects, teamMembers, processSteps, heroSettings] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedTeam(),
    getPublishedProcessSteps(),
    getSetting("hero"),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "AKA Innovations",
    "description": "Product-first engineering team for early and mid-stage businesses, specializing in SaaS, Cloud School ERP, and Healthcare monitoring systems.",
    "url": "https://www.akainnovations.com",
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
    <div className="min-h-screen w-full flex flex-col relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AmbientBackground />
      <Header />
      <div className="sticky top-0 z-0">
        <Hero settings={heroSettings} />
      </div>
      <div className="relative z-10">
        <Saas3DShowcase />
        <div className="bg-slate-50 dark:bg-[#05060b]">
          <div className="hidden md:block">
            <HowWeWork processSteps={processSteps} />
            <FeaturedSolutions />
            <Team teamMembers={teamMembers} />
            <Contact />
          </div>
          <ConceptBuilds projects={projects} />
          {/* <Services services={services} /> */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
