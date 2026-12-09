'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PourSection } from '@/components/ui/PourSection';

interface FaqItem {
  question: string;
  answer: string;
}

export interface CmsFaqRecord {
  id?: string;
  question: string;
  answer: string;
  category?: { slug?: string | null } | null;
}

export interface ServicesFaqContent {
  faqBadge?: string;
  faqTitle?: string;
  faqSubtitle?: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "Who owns the code and intellectual property (IP)?",
    answer: "You own 100% of all intellectual property, source code, architecture diagrams, and database schemas from day one. Everything is committed directly to your private Git repositories. There is zero vendor lock-in, proprietary licensing, or hidden strings attached.",
  },
  {
    question: "How do you scope projects and price engagements?",
    answer: "We offer two transparent models: Fixed-Scope Milestones (for defined zero-to-one builds, architecture audits, and modernization initiatives where deliverables and timeline are locked) and Dedicated Sprint Retainers (for team augmentation, continuous feature evolution, and high-velocity iterations). We never bill ambiguous hours without pre-approved milestone deliverables.",
  },
  {
    question: "Can you work alongside our existing engineering team?",
    answer: "Yes. Our 'Extend Your Team' model is specifically built for this. Our senior engineers participate in your daily standups, pull requests, sprint planning, and ticketing tools (Linear/Jira/GitHub), operating seamlessly as an extension of your in-house squad.",
  },
  {
    question: "How quickly can we kick off an engagement?",
    answer: "Discovery typically begins within 3 to 5 business days following mutual agreement. The first phase focuses on domain alignment, architecture blueprinting, and defining the sprint roadmap so development launches with full momentum.",
  },
  {
    question: "What happens after our product or system is launched?",
    answer: "We support multiple post-launch pathways: continuing with an iterative feature evolution retainer, providing ongoing L3 engineering and infrastructure monitoring, or conducting a complete knowledge transfer to your permanent internal engineering team.",
  },
  {
    question: "How do you ensure system performance and reliability?",
    answer: "We bake automated unit, integration, and load testing directly into continuous integration pipelines. Before any deployment, we benchmark database queries under simulated peak concurrency, verify fallback routines, and configure real-time APM telemetry with proactive alerts.",
  },
];

export default function ServicesFaq({
  faqs: cmsFaqs,
  content,
}: {
  faqs?: CmsFaqRecord[];
  content?: ServicesFaqContent;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredCms = (cmsFaqs ?? []).filter(
    (f) => !f.category?.slug || f.category.slug.includes("service") || f.category.slug === "general",
  );
  const faqs = filteredCms.length > 0 ? filteredCms : DEFAULT_FAQS;

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <PourSection id="faq" className="py-24 bg-slate-50 dark:bg-[#091120] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        
        {/* Header */}
        <div className="pour-head text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            {content?.faqBadge || "Commercial Clarity"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            {content?.faqTitle || "Frequently Asked Questions"}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {content?.faqSubtitle ||
              "Straight answers about intellectual property, engagement pacing, pricing models, and how we collaborate with your team."}
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="pour-item rounded-2xl bg-white dark:bg-[#0c1628] border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-base sm:text-lg hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      0{idx + 1}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-cyan-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Additional help footer */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Have a custom requirement or procurement question?{' '}
            <Link
              href="/contact?subject=General+Procurement+Inquiry"
              className="text-cyan-600 dark:text-cyan-400 font-bold hover:underline inline-flex items-center gap-1"
            >
              Ask our team directly <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </p>
        </div>

      </div>
    </PourSection>
  );
}
