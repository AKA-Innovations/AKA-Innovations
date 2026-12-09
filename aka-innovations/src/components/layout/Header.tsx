"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Sun, Moon, Mail, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { GooglePreferredSourceButton } from "@/components/ui/GooglePreferredSourceButton";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  { name: "Team", href: "/team" },
  { name: "Profile", href: "/profile" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  const isHealthPage = pathname === "/producthealth";
  const isFarmMitraPage = pathname === "/farm-mitra";
  const schoolErpPaths = [
    "/school-erp",
    "/school-management-system-india",
    "/ai-school-erp",
    "/agentic-school-erp",
    "/attendance-management",
    "/examination-management",
    "/school-fee-management",
    "/parent-app",
    "/principal-dashboard",
  ];
  const isSchoolErpPage =
    schoolErpPaths.includes(pathname) ||
    pathname.startsWith("/compare/") ||
    pathname.startsWith("/guides/");
  const isProductPage = isHealthPage || isSchoolErpPage || isFarmMitraPage;

  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const productLinks = [
    { title: "School Operating System", href: "/school-erp" },
    { title: "AI & Agentic School ERP", href: "/ai-school-erp" },
    { title: "Attendance & Biometrics", href: "/attendance-management" },
    { title: "Exam & Report Cards", href: "/examination-management" },
    { title: "Fee & Billing Management", href: "/school-fee-management" },
    { title: "Parent Companion App", href: "/parent-app" },
    { title: "Principal Dashboard", href: "/principal-dashboard" },
    { title: "School System (India)", href: "/school-management-system-india" },
    { title: "Health Connect", href: "/producthealth" },
    { title: "Farm Mitra", href: "/farm-mitra" },
  ];

  const isProductNavActive =
    pathname === "/products" ||
    pathname === "/school-erp" ||
    pathname === "/producthealth" ||
    pathname === "/farm-mitra" ||
    isProductPage;

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-120%", opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-4 lg:px-8 pointer-events-none"
    >
      <div className="container mx-auto max-w-7xl flex items-center justify-between gap-4 relative">
        {/* Left: Brand Mark */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/75 dark:bg-[#0b101c]/70 backdrop-blur-xl border border-slate-200/70 dark:border-white/10 shadow-sm text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 dark:text-white shrink-0 whitespace-nowrap hover:border-slate-300 dark:hover:border-white/25 transition-colors"
        >
          <Image
            src="/logo.svg"
            alt="AKA Innovations Logo"
            width={32}
            height={32}
            className="h-6 sm:h-7 w-auto shrink-0"
          />
          {!isProductPage && <span>AKA Innovations</span>}
          {isHealthPage && (
            <>
              <span className="text-slate-400 font-normal">/</span>
              <span className="text-cyan-600 dark:text-cyan-400">Health-Connect</span>
            </>
          )}
          {isSchoolErpPage && (
            <>
              <span className="text-slate-400 font-normal">/</span>
              <span className="text-blue-600 dark:text-blue-400">School OS</span>
            </>
          )}
          {isFarmMitraPage && (
            <>
              <span className="text-slate-400 font-normal">/</span>
              <span className="text-teal-700 dark:text-emerald-400">Farm Mitra</span>
            </>
          )}
        </Link>

        {/* Center: Floating Glassmorphic Pill Navigation Capsule */}
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="pointer-events-auto hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-[#0b101c]/75 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
        >
          {navItems.map((item) => {
            const isActive =
              item.name === "Products" ? isProductNavActive : pathname === item.href;
            const isHighlighted =
              hoveredNav === item.name || (!hoveredNav && isActive);

            if (item.name === "Products") {
              return (
                <div
                  key={item.name}
                  className="relative flex items-center"
                  onMouseEnter={() => {
                    setHoveredProduct(true);
                    setHoveredNav(item.name);
                  }}
                  onMouseLeave={() => setHoveredProduct(false)}
                >
                  <Link
                    href="/products"
                    className={cn(
                      "relative z-10 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors flex items-center gap-1",
                      isActive
                        ? "text-emerald-700 dark:text-lime-300 font-semibold"
                        : "text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
                    )}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId="aka-nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-slate-900/[0.06] dark:bg-white/[0.1] border border-slate-900/10 dark:border-white/15 -z-10"
                      />
                    )}
                    <span>Products</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        hoveredProduct ? "rotate-180" : ""
                      )}
                    />
                  </Link>

                  <AnimatePresence>
                    {hoveredProduct && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[580px]"
                      >
                        <div className="bg-white/95 dark:bg-[#0b101c]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/15 rounded-2xl shadow-2xl p-5 max-h-[520px] overflow-y-auto">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* School OS Column */}
                            <div className="space-y-1">
                              <Link
                                href="/school-erp"
                                className="group flex items-center gap-2.5 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 hover:border-amber-400 transition-colors"
                              >
                                <span className="text-xl">🎓</span>
                                <div>
                                  <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300">
                                    School Operating System
                                  </div>
                                  <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                    Full Campus ERP Platform
                                  </div>
                                </div>
                              </Link>

                              <div className="pl-3 border-l-2 border-amber-200 dark:border-amber-400/20 space-y-0.5 pt-1">
                                {[
                                  { title: "AI & Agentic ERP", href: "/ai-school-erp", icon: "🤖" },
                                  { title: "Attendance Management", href: "/attendance-management", icon: "📋" },
                                  { title: "Exam & Report Cards", href: "/examination-management", icon: "📝" },
                                  { title: "Fee & Billing", href: "/school-fee-management", icon: "💰" },
                                  { title: "Parent Mobile App", href: "/parent-app", icon: "📱" },
                                  { title: "Principal Dashboard", href: "/principal-dashboard", icon: "🏫" },
                                  { title: "School System (India)", href: "/school-management-system-india", icon: "🇮🇳" },
                                ].map((sub) => (
                                  <Link
                                    key={sub.href}
                                    href={sub.href}
                                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-amber-600 dark:hover:text-amber-300 transition-colors"
                                  >
                                    <span className="text-xs">{sub.icon}</span>
                                    <span>{sub.title}</span>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            {/* Other Products & Guides */}
                            <div className="space-y-3">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1.5 px-2">
                                  Vertical Platforms
                                </span>
                                <Link
                                  href="/producthealth"
                                  className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent hover:border-slate-200 dark:hover:border-white/10 transition-colors"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-lg shrink-0">
                                    🏥
                                  </div>
                                  <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                      Health-Connect
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                                      Continuous care &amp; triage workflow platform.
                                    </div>
                                  </div>
                                </Link>
                                <Link
                                  href="/farm-mitra"
                                  className="group flex items-start gap-3 p-3 rounded-xl hover:bg-teal-50/70 dark:hover:bg-emerald-950/30 border border-transparent hover:border-teal-200 dark:hover:border-emerald-800/60 transition-colors mt-1"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-emerald-900/30 flex items-center justify-center text-lg shrink-0">
                                    🌾
                                  </div>
                                  <div>
                                    <div className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-emerald-400">
                                      Farm Mitra
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                                      Bigha math, Hinglish voice &amp; FIFO agri-ledger.
                                    </div>
                                  </div>
                                </Link>
                              </div>

                              <div className="pt-2 border-t border-slate-100 dark:border-white/10">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1.5 px-2">
                                  Guides &amp; Resources
                                </span>
                                <div className="space-y-0.5">
                                  <Link
                                    href="/guides/what-is-school-erp"
                                    className="block px-2 py-1 rounded text-xs text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors"
                                  >
                                    📖 What is School ERP?
                                  </Link>
                                  <Link
                                    href="/compare/traditional-school-erp"
                                    className="block px-2 py-1 rounded text-xs text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors"
                                  >
                                    ⚖️ Traditional vs AI ERP
                                  </Link>
                                  <Link
                                    href="/guides/choose-school-erp"
                                    className="block px-2 py-1 rounded text-xs text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors"
                                  >
                                    ✅ How to Choose ERP
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                onMouseEnter={() => setHoveredNav(item.name)}
                className={cn(
                  "relative z-10 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors",
                  isActive
                    ? "text-emerald-700 dark:text-lime-300 font-semibold"
                    : "text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="aka-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-slate-900/[0.06] dark:bg-white/[0.1] border border-slate-900/10 dark:border-white/15 -z-10"
                  />
                )}
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Side: Circular Glass Icon Controls + Let's Talk Pill CTA */}
        <div className="pointer-events-auto flex items-center gap-2 shrink-0">
          <GooglePreferredSourceButton
            variant="badge"
            className="hidden xl:inline-flex"
          />

          <a
            href="mailto:admin@akainnovations.com"
            aria-label="Email AKA Innovations"
            title="admin@akainnovations.com"
            className="hidden sm:flex w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-[#0b101c]/75 backdrop-blur-xl items-center justify-center text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/30 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>

          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-[#0b101c]/75 backdrop-blur-xl flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/30 transition-all shadow-sm"
              aria-label="Toggle dark mode"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-slate-200" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>
          )}

          <Link
            href="/contact?subject=Custom+Software+Project"
            className="hidden lg:inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-semibold border border-slate-900/15 dark:border-white/20 bg-slate-900 dark:bg-white/10 text-white hover:bg-slate-800 dark:hover:bg-white/20 backdrop-blur-xl shadow-sm transition-all whitespace-nowrap"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden w-9 h-9 rounded-full border border-slate-200/80 dark:border-white/15 bg-white/80 dark:bg-[#0b101c]/75 backdrop-blur-xl flex items-center justify-center text-slate-900 dark:text-white shadow-sm"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Glassmorphic Drawer — sized to fit viewport & smoothly scrollable */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden mt-2.5 mx-auto max-w-md max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0b101c]/95 backdrop-blur-2xl shadow-2xl"
          >
            <nav className="flex flex-col p-4 gap-1 w-full">
              {navItems.map((item) => {
                if (item.name === "Products") {
                  return (
                    <div key={item.name} className="flex flex-col gap-1 py-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href="/products"
                          className={cn(
                            "flex-1 text-sm font-semibold px-3 py-2 rounded-xl transition-colors",
                            pathname === "/products"
                              ? "bg-slate-100 dark:bg-white/10 text-emerald-700 dark:text-lime-300"
                              : "text-slate-900 dark:text-white"
                          )}
                          onClick={() => setIsOpen(false)}
                        >
                          Products
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          aria-expanded={mobileProductsOpen}
                          aria-label="Toggle product links"
                          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform duration-200",
                              mobileProductsOpen ? "rotate-180" : ""
                            )}
                          />
                        </button>
                      </div>
                      {mobileProductsOpen && (
                        <div className="pl-3 flex flex-col gap-0.5 border-l border-slate-200 dark:border-white/10 ml-3 pb-1">
                          {productLinks.map((product) => (
                            <Link
                              key={product.href}
                              href={product.href}
                              className={cn(
                                "text-xs font-medium py-1.5 px-2.5 transition-colors rounded-lg",
                                pathname === product.href
                                  ? "bg-slate-100 dark:bg-white/10 text-emerald-700 dark:text-lime-300"
                                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                              )}
                              onClick={() => setIsOpen(false)}
                            >
                              {product.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "text-sm font-medium py-2 px-3 rounded-xl transition-colors",
                      isActive
                        ? "bg-slate-100 dark:bg-white/10 text-emerald-700 dark:text-lime-300 font-semibold"
                        : "text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <Link
                href="/contact?subject=Custom+Software+Project"
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 w-full rounded-xl px-4 py-2.5 text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
