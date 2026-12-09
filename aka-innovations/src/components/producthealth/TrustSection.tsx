'use client';

import React, { useRef } from 'react';
import { Cloud } from 'lucide-react';
import { pourSectionReveal, useGsapContext } from '@/lib/gsap';
import { ScrollMetric } from '@/components/ui/ScrollMetric';

const stats = [
  { value: 'Single-Tenant', label: 'Isolated Clinical Vaults', sub: 'Dedicated schema per organization' },
  { value: 'HL7 / FHIR', label: 'Interoperability Schema', sub: 'Structured clinical data exchange' },
  { value: 'Event-Driven', label: 'Vitals Telemetry Bus', sub: 'Threshold alerts for care teams' },
  { value: 'AES-256', label: 'Encryption Architecture', sub: 'At-rest & in-transit security design' }
];

export const TrustSection = () => {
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
    <section ref={sectionRef} className="py-24 bg-white dark:bg-[#07111f] text-slate-900 dark:text-slate-100 font-jakarta border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((st) => (
            <div
              key={st.label}
              className="pour-item p-6 rounded-2xl bg-slate-50 dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-cyan-600 dark:text-cyan-400 font-jakarta mb-2 tabular-nums">
                <ScrollMetric value={st.value} />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{st.label}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">{st.sub}</p>
            </div>
          ))}
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-8">
            Note: Health-Connect is offered as customizable healthcare PaaS architecture and pilot software. Regulatory certifications (such as HIPAA BAA or regional clinical approvals) are completed jointly with the deploying healthcare provider.
          </p>
        </div>

        {/* Integration Logo Wall */}
        <div className="pt-12 border-t border-slate-200 dark:border-slate-800 text-center">
          <span className="font-doctor text-2xl text-cyan-600 dark:text-cyan-300 block mb-8 font-bold">
            ✨ Native HL7, FHIR, and Enterprise Cloud Integration Standards
          </span>

          <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-16 opacity-70 dark:opacity-80 transition-all duration-300">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
              <Cloud className="w-5 h-5" />
              AWS Cloud
            </span>
            <img
              src="https://cdn.simpleicons.org/postgresql/000000"
              alt="PostgreSQL Encrypted Database"
              className="h-7 w-auto hover:opacity-100 transition-opacity dark:invert"
            />
            <img
              src="https://cdn.simpleicons.org/whatsapp/000000"
              alt="WhatsApp Doctor Alerts"
              className="h-7 w-auto hover:opacity-100 transition-opacity dark:invert"
            />
            <img
              src="https://cdn.simpleicons.org/docker/000000"
              alt="Docker Clinical Microservices"
              className="h-7 w-auto hover:opacity-100 transition-opacity dark:invert"
            />
          </div>
        </div>

      </div>
    </section>
  );
};