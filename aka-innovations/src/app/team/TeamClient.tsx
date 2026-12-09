"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Linkedin, 
  Github, 
  Globe, 
  Award, 
  ArrowRight, 
  Users, 
  Sparkles
} from "lucide-react";

interface TeamMemberData {
  id: string;
  fullName: string;
  slug: string;
  role: string;
  image?: string | null;
  shortDescription: string;
  bio?: string | null;
  yearsExperience?: number;
  skills: string[];
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  portfolioUrl?: string | null;
}

interface TeamClientProps {
  team: TeamMemberData[];
}

function AvatarImage({ src, name }: { src?: string | null; name: string }) {
  const [error, setError] = useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  if (!src || error) {
    return (
      <div className="w-full h-full flex items-center justify-center font-extrabold text-xl font-mono bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={name}
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-500"
      onError={() => setError(true)}
    />
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function TeamClient({ team }: TeamClientProps) {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-16 sm:py-24">
      
      {/* Clean Hero Header */}
      <section className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-mono font-medium tracking-wide mb-6"
        >
          <Users className="w-3.5 h-3.5 text-blue-500" />
          <span>Product Engineering Leadership</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6 font-newsreader"
        >
          Meet the Builders
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto font-normal"
        >
          Direct collaboration with the software engineers and architects building your product. Zero account managers, zero handoffs.
        </motion.p>
      </section>

      {/* Spacious Team Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {team.map((member) => (
          <motion.article
            key={member.id}
            variants={cardVariants}
            className="group relative flex flex-col bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800/80 rounded-2xl p-7 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Header / Avatar */}
            <div className="flex items-start justify-between mb-6">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
                <AvatarImage src={member.image} name={member.fullName} />
              </div>

              {member.yearsExperience && member.yearsExperience > 0 ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  <Award className="w-3 h-3 text-amber-500" />
                  {member.yearsExperience}+ YRS EXP
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-[11px] font-mono text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-900/40">
                  <Sparkles className="w-3 h-3" />
                  FOUNDER
                </span>
              )}
            </div>

            {/* Member Info */}
            <div className="mb-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {member.fullName}
              </h2>
              <p className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 mt-0.5 uppercase tracking-wide">
                {member.role}
              </p>
            </div>

            {/* Bio / Description */}
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-grow font-normal">
              {member.bio || member.shortDescription}
            </p>

            {/* Skill Tags */}
            {member.skills && member.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {member.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/50 text-[11px] font-mono text-slate-600 dark:text-slate-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {/* Links Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
              <Link
                href={`/team/${member.slug}`}
                className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                View profile →
              </Link>

              <div className="flex items-center gap-2">
                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {member.githubUrl && (
                  <a
                    href={member.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                    title="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {member.portfolioUrl && (
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors"
                    title="Portfolio"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Minimal Call to Action */}
      <section className="mt-20 p-8 sm:p-10 rounded-2xl bg-slate-900 dark:bg-[#0c1424] text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold font-newsreader mb-2">
            Build Directly With Engineering Leaders
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-normal">
            No middle managers. Direct technical discussions and daily Slack access with the engineers writing your code.
          </p>
        </div>

        <Link
          href="/contact"
          className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-blue-600 hover:bg-blue-500 text-white transition-all shrink-0 flex items-center gap-2 shadow-md shadow-blue-600/20"
        >
          Contact Engineering
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
