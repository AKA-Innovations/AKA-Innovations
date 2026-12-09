import "server-only";

import { db } from "@/lib/db";

/**
 * Read helpers for published CMS content used by the public website.
 * Everything here filters to status = PUBLISHED, and gracefully falls back
 * if the database server is temporarily unreachable (e.g., offline dev or paused Neon branch).
 */

async function withDbFallback<T>(query: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await query();
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[cms] Database unreachable, using fallback data:", (err as Error)?.message?.split("\n")[0]);
    }
    return fallback;
  }
}

const FALLBACK_SERVICES = [
  {
    id: "fallback-srv-1",
    name: "AI & Machine Learning Engineering",
    slug: "ai-machine-learning-engineering",
    icon: "Cpu",
    shortDescription: "Turn raw organizational data into continuous predictive intelligence.",
    detailedDescription: "We design, train, and deploy production-grade machine learning pipelines, natural language models, and computer vision systems integrated into core business workflows.",
    features: ["Predictive modeling & real-time inference pipelines", "LLM fine-tuning, RAG architectures & Agentic AI workflows", "Computer vision & automated document parsing"],
    technologies: ["PyTorch", "TensorFlow", "FastAPI", "vLLM", "Ray", "Docker"],
    benefits: ["Sub-100ms inference latency", "Automated continuous re-training"],
    pricing: "Custom Enterprise Retainer / Project Scope",
    ctaText: "Inquire about AI & Machine Learning",
    ctaUrl: "/contact?subject=AI-Engineering",
    order: 0,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-srv-2",
    name: "Cloud-Native Web & Microservices",
    slug: "cloud-native-web-microservices",
    icon: "Globe",
    shortDescription: "High-availability, event-driven web applications engineered for sustained load.",
    detailedDescription: "We architect distributed microservices, RESTful and GraphQL API ecosystems, and serverless backends optimized for reliability and predictable latency.",
    features: ["Full-stack Next.js, React, Node.js & Go microservices", "Event-driven Kafka & RabbitMQ messaging backbones"],
    technologies: ["Next.js", "React", "Node.js", "Go", "PostgreSQL", "Kafka", "Kubernetes"],
    benefits: ["Modular fault-isolated deployments", "Horizontal scaling under load"],
    pricing: "Fixed Sprint / Milestone Based",
    ctaText: "Inquire about Cloud & Web",
    ctaUrl: "/contact?subject=Cloud-Web-Engineering",
    order: 1,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-srv-3",
    name: "Mobile Apps & IoT Telemetry",
    slug: "mobile-apps-iot-telemetry",
    icon: "Smartphone",
    shortDescription: "Cross-platform mobile applications paired with real-time sensor streams.",
    detailedDescription: "We build native iOS, Android, and React Native mobile applications engineered for offline resilience, background telemetry sync, and instant push notification delivery.",
    features: ["Native iOS (Swift), Android (Kotlin) & React Native apps", "Bluetooth LE & IoT hardware sensor data telemetry"],
    technologies: ["React Native", "Swift", "Kotlin", "Bluetooth LE", "MQTT", "WebSockets"],
    benefits: ["Seamless offline mode with sync reconciliation"],
    pricing: "App Build Milestone",
    ctaText: "Inquire about Mobile & IoT",
    ctaUrl: "/contact?subject=Mobile-Apps-IoT",
    order: 2,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-srv-4",
    name: "Enterprise SaaS & Custom ERPs",
    slug: "enterprise-saas-custom-erps",
    icon: "Layers",
    shortDescription: "Unified business operating systems built for complex multi-tenant environments.",
    detailedDescription: "We build custom ERP software, multi-tenant B2B SaaS platforms, and enterprise ledger systems equipped with granular RBAC access controls and automated workflow engines.",
    features: ["Multi-tenant SaaS database isolation architecture", "Role-Based Access Control (RBAC) & immutable audit logging"],
    technologies: ["PostgreSQL", "Prisma", "Next.js", "TypeScript", "Tailwind CSS", "Redis"],
    benefits: ["14-step workflows collapsed into 1 click"],
    pricing: "Enterprise License / Custom Setup",
    ctaText: "Inquire about Custom ERP",
    ctaUrl: "/contact?subject=Enterprise-ERP",
    order: 3,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-srv-5",
    name: "UI/UX Systems & Interaction Design",
    slug: "ui-ux-systems-interaction-design",
    icon: "Layers",
    shortDescription: "Design systems and interface architectures grounded in usability science.",
    detailedDescription: "We design high-craft digital experiences, scalable Figma design tokens, interactive micro-animations, and accessible component libraries.",
    features: ["Scalable Design Tokens & Component Libraries", "WCAG 2.1 AA Accessibility & contrast verification"],
    technologies: ["Figma", "Tailwind CSS", "Framer Motion", "Storybook"],
    benefits: ["Reduced cognitive load & training time"],
    pricing: "Design Sprint / Token Package",
    ctaText: "Inquire about UI/UX Design",
    ctaUrl: "/contact?subject=UI-UX-Design",
    order: 4,
    featured: false,
    status: "PUBLISHED",
  },
];

const FALLBACK_PROJECTS = [
  {
    id: "fallback-proj-1",
    name: "AKA Agentic School ERP",
    slug: "agentic-school-erp",
    shortDescription: "Category-defining education OS unifying classic dashboards with natural-language AI agent execution.",
    detailedDescription: "AKA Innovations Agentic School ERP eliminates administrative bloat, collapsing 14-step manual coordination tasks into single conversational commands.",
    industry: "Education Technology",
    category: { name: "School ERP & AI" },
    challenges: "Schools deal with strict board rules (CBSE/ICSE), classroom capacity limits, and teacher fatigue.",
    solution: "Autonomous Agent Workforce providing Teacher, Principal, and Accounts AI agents that execute actions in seconds.",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "LangChain", "GSAP"],
    order: 0,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-proj-2",
    name: "Smart Attendance & Biometric Management",
    slug: "attendance-management",
    shortDescription: "Real-time RFID, face recognition, and biometric attendance engine with instant parent WhatsApp notifications.",
    detailedDescription: "Streamlines morning classroom check-ins, bus boarding tracking, and staff duty logs with automated absence alerts.",
    industry: "Education Technology",
    category: { name: "School ERP & AI" },
    challenges: "Handling 2,000 students entering simultaneously through school gates within 15 minutes.",
    solution: "Distributed edge RFID readers buffering to Kafka with automated queue dispatch.",
    technologies: ["RFID", "BLE", "PostgreSQL", "WhatsApp API"],
    order: 1,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-proj-3",
    name: "Examination & Automated Timetable Controller",
    slug: "examination-management",
    shortDescription: "Constraint-satisfaction AI solver resolving teacher invigilation, room conflicts, and exam schedules.",
    detailedDescription: "Converts complex CBSE/ICSE board rules into relational constraints and solves multi-grade exam schedules automatically.",
    industry: "Education Technology",
    category: { name: "School ERP & AI" },
    challenges: "Managing thousands of permutations between subjects, classrooms, and invigilator restrictions.",
    solution: "Proprietary heuristic constraint solver integrated directly into the web dashboard.",
    technologies: ["Constraint Solver", "Python", "Node.js", "PostgreSQL"],
    order: 2,
    featured: true,
    status: "PUBLISHED",
  },
];

const FALLBACK_TEAM = [
  {
    id: "fallback-team-1",
    fullName: "Aditya Kumar",
    slug: "aditya-kumar",
    role: "Co-Founder & Operations Lead",
    shortDescription: "Leads product delivery, client scoping, and operational workflows across custom builds and School OS.",
    bio: "Leads product delivery, client scoping, and operational workflows across custom software engagements, Farm Mitra field rollouts, and School Operating System deployments.",
    linkedinUrl: "https://www.linkedin.com/in/aditya-kumar-010823227/",
    order: 0,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-team-2",
    fullName: "Karan Gangwar",
    slug: "karan-gangwar",
    role: "Co-Founder & Product Engineer",
    shortDescription: "Full-stack product engineering across Next.js web platforms, Farm Mitra mobile UI, and admin consoles.",
    bio: "Designs and ships full-stack web applications, React Native mobile apps (including Farm Mitra), and role-based operational dashboards for custom client and internal products.",
    linkedinUrl: "https://www.linkedin.com/in/karan-gangwar-59aa8b225/",
    order: 1,
    featured: true,
    status: "PUBLISHED",
  },
  {
    id: "fallback-team-3",
    fullName: "Ayush Sahu",
    slug: "ayush-sahu",
    role: "Co-Founder & Tech Lead",
    shortDescription: "Architects backend APIs, offline-sync data pipelines, and cloud infrastructure for AKA Innovations.",
    bio: "Architects backend APIs, PostgreSQL schemas, offline-first sync pipelines (Farm Mitra), and cloud deployments across School OS, Health Connect, and custom SaaS platforms.",
    linkedinUrl: "https://www.linkedin.com/in/ayush-sahu-62b788225/",
    order: 2,
    featured: true,
    status: "PUBLISHED",
  },
];

const FALLBACK_PROCESS_STEPS = [
  {
    id: "fallback-step-1",
    number: 1,
    title: "Discovery & Architectural Audit",
    description: "We analyze your existing workflows, database bottlenecks, and define target deliverables with rigorous engineering specifications.",
    icon: "MessageSquareText",
    order: 0,
    status: "PUBLISHED",
  },
  {
    id: "fallback-step-2",
    number: 2,
    title: "Agentic AI & System Engineering",
    description: "Our team builds high-throughput microservices, AI pipelines, and interactive UI systems grounded in responsive interaction physics.",
    icon: "PenTool",
    order: 1,
    status: "PUBLISHED",
  },
  {
    id: "fallback-step-3",
    number: 3,
    title: "Quality Assurance & Stress Testing",
    description: "Rigorous load testing, security reviews, and accessibility checks built into automated release pipelines.",
    icon: "Rocket",
    order: 2,
    status: "PUBLISHED",
  },
  {
    id: "fallback-step-4",
    number: 4,
    title: "Deployment & Continuous Evolution",
    description: "Zero-downtime deployment, automated CI/CD pipelines, and real-time observability telemetry to keep your systems peak-performing.",
    icon: "TrendingUp",
    order: 3,
    status: "PUBLISHED",
  },
];

export function getHomeMetrics() {
  return withDbFallback(
    () =>
      db.homeMetric.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { order: "asc" },
      }),
    [] as Awaited<ReturnType<typeof db.homeMetric.findMany>>
  );
}

export function getPublishedServices() {
  return withDbFallback(
    () =>
      db.service.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ featured: "desc" }, { order: "asc" }],
      }),
    FALLBACK_SERVICES as unknown as Awaited<ReturnType<typeof db.service.findMany>>
  );
}

export function getServiceBySlug(slug: string, preview = false) {
  return withDbFallback(
    () =>
      db.service.findFirst({
        where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
      }),
    null
  );
}

export function getFeaturedProjects(take = 3) {
  return withDbFallback(
    () =>
      db.project.findMany({
        where: { status: "PUBLISHED", featured: true },
        orderBy: { order: "asc" },
        include: { category: true },
        take,
      }),
    FALLBACK_PROJECTS.slice(0, take) as unknown as Awaited<
      ReturnType<typeof db.project.findMany<{ include: { category: true } }>>
    >
  );
}

export function getPublishedProjects() {
  return withDbFallback(
    () =>
      db.project.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ featured: "desc" }, { order: "asc" }],
        include: { category: true },
      }),
    FALLBACK_PROJECTS as unknown as Awaited<
      ReturnType<typeof db.project.findMany<{ include: { category: true } }>>
    >
  );
}

export function getProjectBySlug(slug: string, preview = false) {
  return withDbFallback(
    () =>
      db.project.findFirst({
        where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
        include: {
          category: true,
          images: { orderBy: { order: "asc" } },
          teamMembers: {
            where: preview ? {} : { teamMember: { status: "PUBLISHED" } },
            include: { teamMember: true },
          },
        },
      }),
    null
  );
}

export function getProjectCategories() {
  return withDbFallback(
    () => db.projectCategory.findMany({ orderBy: { order: "asc" } }),
    [] as Awaited<ReturnType<typeof db.projectCategory.findMany>>
  );
}

export function getPublishedTeam() {
  return withDbFallback(
    () =>
      db.teamMember.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ featured: "desc" }, { order: "asc" }],
      }),
    FALLBACK_TEAM as unknown as Awaited<ReturnType<typeof db.teamMember.findMany>>
  );
}

export function getTeamMemberBySlug(slug: string, preview = false) {
  return withDbFallback(
    () =>
      db.teamMember.findFirst({
        where: { slug, ...(preview ? {} : { status: "PUBLISHED" }) },
        include: {
          projects: {
            where: preview ? {} : { project: { status: "PUBLISHED" } },
            include: { project: true },
          },
        },
      }),
    null
  );
}

export function getPublishedProcessSteps() {
  return withDbFallback(
    () =>
      db.processStep.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { order: "asc" },
      }),
    FALLBACK_PROCESS_STEPS as unknown as Awaited<ReturnType<typeof db.processStep.findMany>>
  );
}

export function getFeaturedTestimonials(take = 6) {
  return withDbFallback(
    () =>
      db.testimonial.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ featured: "desc" }, { order: "asc" }],
        take,
      }),
    [] as Awaited<ReturnType<typeof db.testimonial.findMany>>
  );
}

export function getPublishedFaqs() {
  return withDbFallback(
    () =>
      db.fAQ.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { order: "asc" },
        include: { category: true },
      }),
    [] as Awaited<
      ReturnType<
        typeof db.fAQ.findMany<{ include: { category: true } }>
      >
    >
  );
}

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

const publishedPostWhere = () => ({
  status: "PUBLISHED" as const,
  OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
});

export function getPublishedPosts(opts?: { category?: string; take?: number }) {
  return withDbFallback(
    () =>
      db.blogPost.findMany({
        where: {
          ...publishedPostWhere(),
          ...(opts?.category ? { category: { slug: opts.category } } : {}),
        },
        orderBy: { publishedAt: "desc" },
        take: opts?.take,
        include: {
          category: true,
          author: { select: { name: true, image: true } },
          tags: true,
        },
      }),
    [] as Awaited<
      ReturnType<
        typeof db.blogPost.findMany<{
          include: {
            category: true;
            author: { select: { name: true; image: true } };
            tags: true;
          };
        }>
      >
    >
  );
}

export function getPostBySlug(slug: string, preview = false) {
  return withDbFallback(
    () =>
      db.blogPost.findFirst({
        where: preview ? { slug } : { slug, ...publishedPostWhere() },
        include: {
          category: true,
          author: { select: { name: true, image: true } },
          tags: true,
        },
      }),
    null
  );
}

export async function getRelatedPosts(
  postId: string,
  categoryId: string | null,
  tagIds: string[],
  take = 3,
) {
  const or = [
    ...(categoryId ? [{ categoryId }] : []),
    ...(tagIds.length ? [{ tags: { some: { id: { in: tagIds } } } }] : []),
  ];
  return withDbFallback(
    () =>
      db.blogPost.findMany({
        where: {
          ...publishedPostWhere(),
          id: { not: postId },
          ...(or.length ? { OR: or } : {}),
        },
        orderBy: { publishedAt: "desc" },
        take,
        include: { category: true },
      }),
    [] as Awaited<ReturnType<typeof db.blogPost.findMany<{ include: { category: true } }>>>
  );
}

export function getBlogCategories() {
  return withDbFallback(
    () => db.blogCategory.findMany({ orderBy: { name: "asc" } }),
    [] as Awaited<ReturnType<typeof db.blogCategory.findMany>>
  );
}

export {
  getSettingsSection as getSetting,
  getAllSettings as getSiteSettings,
} from "@/lib/settings";
