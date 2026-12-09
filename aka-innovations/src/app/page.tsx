import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/layout/Hero";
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
  title: "AKA Innovations | Product-First Engineering Team",
  description: "We are an engineering team helping businesses design, build, and scale custom digital systems like Education Management SaaS, School ERP and Healthcare monitoring systems. No fluff, just shipping.",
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
    <div className="min-h-screen w-full flex flex-col relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AmbientBackground />
      <Header />
      <Hero settings={heroSettings} />
      <HowWeWork processSteps={processSteps} />
      <ConceptBuilds projects={projects} />
      <FeaturedSolutions />
      <Services services={services} />
      <Team teamMembers={teamMembers} />
      <Contact />
      <Footer />
    </div>
  );
}
