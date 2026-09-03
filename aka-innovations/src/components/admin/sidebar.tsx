"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const NAV: { href: string; label: string; ready: boolean }[] = [
  { href: "/admin", label: "Dashboard", ready: true },
  { href: "/admin/leads", label: "Leads / CRM", ready: true },
  { href: "/admin/projects", label: "Projects", ready: true },
  { href: "/admin/services", label: "Services", ready: true },
  { href: "/admin/team", label: "Team", ready: true },
  { href: "/admin/testimonials", label: "Testimonials", ready: true },
  { href: "/admin/blog", label: "Blog", ready: true },
  { href: "/admin/faqs", label: "FAQs", ready: true },
  { href: "/admin/process", label: "Process", ready: true },
  { href: "/admin/media", label: "Media", ready: true },
  { href: "/admin/analytics", label: "Analytics", ready: true },
  { href: "/admin/seo", label: "SEO", ready: true },
  { href: "/admin/settings", label: "Settings", ready: true },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-border bg-surface md:block">
      <div className="flex h-16 items-center border-b border-border px-5 text-sm font-semibold">
        interyt<span className="text-accent">.</span>
        <span className="ml-2 text-muted-2">admin</span>
      </div>
      <nav className="space-y-1 p-3">
        {NAV.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          if (!item.ready) {
            return (
              <div
                key={item.href}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted-2"
              >
                {item.label}
                <span className="rounded-full border border-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                  Soon
                </span>
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-accent/15 text-accent"
                  : "text-muted hover:bg-surface-2 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
