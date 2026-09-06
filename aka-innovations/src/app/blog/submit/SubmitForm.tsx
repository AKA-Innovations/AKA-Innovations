"use client";

import React, { useState } from "react";
import { submitGuestPost } from "./actions";
import { ProRichEditor } from "@/components/admin/ui/pro-rich-editor";
import { Send, CheckCircle2, AlertCircle, ArrowLeft, Sparkles, User, Mail, Tag, Image as ImageIcon, FileText } from "lucide-react";
import Link from "next/link";

export function SubmitForm() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const fd = new FormData(e.currentTarget);
    const res = await submitGuestPost(null, fd);

    setLoading(false);
    if (res.ok) {
      setSuccess(true);
    } else {
      setErrorMsg(res.error || "Failed to submit article for review.");
    }
  }

  if (success) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 lg:p-14 text-center max-w-2xl mx-auto shadow-2xl space-y-6">
        <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h2 className="text-3xl font-bold font-newsreader text-slate-900 dark:text-white">
          Article Submitted for Editorial Review!
        </h2>

        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-lg mx-auto">
          Thank you for contributing to the AKA Engineering Journal! Your article has been saved as a draft and marked for review. Our editorial team will review and approve it shortly.
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/blog"
            className="px-6 py-3 rounded-xl font-bold text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-all"
          >
            Back to Journal
          </Link>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="px-6 py-3 rounded-xl font-bold text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            Submit Another Article
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl">
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Author Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-blue-500" /> Your Full Name *
          </label>
          <input
            type="text"
            name="authorName"
            required
            placeholder="e.g. Sarah Jenkins"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-blue-500" /> Your Email Address *
          </label>
          <input
            type="email"
            name="authorEmail"
            required
            placeholder="e.g. sarah@company.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Article Title */}
      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-blue-500" /> Article Title *
        </label>
        <input
          type="text"
          name="title"
          required
          placeholder="e.g. Optimizing High-Concurrency PostgreSQL Indexing in Production"
          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Category & Tags Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-blue-500" /> Category / Topic
          </label>
          <input
            type="text"
            name="categoryName"
            placeholder="e.g. Product Engineering, Agentic AI, Cloud"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-blue-500" /> Cover / Featured Image URL
          </label>
          <input
            type="url"
            name="featuredImage"
            placeholder="https://images.unsplash.com/photo-..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Tags input */}
      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Tags (Comma Separated)
        </label>
        <input
          type="text"
          name="tags"
          placeholder="Next.js, PostgreSQL, System Design"
          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Rich Editor Content */}
      <div>
        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" /> Rich Article Content & Media *
        </label>
        <ProRichEditor name="content" defaultValue="" minHeight="500px" />
      </div>

      {/* Submission CTA */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <p className="text-xs text-slate-500 font-mono">
          🔒 Submissions are saved as draft and reviewed by editors before publishing.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
        >
          {loading ? (
            <span>Submitting Article...</span>
          ) : (
            <>
              <span>Submit For Review</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
