"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Layers,
  UserCheck,
  Quote,
  BookOpen,
  HelpCircle,
  GitMerge,
  Image as ImageIcon,
  BarChart3,
  Search,
  Settings,
  ExternalLink,
  FileEdit,
} from "lucide-react";

import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads & CRM", icon: Users },
  { href: "/admin/pages", label: "Pages & Copy", icon: FileEdit },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/projects", label: "Products & ERP", icon: Briefcase },
  { href: "/admin/blog", label: "Blog Articles", icon: BookOpen },
  { href: "/admin/team", label: "Team", icon: UserCheck },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { href: "/admin/process", label: "Process", icon: GitMerge },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/seo", label: "SEO Meta", icon: Search },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0c111d] md:flex flex-col min-h-screen">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-5 bg-[#0e1424]">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#040533] p-1 border border-slate-700/60 shadow-sm shrink-0">
          <Image
            src="/logo.svg"
            alt="AKA Innovations"
            width={28}
            height={28}
            className="w-full h-full object-contain"
            priority
          />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-slate-100 text-sm tracking-tight truncate">
            AKA Innovations
          </span>
          <span className="text-[10px] font-medium text-slate-400 tracking-wide">
            Enterprise Console
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 p-3 overflow-y-auto">
        <div className="px-2.5 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 font-mono">
          Overview & Content
        </div>

        {NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-all duration-150 group",
                active
                  ? "bg-slate-800 text-white shadow-sm border border-slate-700/70"
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white border border-transparent"
              )}
            >
              <Icon
                size={16}
                className={cn(
                  "shrink-0 transition-colors",
                  active
                    ? "text-blue-400"
                    : "text-slate-400 group-hover:text-slate-200"
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Quick Links */}
      <div className="p-3 border-t border-slate-800 bg-[#0a0e1a]">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Public Website
          </span>
          <ExternalLink size={13} className="text-slate-400" />
        </Link>
      </div>
    </aside>
  );
}
