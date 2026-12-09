"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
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

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored when clipboard unavailable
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
      href: social.linkedin || "https://www.linkedin.com/company/akainnovations.com",
      icon: Linkedin,
      highlight: false,
    },
    social.github
      ? { label: "GitHub", href: social.github, icon: Github, highlight: false }
      : null,
    social.x ? { label: "X / Twitter", href: social.x, icon: Twitter, highlight: false } : null,
    social.instagram
      ? { label: "Instagram", href: social.instagram, icon: Instagram, highlight: false }
      : null,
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
      tagline: "Dual-engine traditional dashboards + autonomous AI school agents",
      href: "/school-erp",
      icon: GraduationCap,
      badge: "Education OS",
    },
    {
      name: "Farm Mitra",
      tagline: "Offline-first farmer khata, Bigha math, Hinglish voice & Android APK",
      href: "/farm-mitra",
      icon: Sprout,
      badge: "Agri-Tech · APK",
    },
    {
      name: "Health Connect PaaS",
      tagline: "Continuous clinical vitals telemetry, tele-triage & HL7/FHIR sync",
      href: "/producthealth",
      icon: HeartPulse,
      badge: "Healthcare PaaS",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist pt-28 pb-24 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl space-y-8">
        {/* Official Identity Card (Search Profile Hub Header) */}
        <PourSection
          aria-labelledby="brand-profile-heading"
          className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm relative overflow-hidden"
        >
          <div className="pour-head flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#040533] border border-slate-700/60 p-3 flex items-center justify-center shrink-0 shadow-md">
                <Image
                  src="/logo.svg"
                  alt="AKA Innovations Official Brand Emblem"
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
                    <MapPin className="w-3 h-3" aria-hidden="true" />{" "}
                    {contact.location || "India · Global"}
                  </span>
                </div>
                <h1
                  id="brand-profile-heading"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white"
                >
                  {general.agencyName || "AKA Innovations"}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-xl leading-relaxed">
                  {general.description ||
                    "Product-first software engineering team building Agentic School ERP, Farm Mitra Agri Ledger, Health-Connect PaaS, and custom AI/cloud platforms."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={copyShareUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" aria-hidden="true" />
                    Copied Profile URL
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Share Profile Link
                    <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </>
                )}
              </button>
              <Link
                href={`mailto:${contact.email || "hr@akainnovations.com"}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {contact.email || "hr@akainnovations.com"}
              </Link>
            </div>
          </div>

          {/* Verified Social & Search Channels */}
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

        {/* Google Preferred Source Card */}
        <PourSection aria-label="Follow on Google Search">
          <div className="pour-item">
            <GooglePreferredSourceButton variant="card" />
          </div>
        </PourSection>

        {/* Flagship Platforms & Direct APK */}
        <PourSection
          aria-labelledby="profile-products-heading"
          className="rounded-3xl bg-white dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm"
        >
          <div className="pour-head flex items-center justify-between gap-4 mb-6">
            <h2
              id="profile-products-heading"
              className="text-xl font-extrabold text-slate-900 dark:text-white"
            >
              Featured Products
            </h2>
            <Link
              href="/downloads/FarmMitra-v1.5.0.apk"
              download="FarmMitra-v1.5.0.apk"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-emerald-400 hover:underline"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" /> Farm Mitra APK (v1.5.0)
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
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {prod.tagline}
                    </p>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-cyan-700 dark:text-cyan-400 inline-flex items-center gap-1">
                    Explore <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </PourSection>

        {/* Core Services + Founders */}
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
      </div>
    </div>
  );
}
