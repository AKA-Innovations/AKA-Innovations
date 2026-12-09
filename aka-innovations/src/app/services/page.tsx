import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LiquidPourSection } from "@/components/ui/LiquidPourSection";
import { getPublishedFaqs, getPublishedServices, getSetting } from "@/lib/cms";

// Redesigned Commercial & Business-Problem Services Components
import ServicesHero from "@/components/services/ServicesHero";
import WhatWeBuild from "@/components/services/WhatWeBuild";
import ProblemsWeSolve from "@/components/services/ProblemsWeSolve";
import ServicesStoryline from "@/components/services/ServicesStoryline";
import BuiltForOperations from "@/components/services/BuiltForOperations";
import DeliveryMethodology from "@/components/services/DeliveryMethodology";
import EngagementModels from "@/components/services/EngagementModels";
import ServicesTrust from "@/components/services/ServicesTrust";
import ServicesFaq from "@/components/services/ServicesFaq";
import ServicesCTA from "@/components/services/ServicesCTA";

export const revalidate = 60; // Revalidate dynamic CMS data every 60s

export const metadata: Metadata = {
  title: "Engineering Services",
  description: "Custom software engineering, AI workflows, enterprise SaaS, and mobile applications built for real-world operations by AKA Innovations.",
  alternates: { canonical: '/services' },
};

export default async function ServicesPage() {
  const [services, faqs, servicesPage] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqs(),
    getSetting("servicesPage"),
  ]);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Software Engineering Services | AKA Innovations",
      "description": "We build the systems your business runs on. From AI-powered workflows and enterprise ERP platforms to mobile applications and scalable cloud infrastructure.",
      "url": "https://www.akainnovations.com/services",
      "provider": {
        "@type": "Organization",
        "name": "AKA Innovations",
        "url": "https://www.akainnovations.com"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.akainnovations.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://www.akainnovations.com/services"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who owns the code and intellectual property (IP)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You own 100% of all intellectual property, source code, architecture diagrams, and database schemas from day one with zero vendor lock-in."
          }
        },
        {
          "@type": "Question",
          "name": "How do you scope projects and price engagements?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer Fixed-Scope Milestones for defined zero-to-one builds and modernization initiatives, as well as Dedicated Sprint Retainers for team augmentation."
          }
        },
        {
          "@type": "Question",
          "name": "Can you work alongside our existing engineering team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our Extend Your Team model plugs directly into your Git repositories, daily standups, and ticketing tools to deliver complex initiatives alongside your engineers."
          }
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen w-full flex flex-col overflow-x-clip bg-white dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist selection:bg-cyan-400/20 selection:text-cyan-600 transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      
      {/* 1. Hero: Sticky behind the rising cyan liquid pour */}
      <div className="sticky top-0 z-0">
        <ServicesHero content={servicesPage} />
      </div>

      {/* 2. What We Build: Rises with themed cyan liquid pour over the hero */}
      <div className="relative z-10">
        <LiquidPourSection theme="services" contentClassName="pt-24 pb-0">
          <WhatWeBuild content={servicesPage} />
        </LiquidPourSection>

        <div className="bg-white dark:bg-[#070d18]">
          {/* Elaborated sections shown on md+ desktop; condensed on mobile for fast navigation */}
          <div className="hidden md:block">
            {/* 3. Problems We Solve: Hard Bottlenecks We Resolve */}
            <ProblemsWeSolve />

            {/* 4. Core Engineering Capabilities: 5 Disciplines answering 4 Core Questions */}
            <ServicesStoryline services={services} content={servicesPage} />

            {/* 5. Selected Work: Built for Real Operations (School ERP, Attendance, Parent App, Exams) */}
            <BuiltForOperations />
          </div>

          {/* 6. How We Work: desktop md+ */}
          <div className="hidden md:block">
            <DeliveryMethodology />
          </div>

          <div className="hidden md:block">
            {/* 7. Engagement Models: 4 Ways to Work With AKA */}
            <EngagementModels />

            {/* 8. Engineering Standards & Technology Stack (Credible Rigor & Organized Tech) */}
            <ServicesTrust />

            {/* 9. Frequently Asked Questions */}
            <ServicesFaq faqs={faqs} content={servicesPage} />
          </div>

          {/* 10. Conversational CTA: Direct Access to Engineers */}
          <ServicesCTA content={servicesPage} />

          <Footer />
        </div>
      </div>
    </main>
  );
}