import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { SubmitForm } from "./SubmitForm";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Submit an Article | AKA Engineering Journal",
  description: "Share your architectural essays, system design patterns, and case studies with 5,000+ senior engineers and CTOs.",
  alternates: { canonical: '/blog/submit' },
};

export default function SubmitBlogPage() {
  return (
    <main className="min-h-screen w-full flex flex-col bg-white dark:bg-[#080d1a] text-slate-900 dark:text-slate-100 font-geist transition-colors duration-300 relative overflow-hidden">
      <AmbientBackground />
      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex-1 w-full">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> BACK TO JOURNAL
        </Link>

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> GUEST AUTHOR CONTRIBUTIONS
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4 font-newsreader">
            Submit an Engineering Article
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            Have an architectural breakdown, system design pattern, or engineering case study to share? Submit your draft below for editorial review.
          </p>
        </div>

        {/* Submission Form */}
        <SubmitForm />
      </div>

      <Footer />
    </main>
  );
}
