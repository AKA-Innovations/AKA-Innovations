'use client';

import React, { useRef, useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Cloud, Users } from 'lucide-react';
import { pourSectionReveal, useGsapContext } from '@/lib/gsap';
import { ScrollMetric } from '@/components/ui/ScrollMetric';

const emptySubscribe = () => () => {};

const stats = [
  { value: 'Dual-Mode', label: 'Traditional UI + AI Agents', sub: 'Switch cleanly at any time' },
  { value: 'Isolated', label: 'Per-School Tenant Schema', sub: 'Dedicated cloud DB separation' },
  { value: '< 1 min', label: 'Daily Roll Call & Notices', sub: 'Guided workflows for staff' },
  { value: 'RBAC', label: 'Role-Based Access Control', sub: 'Approval gates on record writes' }
];

export default function SocialProof() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isDark = mounted && resolvedTheme === 'dark';
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      if (!sectionRef.current) return;
      pourSectionReveal(sectionRef.current);
    },
    sectionRef,
    []
  );

  return (
    <section ref={sectionRef} className="py-24 bg-white dark:bg-[#090d16] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((st) => (
            <div
              key={st.label}
              className="pour-item p-6 rounded-2xl bg-slate-50 dark:bg-[#0e1424] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold text-amber-500 dark:text-amber-400 font-finger-paint mb-2 tabular-nums">
                <ScrollMetric value={st.value} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 font-geist">{st.label}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-normal font-geist">{st.sub}</p>
            </div>
          ))}
        </div>

        {/* Integration Logo Wall */}
        <div className="pt-12 border-t border-slate-200 dark:border-slate-800 text-center">
          <span className="font-caveat text-2xl text-amber-600 dark:text-amber-300 block mb-8 font-bold">
            ✨ Seamless integration with educational standards & cloud infrastructure
          </span>

          <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-14 opacity-70 dark:opacity-80 transition-all duration-300">
            <img
              src={isDark ? "https://cdn.simpleicons.org/googleclassroom/ffffff" : "https://cdn.simpleicons.org/googleclassroom/000000"}
              alt="Google Classroom"
              className="h-7 w-auto hover:opacity-100 transition-opacity"
            />
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Users className="w-5 h-5" />
              Microsoft Teams
            </span>
            <img
              src={isDark ? "https://cdn.simpleicons.org/whatsapp/ffffff" : "https://cdn.simpleicons.org/whatsapp/000000"}
              alt="WhatsApp Notifications"
              className="h-7 w-auto hover:opacity-100 transition-opacity"
            />
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
              <Cloud className="w-5 h-5" />
              AWS Cloud
            </span>
            <img
              src={isDark ? "https://cdn.simpleicons.org/postgresql/ffffff" : "https://cdn.simpleicons.org/postgresql/000000"}
              alt="PostgreSQL Enterprise Database"
              className="h-7 w-auto hover:opacity-100 transition-opacity"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
