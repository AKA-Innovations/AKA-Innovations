"use client";

import React from "react";
import { motion } from "framer-motion";

export function BlogNewsletter() {
  return (
    <section className="py-24 bg-white dark:bg-[#0c1424] border-t border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-300 z-10">
      <div className="container mx-auto px-6 max-w-4xl text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#faf8f5] dark:bg-[#07111f] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 lg:p-14 shadow-lg relative overflow-hidden"
        >
          <span className="font-doctor text-2xl text-amber-600 dark:text-amber-400 block mb-2 font-bold -rotate-1">
            📬 Shipped directly to your inbox...
          </span>

          <h2 className="text-3xl md:text-5xl font-bold font-newsreader text-slate-900 dark:text-white leading-tight mb-4">
            Subscribe to the Engineering Dispatch
          </h2>

          <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-lg mx-auto text-sm leading-relaxed font-normal">
            Receive actionable technical breakdowns, architectural blueprints, and engineering rules delivered every fortnight.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative z-10">
            <input
              type="email"
              placeholder="Enter your professional email address"
              className="flex-1 bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 focus:border-amber-400 dark:focus:border-amber-400 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors"
            />
            <button
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold rounded-xl transition-all shadow-md shadow-amber-400/20 active:scale-[0.97]"
            >
              Subscribe Dispatch
            </button>
          </div>
          
          <p className="text-[11px] text-slate-500 mt-4 font-mono">
            Join 5,000+ senior engineers & CTOs. Zero spam.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
