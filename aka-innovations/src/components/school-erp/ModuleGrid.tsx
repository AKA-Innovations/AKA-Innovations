'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { BookOpen, Users, DollarSign, Calendar, Smartphone, Bus } from 'lucide-react';
import { pourSectionReveal, useGsapContext } from '@/lib/gsap';
import {
  CmsWebArchitectureVector,
  MobileScheduleVector,
  resolveVectorComponent,
} from '@/components/graphics/InteractiveVectors';

export interface SchoolErpModulesContent {
  modulesKicker?: string;
  modulesTitle?: string;
  modulesSubtitle?: string;
  erpAdminVector?: string;
  mobileAppVector?: string;
}

const modules = [
  {
    title: 'Student Information System',
    category: 'Core Academic Database',
    desc: 'Centralized registry tracking student demographics, academic history, medical records, and disciplinary logs.',
    colSpan: 'md:col-span-2 lg:col-span-2',
    Vector: CmsWebArchitectureVector,
    stat: '100k+ Records',
    icon: Users,
    href: '/principal-dashboard'
  },
  {
    title: 'Automated Fee Management',
    category: 'Finance & Ledger',
    desc: 'Multi-tiered fee structures, online gateway payments, partial payment tracking, and automated receipts.',
    colSpan: 'md:col-span-1 lg:col-span-1',
    stat: 'Instant Digital Receipts',
    icon: DollarSign,
    href: '/school-fee-management'
  },
  {
    title: 'Examination & Report Cards',
    category: 'Assessment Engine',
    desc: 'Custom grading scales, term marksheets, rank generation, and Board exam preparation tracking.',
    colSpan: 'md:col-span-1 lg:col-span-1',
    stat: 'CBSE / ICSE / IB Board Aligned',
    icon: BookOpen,
    href: '/examination-management'
  },
  {
    title: 'Attendance & Leave Tracking',
    category: 'Daily Operations',
    desc: 'Real-time RFID/biometric integration, manual class register logging, and automated parent SMS alerts.',
    colSpan: 'md:col-span-1 lg:col-span-1',
    stat: '30s / Class Log',
    icon: Calendar,
    href: '/attendance-management'
  },
  {
    title: 'Native Parent & Student Apps',
    category: 'Mobile Applications',
    desc: 'iOS and Android applications for live homework submission, fee payments, and push notifications.',
    colSpan: 'md:col-span-2 lg:col-span-2',
    Vector: MobileScheduleVector,
    stat: 'iOS & Android Native',
    icon: Smartphone,
    href: '/parent-app'
  },
  {
    title: 'Transport & Fleet GPS',
    category: 'Logistics',
    desc: 'Live bus route tracking, driver assignments, parent arrival notifications, and fuel log auditing.',
    colSpan: 'md:col-span-1 lg:col-span-1',
    stat: 'Real-Time GPS Tracking',
    icon: Bus,
    href: '/school-management-system-india'
  }
];

export default function ModuleGrid({ content }: { content?: SchoolErpModulesContent }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapContext(
    () => {
      if (!sectionRef.current) return;
      pourSectionReveal(sectionRef.current);
    },
    sectionRef,
    []
  );

  const erpVectorComp = resolveVectorComponent(content?.erpAdminVector, CmsWebArchitectureVector);
  const mobileVectorComp = resolveVectorComponent(content?.mobileAppVector, MobileScheduleVector);

  return (
    <section ref={sectionRef} className="py-24 bg-white dark:bg-[#090d16] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="pour-head max-w-3xl mb-16">
          <span className="font-caveat text-2xl text-amber-600 dark:text-amber-300 block mb-2 font-bold">
            {content?.modulesKicker || '📚 Complete administrative coverage!'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 font-finger-paint">
            {content?.modulesTitle || 'Comprehensive Module Directory'}
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {content?.modulesSubtitle || 'Every department in your school operates on unified database logic with zero data silos. Click any module to explore its feature set.'}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {modules.map((mod, idx) => {
            const IconComp = mod.icon;
            const VectorScene = idx === 0 ? erpVectorComp : idx === 4 ? mobileVectorComp : mod.Vector;
            return (
              <div
                key={mod.title}
                className={`pour-item rounded-2xl bg-slate-50 dark:bg-[#0e1424] border border-slate-200 dark:border-slate-800 p-6 lg:p-8 flex flex-col justify-between overflow-hidden group hover:border-amber-400/50 dark:hover:border-amber-400/30 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ${mod.colSpan}`}
              >
                <div className="flex flex-col justify-between h-full gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <Link
                        href={mod.href}
                        className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform"
                      >
                        <IconComp className="w-5 h-5" />
                      </Link>
                      <span className="font-caveat text-xl text-emerald-600 dark:text-emerald-300 font-bold">
                        {mod.stat}
                      </span>
                    </div>

                    <span className="font-caveat text-xl text-amber-600 dark:text-amber-300 block mb-1 font-bold">{mod.category}</span>
                    <Link href={mod.href} className="block">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-amber-500 transition-colors font-finger-paint">
                        {mod.title} →
                      </h3>
                    </Link>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal font-geist">
                      {mod.desc}
                    </p>
                  </div>

                  {VectorScene && (
                    <div className="pt-2 flex justify-center">
                      <VectorScene className="w-full max-w-[300px]" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
