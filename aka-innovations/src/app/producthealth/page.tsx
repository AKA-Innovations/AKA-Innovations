import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LiquidPourSection } from '@/components/ui/LiquidPourSection';
import { getSetting } from '@/lib/cms';

export const revalidate = 60;

// Redesigned Non-AI Product Health Components
import { HealthHero } from '@/components/producthealth/HealthHero';
import { ProblemsSection } from '@/components/producthealth/ProblemsSection';
import { DifferenceSection } from '@/components/producthealth/DifferenceSection';
import FeaturesSection from '@/components/producthealth/FeaturesSection';
import { LiveTriage } from '@/components/producthealth/LiveTriage';
import { TargetAudienceSection } from '@/components/producthealth/TargetAudienceSection';
import { TrustSection } from '@/components/producthealth/TrustSection';
import { FinalCTA } from '@/components/producthealth/FinalCTA';

export const metadata: Metadata = {
    title: 'Health-Connect PaaS | Continuous Care & Tele-Triage Architecture',
    description: 'A continuous care healthcare PaaS architecture designed to connect patients with clinicians, stream wearable vitals, automate triage alerts, and integrate with HL7/FHIR workflows.',
    keywords: [
        'Healthcare PaaS', 'Health-Connect', 'Continuous Care Platform', 
        'Tele-triage Software', 'EMR EHR Integration', 'HIPAA Compliant Healthcare Platform', 
        'Remote Patient Telemetry', 'Clinical Workflow Automation', 'Digital Health Infrastructure'
    ],
    openGraph: {
        title: 'Health-Connect PaaS | Continuous Care & Tele-Triage Platform',
        description: 'Transform digital care delivery. Continuous vitals telemetry, automated tele-triage, and native EMR interoperability.',
        url: 'https://www.akainnovations.com/producthealth',
        siteName: 'AKA Innovations',
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Health-Connect PaaS Healthcare Platform',
        description: 'A Continuous Care Healthcare Platform — Not Just Another Consultation App.',
    },
    alternates: { canonical: '/producthealth' },
};

export default async function HealthConnectPage() {
    const pageContent = await getSetting('productHealthPage');
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': 'AKA Innovations Health-Connect PaaS',
        'applicationCategory': 'HealthApplication',
        'operatingSystem': 'Web, iOS, Android',
        'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'USD',
            'availability': 'https://schema.org/InStock',
        },
        'description': 'Continuous care healthcare platform-as-a-service connecting patients, clinicians, and enterprise hospital systems.',
        'provider': {
            '@type': 'Organization',
            'name': 'AKA Innovations',
            'url': 'https://www.akainnovations.com'
        },
        'url': 'https://www.akainnovations.com/producthealth'
    };

    return (
        <main className="min-h-screen overflow-x-clip bg-white dark:bg-[#07111f] text-slate-900 dark:text-slate-100 font-jakarta selection:bg-cyan-400/20 selection:text-cyan-600 transition-colors duration-300">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Header />
            
            {/* Sticky Hero behind rising clinical-cyan liquid pour */}
            <div className="sticky top-0 z-0">
                <HealthHero content={pageContent} />
            </div>

            <div className="relative z-10">
                <LiquidPourSection theme="health" contentClassName="pt-24 pb-0">
                    <ProblemsSection content={pageContent} />
                </LiquidPourSection>

                <div className="bg-white dark:bg-[#07111f]">
                    <div className="hidden md:block">
                        <DifferenceSection />
                        <FeaturesSection content={pageContent} />
                    </div>
                    <LiveTriage />
                    <div className="hidden md:block">
                        <TargetAudienceSection content={pageContent} />
                        <TrustSection />
                    </div>
                    <FinalCTA content={pageContent} />
                    <Footer />
                </div>
            </div>
        </main>
    );
}