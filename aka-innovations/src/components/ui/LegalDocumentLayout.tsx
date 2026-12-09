import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, Mail, MapPin } from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalDocumentLayoutProps {
  badge: string;
  title: string;
  lastUpdated: string;
  effectiveDate: string;
  summary: string;
  sections: LegalSection[];
}

export function LegalDocumentLayout({
  badge,
  title,
  lastUpdated,
  effectiveDate,
  summary,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-50 dark:bg-[#050811] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />

      <main className="grow pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to AKA Innovations
            </Link>
          </div>

          {/* Document Header */}
          <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-3">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                <strong className="font-semibold text-slate-700 dark:text-slate-200">
                  Effective Date:
                </strong>{" "}
                {effectiveDate}
              </span>
              <span>
                <strong className="font-semibold text-slate-700 dark:text-slate-200">
                  Last Updated:
                </strong>{" "}
                {lastUpdated}
              </span>
            </div>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Document sections"
            className="mb-10 rounded-2xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Contents
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Document Body */}
          <article className="rounded-2xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 space-y-10 shadow-sm">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}

            {/* Formal Contact Footer inside Document */}
            <section
              id="contact-legal"
              className="scroll-mt-28 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-3 text-sm text-slate-700 dark:text-slate-300"
            >
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                Contact Information
              </h2>
              <p>
                For questions regarding this document or our data practices, please contact:
              </p>
              <address className="not-italic rounded-xl bg-slate-50 dark:bg-[#080e1a] border border-slate-200 dark:border-slate-800 p-5 space-y-2 text-sm">
                <p className="font-bold text-slate-900 dark:text-white">
                  AKA Innovations
                </p>
                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                  Lucknow, Uttar Pradesh, India
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <a
                    href="mailto:admin@akainnovations.com"
                    className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium"
                  >
                    admin@akainnovations.com
                  </a>
                </p>
              </address>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
