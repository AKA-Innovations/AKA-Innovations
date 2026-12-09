import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import BlogList from "./BlogList";
import { BlogHero } from "./BlogHero";
import { BlogNewsletter } from "./BlogNewsletter";
import { getPosts } from "@/lib/sanity";
import { GooglePreferredSourceButton } from "@/components/ui/GooglePreferredSourceButton";
import { LiquidPourSection } from "@/components/ui/LiquidPourSection";

export const revalidate = 60; // Revalidate dynamic content every 60 seconds

export default async function BlogLandingPage() {
  const posts = await getPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "AKA Innovations Journal & Essays",
    "description": "Architectural essays, technical deep dives, and design guidelines on Agentic AI, School ERP systems, and cloud PaaS.",
    "url": "https://www.akainnovations.com/blog",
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
    <main className="min-h-screen bg-[#faf8f5] dark:bg-[#07111f] text-slate-900 dark:text-slate-100 font-geist transition-colors duration-300 relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* Parallax Sticky Hero Header */}
      <div className="sticky top-0 z-0">
        <BlogHero />
      </div>

      {/* Main Listing Section rising with warm amber liquid pour */}
      <div className="relative z-10">
        <LiquidPourSection theme="blog" contentClassName="pt-28 pb-20">
          <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
            <BlogList posts={posts} />
          </div>

          {/* Google Search Preferred Source Card */}
          <div className="container mx-auto px-6 max-w-4xl mt-16">
            <GooglePreferredSourceButton variant="card" />
          </div>
        </LiquidPourSection>

        <div className="bg-[#faf8f5] dark:bg-[#07111f]">
          {/* Writer Dispatch Newsletter Section */}
          <BlogNewsletter />

          <Footer />
        </div>
      </div>
    </main>
  );
}
