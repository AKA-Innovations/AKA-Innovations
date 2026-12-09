'use client';

import React from 'react';
import {
  Cpu,
  Globe,
  Smartphone,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Code2,
  Briefcase,
  HelpCircle,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { PourSection } from '@/components/ui/PourSection';
import {
  AiAgentPipelineVector,
  CloudMicroservicesVector,
  MobileScheduleVector,
  CmsWebArchitectureVector,
  DesignSystemTokensVector,
  resolveVectorComponent,
} from '@/components/graphics/InteractiveVectors';

interface CmsServiceRecord {
  id?: string;
  name: string;
  slug?: string;
  icon?: string | null;
  shortDescription?: string | null;
  detailedDescription?: string | null;
  features?: string[];
  technologies?: string[];
  benefits?: string[];
  ctaText?: string | null;
  ctaUrl?: string | null;
}

export interface ServicesStorylineContent {
  capabilitiesBadge?: string;
  capabilitiesTitle?: string;
  capabilitiesSubtitle?: string;
}

interface DisciplineConfig {
  id: string;
  anchorId: string;
  badge: string;
  title: string;
  tagline: string;
  Vector: React.ComponentType<{ className?: string }>;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  whatWeSolve: string;
  whatWeBuild: string[];
  typicalProjects: string[];
  technologies: string[];
  inquireSubject: string;
}

const DISCIPLINES: DisciplineConfig[] = [
  {
    id: 'ai-engineering',
    anchorId: 'capabilities-ai',
    badge: 'Capability 01 — Intelligence',
    title: 'AI & Automation Engineering',
    tagline: 'Turn knowledge-heavy, manual operations into autonomous, high-accuracy software workflows.',
    Vector: AiAgentPipelineVector,
    icon: Cpu,
    accentColor: 'text-cyan-500 dark:text-cyan-400',
    accentBg: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/20',
    whatWeSolve: 'Organizations trapped in slow, manual document processing, repetitive customer interactions, and unstructured data chaos where off-the-shelf wrappers fail.',
    whatWeBuild: [
      'Autonomous AI agentic workforces',
      'Contextual RAG & vector search pipelines',
      'Intelligent document parsing & extraction',
      'Fine-tuned domain LLMs & predictive models',
      'Automated multi-step operational workflows',
    ],
    typicalProjects: [
      'Customer support & triage autonomous agent',
      'High-throughput invoice & KYC document pipeline',
      'Context-aware internal enterprise knowledge assistant',
      'Predictive constraint & scheduling heuristic engine',
    ],
    technologies: ['Python', 'LangChain', 'PyTorch', 'OpenAI API', 'Claude API', 'vLLM', 'PostgreSQL (pgvector)', 'Docker'],
    inquireSubject: 'AI & Automation Engineering',
  },
  {
    id: 'web-cloud',
    anchorId: 'capabilities-cloud',
    badge: 'Capability 02 — Infrastructure',
    title: 'Web & Cloud Architecture',
    tagline: 'High-availability, event-driven web applications and APIs engineered for sustained concurrency.',
    Vector: CloudMicroservicesVector,
    icon: Globe,
    accentColor: 'text-indigo-500 dark:text-indigo-400',
    accentBg: 'bg-indigo-500/10',
    accentBorder: 'border-indigo-500/20',
    whatWeSolve: 'Systems suffering from latency spikes, monolithic architectural dead-ends, spiraling cloud invoices, and fragile third-party integrations.',
    whatWeBuild: [
      'Decoupled microservices & API gateways',
      'Event-driven message backbones (Kafka / RabbitMQ)',
      'Optimized database schemas, indexing & sharding',
      'Zero-downtime CI/CD deployment pipelines',
      'Cloud infrastructure as code (Docker & Kubernetes)',
    ],
    typicalProjects: [
      'High-concurrency transaction gateway',
      'Distributed event streaming message broker',
      'Zero-downtime migration from legacy monolith',
      'Multi-region autoscaling container cluster',
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'Go', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'Kubernetes', 'AWS'],
    inquireSubject: 'Web & Cloud Architecture',
  },
  {
    id: 'mobile-iot',
    anchorId: 'capabilities-mobile',
    badge: 'Capability 03 — Mobility',
    title: 'Mobile Applications & IoT Telemetry',
    tagline: 'Mission-critical mobile applications paired with offline resilience and real-time hardware telemetry.',
    Vector: MobileScheduleVector,
    icon: Smartphone,
    accentColor: 'text-emerald-500 dark:text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/20',
    whatWeSolve: 'Field workers and users losing connectivity in remote areas, battery-draining sync loops, and unreliable hardware-to-cloud sensor bridges.',
    whatWeBuild: [
      'Native iOS, Android & cross-platform React Native apps',
      'Offline-first SQLite local caching & conflict resolution',
      'Real-time WebSocket & push alert notification systems',
      'Hardware telemetry bridges (Bluetooth LE & RFID)',
      'Biometric authentication & on-device security',
    ],
    typicalProjects: [
      'Offline-first student & parent mobile platform',
      'High-speed RFID & BLE morning attendance gateway',
      'Real-time push delivery & messaging portal',
      'Hardware sensor data collection & sync client',
    ],
    technologies: ['React Native', 'Swift', 'Kotlin', 'SQLite', 'Bluetooth LE', 'MQTT', 'WebSockets', 'Firebase'],
    inquireSubject: 'Mobile Applications & IoT',
  },
  {
    id: 'saas-erp',
    anchorId: 'capabilities-saas',
    badge: 'Capability 04 — Enterprise Platforms',
    title: 'SaaS Platforms & Enterprise ERP',
    tagline: 'Multi-tenant applications and enterprise operating systems equipped with strict security controls.',
    Vector: CmsWebArchitectureVector,
    icon: Layers,
    accentColor: 'text-purple-500 dark:text-purple-400',
    accentBg: 'bg-purple-500/10',
    accentBorder: 'border-purple-500/20',
    whatWeSolve: 'Fragmented internal spreadsheets, multi-step bureaucratic approval bottlenecks, lack of strict tenant data isolation, and manual billing reconciliation.',
    whatWeBuild: [
      'Multi-tenant SaaS database isolation architectures',
      'Custom ERP systems & operational command centers',
      'Granular Role-Based Access Control (RBAC)',
      'Automated financial ledgers & subscription billing',
      'Immutable audit logging & compliance tracking',
    ],
    typicalProjects: [
      'End-to-end K-12 school ERP & administration platform',
      'Multi-installment fee management & reconciliation ledger',
      'Automated permission matrix & staff approval engine',
      'Multi-tenant B2B customer self-serve portal',
    ],
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Stripe / Razorpay', 'Tailwind CSS'],
    inquireSubject: 'SaaS & Enterprise ERP',
  },
  {
    id: 'product-design',
    anchorId: 'capabilities-design',
    badge: 'Capability 05 — Craft',
    title: 'Product Design & UI/UX Systems',
    tagline: 'Interface architecture and design systems grounded in usability science, accessibility, and high visual craft.',
    Vector: DesignSystemTokensVector,
    icon: Sparkles,
    accentColor: 'text-amber-500 dark:text-amber-400',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/20',
    whatWeSolve: 'High employee onboarding friction, cluttered dashboards causing operator mistakes, and inconsistent component codebases across product teams.',
    whatWeBuild: [
      'Figma design tokens & systematic component kits',
      'High-fidelity interactive prototypes & user journeys',
      'WCAG 2.1 AAA accessible web & mobile interfaces',
      'Micro-animations & gesture-driven interaction physics',
      'Design-to-code component libraries in React',
    ],
    typicalProjects: [
      'Complete enterprise UI design system & token taxonomy',
      'High-density operational dashboard UX redesign',
      'Clickable MVP prototype for fundraising & client demos',
      'Mobile app UI redesign with snappy spring physics',
    ],
    technologies: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Radix UI', 'Storybook', 'WCAG 2.1 Standards'],
    inquireSubject: 'Product Design & UI/UX',
  },
];

interface ServicesStorylineProps {
  services?: CmsServiceRecord[];
  content?: ServicesStorylineContent;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Globe,
  Smartphone,
  Layers,
  Sparkles,
};

function mapServicesToDisciplines(services?: CmsServiceRecord[]): DisciplineConfig[] {
  if (!services || services.length === 0) return DISCIPLINES;

  return services.map((srv, idx) => {
    const slugLower = (srv.slug || srv.name || '').toLowerCase();
    const matchedPreset =
      DISCIPLINES.find(
        (d) =>
          (slugLower.includes('ai') && d.id === 'ai-engineering') ||
          ((slugLower.includes('cloud') || slugLower.includes('web')) && d.id === 'web-cloud') ||
          ((slugLower.includes('mobile') || slugLower.includes('iot')) && d.id === 'mobile-iot') ||
          ((slugLower.includes('saas') || slugLower.includes('erp')) && d.id === 'saas-erp') ||
          ((slugLower.includes('ux') || slugLower.includes('design')) && d.id === 'product-design'),
      ) || DISCIPLINES[idx % DISCIPLINES.length];

    const iconComp = (srv.icon && ICON_MAP[srv.icon]) || matchedPreset.icon;
    const vectorComp = resolveVectorComponent(
      srv.icon || srv.slug || srv.name,
      matchedPreset.Vector,
    );

    return {
      ...matchedPreset,
      id: srv.id || srv.slug || matchedPreset.id,
      badge: `Capability 0${idx + 1} — ${srv.slug ? srv.slug.replace(/-/g, ' ') : matchedPreset.badge.split('—')[1]?.trim() || 'Engineering'}`,
      title: srv.name || matchedPreset.title,
      tagline: srv.shortDescription || matchedPreset.tagline,
      Vector: vectorComp,
      icon: iconComp,
      whatWeSolve: srv.detailedDescription || matchedPreset.whatWeSolve,
      whatWeBuild:
        srv.features && srv.features.length > 0 ? srv.features : matchedPreset.whatWeBuild,
      typicalProjects:
        srv.benefits && srv.benefits.length > 0 ? srv.benefits : matchedPreset.typicalProjects,
      technologies:
        srv.technologies && srv.technologies.length > 0
          ? srv.technologies
          : matchedPreset.technologies,
      inquireSubject: srv.name || matchedPreset.inquireSubject,
      ctaText: srv.ctaText || undefined,
      ctaUrl: srv.ctaUrl || undefined,
    } as DisciplineConfig & { ctaText?: string; ctaUrl?: string };
  });
}

export default function ServicesStoryline({ services, content }: ServicesStorylineProps) {
  const disciplines = mapServicesToDisciplines(services);

  return (
    <PourSection id="capabilities" className="py-24 bg-white dark:bg-[#070d18] text-slate-900 dark:text-slate-100 font-geist border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Section Intro */}
        <div className="pour-head max-w-3xl mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            {content?.capabilitiesBadge || "Technical Disciplines"}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4">
            {content?.capabilitiesTitle || "Our Core Engineering Capabilities"}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {content?.capabilitiesSubtitle ||
              "Every capability is organized around business outcomes: what problems we solve, the concrete systems we build, representative project scopes, and the technology stacks that substantiate our work."}
          </p>
        </div>

        {/* Dynamic Capability Blocks */}
        <div className="space-y-16">
          {disciplines.map((disc) => {
            const Icon = disc.icon;
            const VectorScene = disc.Vector;
            const typedDisc = disc as DisciplineConfig & { ctaText?: string; ctaUrl?: string };
            return (
              <div
                key={disc.id}
                id={disc.anchorId}
                className="pour-item group scroll-mt-28 rounded-3xl bg-slate-50/80 dark:bg-[#0c1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 lg:p-12 shadow-sm transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700 overflow-hidden relative"
              >
                {/* Interactive Vector Split Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-200/80 dark:border-slate-800/80 pb-8 mb-8">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${disc.accentBg} ${disc.accentBorder} border flex items-center justify-center shrink-0`}>
                        <Icon className={`w-6 h-6 ${disc.accentColor}`} />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase block mb-1">
                          {disc.badge}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                          {disc.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-base text-slate-600 dark:text-slate-300 font-medium max-w-2xl leading-relaxed">
                      {disc.tagline}
                    </p>

                    <div className="pt-1">
                      <Link
                        href={typedDisc.ctaUrl || `/contact?subject=${encodeURIComponent(disc.inquireSubject)}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-all shadow-sm active:scale-95"
                      >
                        {typedDisc.ctaText || `Discuss ${disc.title.split(' ')[0]} Scope`}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Interactive Flat Vector Graphic */}
                  <div className="pour-media lg:col-span-5 flex justify-center">
                    <VectorScene className="w-full max-w-[360px]" />
                  </div>
                </div>

                {/* 4 Questions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Q1: What We Solve */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                        <HelpCircle className="w-4 h-4 text-amber-500" />
                        <span>What We Solve</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                        {disc.whatWeSolve}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-medium text-slate-400">
                      Eliminates operational drag
                    </div>
                  </div>

                  {/* Q2: What We Build */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                      <Wrench className={`w-4 h-4 ${disc.accentColor}`} />
                      <span>What We Build</span>
                    </div>
                    <div className="space-y-2">
                      {disc.whatWeBuild.map((item, iIdx) => (
                        <div key={iIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          <CheckCircle2 className={`w-3.5 h-3.5 ${disc.accentColor} shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Q3: Typical Projects */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                      <Briefcase className="w-4 h-4 text-indigo-500" />
                      <span>Typical Projects</span>
                    </div>
                    <div className="space-y-2">
                      {disc.typicalProjects.map((proj, pIdx) => (
                        <div key={pIdx} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 text-xs text-slate-700 dark:text-slate-300 font-medium">
                          {proj}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Q4: Technologies (Evidence) */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#070e1b] border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3 text-xs font-mono uppercase tracking-wider font-bold text-slate-500">
                        <Code2 className="w-4 h-4 text-emerald-500" />
                        <span>Core Tech Stack</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-normal">
                        Industry-standard production frameworks & engines:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {disc.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-700 dark:text-slate-300 font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(`Explore ${disc.title}`)}`}
                        className={`text-xs font-bold ${disc.accentColor} inline-flex items-center gap-1 hover:underline`}
                      >
                        Explore {disc.title.split(' ')[0]} Engineering →
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </PourSection>
  );
}
