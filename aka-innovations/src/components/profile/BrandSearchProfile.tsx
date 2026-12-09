"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  HeartPulse,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Share2,
  Sprout,
  Twitter,
  Youtube,
} from "lucide-react";
import { PourSection } from "@/components/ui/PourSection";
import { GooglePreferredSourceButton } from "@/components/ui/GooglePreferredSourceButton";

interface SocialSettings {
  handle?: string;
  googleSearchProfile?: string;
  linkedin?: string;
  github?: string;
  instagram?: string;
  x?: string;
  youtube?: string;
  other?: string;
}

interface GeneralSettings {
  agencyName?: string;
  tagline?: string;
  description?: string;
}

interface ContactSettings {
  email?: string;
  location?: string;
}

interface ServiceItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
}

interface TeamItem {
  id: string;
  fullName: string;
  slug: string;
  role: string;
}

export function BrandSearchProfile({
  general,
  social,
  contact,
  services,
  team,
}: {
  general: GeneralSettings;
  social: SocialSettings;
  contact: ContactSettings;
  services: ServiceItem[];
  team: TeamItem[];
}) {
  const [copied, setCopied] = useState(false);
  const handle = social.handle || "@akainnovations";
  const profileUrl = "https://www.akainnovations.com/profile";
  const email = contact.email || "admin@akainnovations.com";
  const location = contact.location || "Lucknow, Uttar Pradesh, India";

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const socialLinks = [
    social.googleSearchProfile
      ? {
          label: "Google Search Profile",
          href: social.googleSearchProfile,
          icon: Globe,
          highlight: true,
        }
      : null,
    {
      label: "LinkedIn",
      href: social.linkedin || "https://in.linkedin.com/in/akainnovations",
      icon: Linkedin,
      highlight: false,
    },
    {
      label: "Instagram",
      href: social.instagram || "https://www.instagram.com/akainnovations",
      icon: Instagram,
      highlight: false,
    },
    social.github
      ? { label: "GitHub", href: social.github, icon: Github, highlight: false }
      : null,
    social.x ? { label: "X / Twitter", href: social.x, icon: Twitter, highlight: false } : null,
    social.youtube
      ? { label: "YouTube", href: social.youtube, icon: Youtube, highlight: false }
      : null,
    social.other ? { label: "Official Link", href: social.other, icon: ExternalLink, highlight: false } : null,
  ].filter(Boolean) as {
    label: string;
    href: string;
    icon: typeof Globe;
    highlight: boolean;
  }[];

  const products = [
    {
      name: "Agentic School ERP",
      tagline: "Flagship platform for schools: attendance, exams, fees, parent app & AI-assisted workflows.",
      href: "/school-erp",
      icon: GraduationCap,
      badge: "Flagship · Live",
    },
    {
      name: "Farm Mitra",
      tagline: "Agri-ledger for rural irrigation & tractor operators with Bigha billing, offline sync & APK.",
      href: "/farm-mitra",
      icon: Sprout,
      badge: "Agri App · v1.5",
    },
    {
      name: "Health Connect",
      tagline: "Continuous care telemetry & clinical integration architecture for pilot deployments.",
      href: "/producthealth",
      icon: HeartPulse,
      badge: "Healthcare Arch.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist pt-28 pb-24 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl space-y-8">
        {/* 1. Primary Identity & Offer Card */}
        <PourSection
          aria-labelledby="brand-profile-heading"
          className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm relative overflow-hidden"
        >
          <div className="pour-head flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#040533] border border-slate-700/60 p-3 flex items-center justify-center shrink-0 shadow-md">
                <Image
                  src="/logo.svg"
                  alt="AKA Innovations Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                    {handle}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" /> {location}
                  </span>
                </div>
                <h1
                  id="brand-profile-heading"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  {general.agencyName || "AKA Innovations"}
                </h1>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">
                  {general.tagline || "Software products and engineering for real-world operations."}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-xl leading-relaxed">
                  We build and support software for schools and businesses, from school operations platforms to custom product engineering. Meet the team, explore our products, or talk with us about a project.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={copyShareUrl}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    Copied Link
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Share Profile
                    <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </>
                )}
              </button>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {email}
              </a>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="pour-item mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/school-erp"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
            >
              Explore School ERP
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact?subject=Custom+Software+Project"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              Talk to the team
            </Link>
          </div>

          {/* Verified Social Channels */}
          <div className="pour-item mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2.5">
            {socialLinks.map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    soc.highlight
                      ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-500"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-cyan-500/40"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{soc.label}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-70" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </PourSection>

        {/* 2. Software Products */}
        <PourSection
          aria-labelledby="profile-products-heading"
          className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm"
        >
          <div className="pour-head flex items-center justify-between gap-4 mb-6">
            <h2
              id="profile-products-heading"
              className="text-xl font-extrabold text-slate-900 dark:text-white"
            >
              Software Products
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              View Product Directory <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {products.map((prod) => {
              const Icon = prod.icon;
              return (
                <Link
                  key={prod.name}
                  href={prod.href}
                  className="pour-item group rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-5 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <Icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                        {prod.badge}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-cyan-700 dark:text-cyan-400 inline-flex items-center gap-1">
                    View details <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </PourSection>

        {/* 3. Custom Engineering Services & Founders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PourSection
            aria-labelledby="profile-services-heading"
            className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
          >
            <h2
              id="profile-services-heading"
              className="pour-head text-lg font-extrabold text-slate-900 dark:text-white mb-4"
            >
              Engineering Services
            </h2>
            <div className="space-y-2.5">
              {services.slice(0, 4).map((srv) => (
                <Link
                  key={srv.id}
                  href={`/services#${srv.slug}`}
                  className="pour-item block p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {srv.name}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {srv.shortDescription}
                  </div>
                </Link>
              ))}
            </div>
          </PourSection>

          <PourSection
            aria-labelledby="profile-founders-heading"
            className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
          >
            <h2
              id="profile-founders-heading"
              className="pour-head text-lg font-extrabold text-slate-900 dark:text-white mb-4"
            >
              Leadership &amp; Engineers
            </h2>
            <div className="space-y-2.5">
              {team.slice(0, 4).map((member) => (
                <Link
                  key={member.id}
                  href={`/team/${member.slug}`}
                  className="pour-item flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 hover:border-cyan-500/40 transition-colors"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {member.fullName}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {member.role}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </PourSection>
        </div>

        {/* 4. Supporting Action: Follow on Google */}
        <PourSection aria-label="Follow on Google">
          <div className="pour-item">
            <GooglePreferredSourceButton variant="card" />
          </div>
        </PourSection>
      </div>
    </div>
  );
}
