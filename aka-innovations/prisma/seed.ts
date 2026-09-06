import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

try {
  process.loadEnvFile();
} catch {
  // prisma db seed already injects env vars
}

const db = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  console.log("🚀 Seeding AKA Innovations CMS, CRM & Products into PostgreSQL...");

  // -------------------------------------------------------------------------
  // 1. Admin user
  // -------------------------------------------------------------------------
  const email = (process.env.ADMIN_EMAIL ?? "admin@akainnovations.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "Admin123!";

  const admin = await db.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "AKA Innovations Admin",
      role: "ADMIN",
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  console.log(`✔ Admin user verified: ${admin.email}`);

  // -------------------------------------------------------------------------
  // 2. Project / Solution Categories
  // -------------------------------------------------------------------------
  const categories = [
    "School ERP & AI",
    "Enterprise Software",
    "Digital Engineering",
    "Product Health & Audits",
  ];
  const catMap = new Map<string, string>();
  for (const [i, name] of categories.entries()) {
    const slug = slugify(name);
    const cat = await db.projectCategory.upsert({
      where: { slug },
      update: { order: i },
      create: { name, slug, order: i },
    });
    catMap.set(slug, cat.id);
  }
  console.log(`✔ ${categories.length} Solution Categories verified`);

  // -------------------------------------------------------------------------
  // 3. Services (from ServicesStoryline.tsx)
  // -------------------------------------------------------------------------
  const servicesData = [
    {
      name: "AI & Machine Learning Engineering",
      slug: "ai-machine-learning-engineering",
      icon: "Cpu",
      shortDescription: "Turn raw organizational data into continuous predictive intelligence.",
      detailedDescription: "We design, train, and deploy production-grade machine learning pipelines, natural language models, and computer vision systems integrated into core business workflows.",
      features: [
        "Predictive modeling & real-time inference pipelines",
        "LLM fine-tuning, RAG architectures & Agentic AI workflows",
        "Computer vision & automated document parsing",
        "Production MLOps lifecycle management & model monitoring",
      ],
      technologies: ["PyTorch", "TensorFlow", "FastAPI", "vLLM", "Ray", "Docker"],
      benefits: [
        "Sub-100ms inference latency",
        "Automated continuous re-training",
        "Zero data leakage privacy architecture",
      ],
      pricing: "Custom Enterprise Retainer / Project Scope",
      ctaText: "Inquire about AI & Machine Learning",
      ctaUrl: "/contact?subject=AI-Engineering",
      order: 0,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Cloud-Native Web & Microservices",
      slug: "cloud-native-web-microservices",
      icon: "Globe",
      shortDescription: "High-availability, event-driven web applications engineered for 99.99% uptime.",
      detailedDescription: "We architect distributed microservices, RESTful and GraphQL API ecosystems, and serverless backends optimized for extreme concurrency and low latency.",
      features: [
        "Full-stack Next.js, React, Node.js & Go microservices",
        "Event-driven Kafka & RabbitMQ messaging backbones",
        "Serverless & Kubernetes container orchestration",
        "Automated zero-downtime CI/CD deployment pipelines",
      ],
      technologies: ["Next.js", "React", "Node.js", "Go", "PostgreSQL", "Kafka", "Kubernetes"],
      benefits: [
        "99.99% Guaranteed SLA uptime",
        "Horizontal autoscaling during peaks",
        "Enterprise-grade SOC2 security compliance",
      ],
      pricing: "Fixed Sprint / Milestone Based",
      ctaText: "Inquire about Cloud & Web",
      ctaUrl: "/contact?subject=Cloud-Web-Engineering",
      order: 1,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Mobile Apps & IoT Telemetry",
      slug: "mobile-apps-iot-telemetry",
      icon: "Smartphone",
      shortDescription: "Cross-platform mobile applications paired with real-time sensor streams.",
      detailedDescription: "We build native iOS, Android, and React Native mobile applications engineered for offline resilience, background telemetry sync, and instant push notification delivery.",
      features: [
        "Native iOS (Swift), Android (Kotlin) & React Native apps",
        "Bluetooth LE & IoT hardware sensor data telemetry",
        "Offline-first SQLite sync engine for remote operation",
        "Biometric authentication & end-to-end payload encryption",
      ],
      technologies: ["React Native", "Swift", "Kotlin", "Bluetooth LE", "MQTT", "WebSockets"],
      benefits: [
        "Seamless offline mode with sync reconciliation",
        "Sub-150ms sensor push delivery",
        "Hardware certified BLE protocol integrations",
      ],
      pricing: "App Build Milestone",
      ctaText: "Inquire about Mobile & IoT",
      ctaUrl: "/contact?subject=Mobile-Apps-IoT",
      order: 2,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Enterprise SaaS & Custom ERPs",
      slug: "enterprise-saas-custom-erps",
      icon: "Layers",
      shortDescription: "Unified business operating systems built for complex multi-tenant environments.",
      detailedDescription: "We build custom ERP software, multi-tenant B2B SaaS platforms, and enterprise ledger systems equipped with granular RBAC access controls and automated workflow engines.",
      features: [
        "Multi-tenant SaaS database isolation architecture",
        "Role-Based Access Control (RBAC) & immutable audit logging",
        "Automated financial ledger & billing subscription engine",
        "Custom ERP workflow builder & approval routing",
      ],
      technologies: ["PostgreSQL", "Prisma", "Next.js", "TypeScript", "Tailwind CSS", "Redis"],
      benefits: [
        "14-step workflows collapsed into 1 click",
        "Complete data isolation per school/enterprise tenant",
        "Bank-grade audit trails",
      ],
      pricing: "Enterprise License / Custom Setup",
      ctaText: "Inquire about Custom ERP",
      ctaUrl: "/contact?subject=Enterprise-ERP",
      order: 3,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "UI/UX Systems & Interaction Design",
      slug: "ui-ux-systems-interaction-design",
      icon: "Sparkles",
      shortDescription: "Design systems and interface architectures grounded in usability science.",
      detailedDescription: "We design high-craft digital experiences, scalable Figma design tokens, interactive micro-animations, and accessible component libraries that reduce cognitive load.",
      features: [
        "Scalable Design Tokens & Component Libraries in Figma & React",
        "Micro-animations & gesture-driven interaction physics",
        "WCAG 2.1 AAA Accessibility & contrast verification",
        "Usability testing, user journey mapping & wireframe prototypes",
      ],
      technologies: ["Figma", "Tailwind CSS", "Framer Motion", "Storybook", "WCAG 2.1"],
      benefits: [
        "Reduced cognitive load & training time",
        "Consistent brand craft across all portals",
        "Snappy <180ms spring feel and tactile touch",
      ],
      pricing: "Design Sprint / Token Package",
      ctaText: "Inquire about UI/UX Design",
      ctaUrl: "/contact?subject=UI-UX-Design",
      order: 4,
      featured: false,
      status: "PUBLISHED" as const,
    },
  ];

  for (const s of servicesData) {
    await db.service.upsert({
      where: { slug: s.slug },
      update: { ...s },
      create: { ...s },
    });
  }
  console.log(`✔ ${servicesData.length} Services seeded and published`);

  // -------------------------------------------------------------------------
  // 4. Products / ERP Solutions
  // -------------------------------------------------------------------------
  const erpCategoryId = catMap.get("school-erp-ai") || undefined;
  const productsData = [
    {
      name: "AKA Agentic School ERP",
      slug: "agentic-school-erp",
      shortDescription: "Category-defining education OS unifying classic dashboards with natural-language AI agent execution.",
      detailedDescription: "AKA Innovations Agentic School ERP eliminates administrative bloat, collapsing 14-step manual coordination tasks into single conversational commands.",
      client: "K-12 Schools & Institutions",
      industry: "Education Technology",
      categoryId: erpCategoryId,
      services: ["Enterprise SaaS", "Agentic AI", "Mobile Apps"],
      technologies: ["Next.js", "PostgreSQL", "Prisma", "LangChain", "Framer Motion"],
      objectives: "Eliminate manual timetable scheduling, attendance entry bottlenecks, and delayed fee collections.",
      challenges: "Schools deal with strict board rules (CBSE/ICSE), classroom capacity limits, and teacher fatigue.",
      solution: "Autonomous Agent Workforce providing Teacher, Principal, and Accounts AI agents that execute actions in seconds.",
      results: "98% reduction in timetable scheduling duration and instant WhatsApp parent updates.",
      metrics: [
        { label: "Timetable Generation", value: "85s" },
        { label: "Workflow Steps Saved", value: "93%" },
        { label: "Parent Engagement", value: "99.4%" },
      ],
      order: 0,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Smart Attendance & Biometric Management",
      slug: "attendance-management",
      shortDescription: "Real-time RFID, face recognition, and biometric attendance engine with instant parent WhatsApp notifications.",
      detailedDescription: "Streamlines morning classroom check-ins, bus boarding tracking, and staff duty logs with automated absence alerts.",
      client: "Springdale Public School",
      industry: "Education Technology",
      categoryId: erpCategoryId,
      services: ["IoT Telemetry", "Mobile Apps"],
      technologies: ["RFID", "BLE", "PostgreSQL", "WhatsApp API"],
      objectives: "Zero-latency student absence alerts to parents before school period begins.",
      challenges: "Handling 2,000 students entering simultaneously through school gates within 15 minutes.",
      solution: "Distributed edge RFID readers buffering to Kafka with automated queue dispatch.",
      results: "100% accurate morning attendance synced in under 3 minutes.",
      metrics: [
        { label: "Check-in Speed", value: "0.4s" },
        { label: "Absence Alert Delay", value: "<10s" },
      ],
      order: 1,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Examination & Automated Timetable Controller",
      slug: "examination-management",
      shortDescription: "Constraint-satisfaction AI solver resolving teacher invigilation, room conflicts, and exam schedules.",
      detailedDescription: "Converts complex CBSE/ICSE board rules into relational constraints and solves multi-grade exam schedules automatically.",
      client: "CBSE & ICSE Affiliated Schools",
      industry: "Education Technology",
      categoryId: erpCategoryId,
      services: ["AI & ML Engineering", "Algorithms"],
      technologies: ["Constraint Solver", "Python", "Node.js", "PostgreSQL"],
      objectives: "Conflict-free exam schedules with zero teacher overlap.",
      challenges: "Managing thousands of permutations between subjects, classrooms, and invigilator restrictions.",
      solution: "Proprietary heuristic constraint solver integrated directly into the web dashboard.",
      results: "Reduced scheduling timeframe from 10 days to under 85 seconds.",
      metrics: [
        { label: "Solve Time", value: "85 sec" },
        { label: "Conflict Rate", value: "0%" },
      ],
      order: 2,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "School Fee & Financial Ledger System",
      slug: "school-fee-management",
      shortDescription: "Automated fee installment tracking, payment gateway reconciliations, and digital receipt generation.",
      detailedDescription: "Gives school bursars complete control over fee concessions, late fee rules, sibling discounts, and real-time bank ledger sync.",
      client: "Independent Educational Trusts",
      industry: "Financial Software",
      categoryId: erpCategoryId,
      services: ["Enterprise SaaS", "Financial Engineering"],
      technologies: ["PostgreSQL", "Stripe", "Razorpay", "Next.js"],
      objectives: "Eliminate cash counter queues and manual reconciliation errors.",
      challenges: "Variable scholarship tiers, bus fee add-ons, and refund exceptions.",
      solution: "Double-entry accounting engine with automated WhatsApp payment links and instant GST invoices.",
      results: "94% on-time fee recovery within the first week of term.",
      metrics: [
        { label: "Recovery Rate", value: "94%" },
        { label: "Reconciliation Time", value: "Instant" },
      ],
      order: 3,
      featured: true,
      status: "PUBLISHED" as const,
    },
    {
      name: "Parent & Student Mobile Portal",
      slug: "parent-app",
      shortDescription: "Modern native mobile companion for homework feeds, bus tracking, fee payments, and teacher chat.",
      detailedDescription: "Available on iOS and Android with biometric login, offline caching, and real-time school circular broadcasts.",
      client: "Modern K-12 Academies",
      industry: "Mobile Applications",
      categoryId: erpCategoryId,
      services: ["Mobile Apps", "UI/UX Design"],
      technologies: ["React Native", "Expo", "Firebase", "WebSockets"],
      objectives: "Frictionless parent-teacher communication.",
      challenges: "Low internet connectivity on parents' devices in suburban routes.",
      solution: "Offline-first SQLite sync engine paired with push notifications.",
      results: "4.8/5 Star App Store rating across 15,000+ active parent accounts.",
      metrics: [
        { label: "App Rating", value: "4.8" },
        { label: "Active Users", value: "15k+" },
      ],
      order: 4,
      featured: false,
      status: "PUBLISHED" as const,
    },
    {
      name: "Principal & Director Oversight Command Center",
      slug: "principal-dashboard",
      shortDescription: "High-level analytics command center tracking fee inflows, syllabus completion, and teacher performance.",
      detailedDescription: "Empowers educational leaders with single-pane oversight, automated compliance reports, and predictive dropout warnings.",
      client: "School Boards & Management Councils",
      industry: "Executive Intelligence",
      categoryId: erpCategoryId,
      services: ["Analytics", "Enterprise SaaS"],
      technologies: ["Next.js", "Chart.js", "Tailwind CSS", "Prisma"],
      objectives: "Instant compliance oversight without waiting for weekly staff meetings.",
      challenges: "Disparate data silos across fees, academic grades, and library registers.",
      solution: "Unified real-time analytics warehouse aggregating all school metrics.",
      results: "100% board inspection readiness with 1-click audit reports.",
      metrics: [
        { label: "Audit Readiness", value: "100%" },
        { label: "Decision Velocity", value: "5x Faster" },
      ],
      order: 5,
      featured: false,
      status: "PUBLISHED" as const,
    },
  ];

  for (const p of productsData) {
    await db.project.upsert({
      where: { slug: p.slug },
      update: { ...p },
      create: { ...p },
    });
  }
  console.log(`✔ ${productsData.length} ERP Products seeded and published`);

  // -------------------------------------------------------------------------
  // 5. Blog Categories & Blog Posts (from mockData.ts)
  // -------------------------------------------------------------------------
  const blogCats = [
    { name: "Product Engineering", slug: "product-engineering" },
    { name: "School ERP", slug: "school-erp" },
    { name: "Health Connect", slug: "health-connect" },
  ];
  const bCatMap = new Map<string, string>();
  for (const bc of blogCats) {
    const row = await db.blogCategory.upsert({
      where: { slug: bc.slug },
      update: {},
      create: { name: bc.name, slug: bc.slug },
    });
    bCatMap.set(bc.name, row.id);
  }

  const postsData = [
    {
      title: "The Day the Servers Cried: A Startup's Journey to Product Health",
      slug: "the-day-servers-cried-startup-journey-product-health",
      excerpt: "At 2:14 AM, the API response latency reached 18.4 seconds. Read how early compromise code quicksands threaten scaling, and how Rohan & Abhishek refactored database constraints to lower CPU usage to 4%.",
      content: `### The 2:14 AM Crisis

Siddharth's phone did not buzz; it shrieked. It was 2:14 AM. In less than nine hours, he was scheduled to stand in front of three venture capital partners from Sequoia and Accel to demo his platform's real-time transactional dashboard.

He swiped open his screen to see a page of alerts: API latency was sitting at 18.4 seconds, CPU was pegged at a solid 100%, and database connection pools were exhausted.

### Diagnosing the Bottlenecks: A Technical Audit

Desperate, Siddharth dialed Rohan and Abhishek at AKA Innovations. Within minutes, the engineering team set up a tracing container on the production cluster. The profiling tools isolated three high-risk anomalies:

1. **N+1 Queries**: The billing dashboard fetched subscription lists, then did separate query calls for each user's history inside a React list map.
2. **Full Table Scans**: The system lacked indexes on foreign keys, forcing SQL to scan 500,000 logs sequentially.
3. **Connection Leaks**: API handlers did not close client pools on errors, letting zombie connections block active traffic.

> 💡 *Pause and Think*: Does your team monitor active database connection logs, or do you only find leaks when queries start failing during peaks?

### The Refactoring Strategy

AKA Innovations executed a critical database restructuring. Rohan refactored the fetch logic to execute pre-cached SQL joins, added compound indexing on transactional records, and integrated pool middleware to close zombie queries.

In under three hours, the platform CPU dropped to 4%, latencies stabilized at 62ms, and Siddharth's pitch went off without a hitch.`,
      featuredImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      categoryId: bCatMap.get("Product Engineering"),
      seoTitle: "Startup Product Health & Scaling Audit Guide | AKA Innovations",
      seoDescription: "Follow Siddharth's 2 AM scaling crash story. Learn how Rohan & Abhishek diagnosed N+1 queries, fixed SQL pools, and cut CPU usage to 4%.",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-07-14T02:14:00Z"),
    },
    {
      title: "Rethinking Ranks: How We Re-engineered Timetable Scheduling in CBSE Schools",
      slug: "rethinking-ranks-re-engineered-timetable-scheduling-cbse-schools",
      excerpt: "Principal Sharma spent 10 days balancing teacher workloads, classrooms, and board rules on paper. Discover how AKA Innovations' AI Agentic Solver resolves scheduling matrices in under 85 seconds.",
      content: `### The Annual Timetable Nightmare

Principal Sharma of Springdale Public School sat behind a desk covered in colored spreadsheets, eraser crumbs, and scheduling grids. It was late May, and the annual scheduling puzzle had begun.

Springdale has 1,200 students, 48 teachers, and CBSE guidelines that strictly govern student hours, classroom sizes, and teachers' maximum invigilation limits per week.

Every time Principal Sharma matched a chemistry teacher with Grade 10, a room conflict popped up elsewhere. Teachers complained of back-to-back lectures, coordinators had overlaps, and compliance checks failed. This manual coordination took up to ten days of coordination cycles each term.

### Enter AKA Innovations' Agentic Solver

To resolve this constraint matrix, we integrated a smart constraint satisfaction engine into the AKA School ERP. The admin simply types:

> *"Create exam schedule for Grade 9 to 12. Chemistry exams must be on Monday, no teacher can invigilate more than two slots per day, and resolve all classroom overlaps."*

The AI agent parsed these parameters, converted them into relational rules, and ran the constraint scheduler. In exactly **85 seconds**, the algorithm solved the entire matrix, created conflict-free rosters, and pushed clean dashboard maps to teacher and parent mobile feeds.`,
      featuredImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
      categoryId: bCatMap.get("School ERP"),
      seoTitle: "Automated CBSE School Timetable Solver | AKA Innovations",
      seoDescription: "Read Principal Sharma's timetable scheduling story. Learn how AKA Innovations' School ERP AI solver compiles conflict-free schedules in under 85 seconds.",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-07-12T10:00:00Z"),
    },
    {
      title: "Heartbeats on the Cloud: The Architecture Behind AI-Powered Remote Monitoring",
      slug: "heartbeats-cloud-architecture-ai-remote-monitoring",
      excerpt: "Telemetry systems stream 200 health datapoints per second. Find out how Health-Connect utilizes edge anomaly scoring filters to flag critical cardiac shifts and avoid alert fatigue.",
      content: `### The Storm of False Alarms

The cardiac ward at Metro General was deceptively quiet. On the central console, green lines rippled across monitors tracking thirty heart patients. But behind those screens was a storm of alert fatigue.

The hospital staff received over 400 alarm alerts per day—most caused by patients rolling over or sensors shifting. As a result, critical alerts were frequently missed.

Dr. Priya, the ward director, needed a telemetry system that could differentiate between a dislodged sensor lead and an actual cardiac event without adding lag to the data stream.

### The Health-Connect Telemetry Pipeline

When Metro General contracted AKA Innovations, we designed a high-throughput IoT pipeline using AWS Kinesis and Lambda. The heart of the platform is an edge anomaly filter. Instead of routing raw logs to the cloud, the sensor edge parses 200 data points per second locally.

When an anomaly matches a cardiac block (like Ventricular Tachycardia), the pipeline triggers a high-priority alert directly to Dr. Priya's mobile device, bypassing general alarm feeds.

When Mr. Kapoor's heart rhythm fluctuated, the system flagged the anomaly in **88ms**, allowing the medical team to administer aid before his heart went into arrest.`,
      featuredImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
      categoryId: bCatMap.get("Health Connect"),
      seoTitle: "B2B AI Remote Cardiac Monitoring Architecture | Health-Connect",
      seoDescription: "Discover how AKA Innovations' Health-Connect IoT platform uses edge anomaly filters and AWS Kinesis pipelines to process health metrics securely.",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-06-30T14:20:00Z"),
    },
  ];

  for (const post of postsData) {
    await db.blogPost.upsert({
      where: { slug: post.slug },
      update: { ...post },
      create: { ...post },
    });
  }
  console.log(`✔ ${postsData.length} Storytelling Blog Posts seeded and published`);

  // -------------------------------------------------------------------------
  // 6. Team Members
  // -------------------------------------------------------------------------
  const teamMembers = [
    {
      fullName: "Aditya Kumar",
      slug: "aditya-kumar",
      role: "Co-Founder & Operations Lead",
      shortDescription: "Experience scaling operational workflows for early-stage startups using agile methodologies.",
      bio: "Experience scaling operational workflows for early-stage startups using agile methodologies. Focused on resource optimization, client communication cycles, and ensuring project delivery milestones are met with precision. Background in cross-functional team coordination.",
      image: "/images/aditya.png",
      linkedinUrl: "https://www.linkedin.com/in/aditya-kumar-010823227/",
      yearsExperience: 5,
      skills: ["Agile Management", "Operations", "Resource Optimization", "Client Success"],
      featured: true,
      status: "PUBLISHED" as const,
      order: 0,
    },
    {
      fullName: "Karan Gangwar",
      slug: "karan-gangwar",
      role: "Co-Founder & Product Engineer",
      shortDescription: "Experience building full-stack web applications, scalable dashboards, and internal tools.",
      bio: "Experience building full-stack web applications, scalable dashboards, and internal tools across healthcare, SaaS, and public-sector platforms. Strong focus on system design, UI/UX clarity, and translating business requirements into reliable software.",
      image: "/images/karan.jpeg",
      linkedinUrl: "https://www.linkedin.com/in/karan-gangwar-59aa8b225/",
      yearsExperience: 5,
      skills: ["React", "Next.js", "Spring Boot", "AWS", "UI/UX Design"],
      featured: true,
      status: "PUBLISHED" as const,
      order: 1,
    },
    {
      fullName: "Ayush Sahu",
      slug: "ayush-sahu",
      role: "Co-Founder & Tech Lead",
      shortDescription: "Specialized in cloud-native architectures and backend scalability.",
      bio: "Specialized in cloud-native architectures and backend scalability. Experience designing secure API ecosystems and database schemas for data-intensive applications. Deep expertise in Next.js, Node.js environment, and verified security practices.",
      image: "/images/ayush.png",
      linkedinUrl: "https://www.linkedin.com/in/ayush-sahu-62b788225/",
      yearsExperience: 5,
      skills: ["Cloud Architecture", "Backend Engineering", "Next.js", "Node.js", "API Security"],
      featured: true,
      status: "PUBLISHED" as const,
      order: 2,
    },
    {
      fullName: "Abhishek K.",
      slug: "abhishek-k",
      role: "Principal Architect & Founder",
      shortDescription: "Specializing in distributed enterprise systems, constraint solvers, and Agentic AI architecture.",
      bio: "Over 15 years experience designing mission-critical education platforms, IoT telemetry pipelines, and high-performance SaaS backends.",
      yearsExperience: 15,
      skills: ["Agentic AI", "Distributed Systems", "PostgreSQL", "Next.js", "Cloud Architecture"],
      featured: true,
      status: "PUBLISHED" as const,
      order: 3,
    },
    {
      fullName: "Rohan S.",
      slug: "rohan-s",
      role: "Tech Lead",
      shortDescription: "Specializing in cloud systems design, database performance tuning, and API latency optimization.",
      bio: "Leads engineering squads at AKA Innovations focusing on sub-millisecond database indexing, container orchestration, and MLOps pipelines.",
      yearsExperience: 10,
      skills: ["PostgreSQL Tuning", "MLOps", "Kafka", "Kubernetes", "TypeScript"],
      featured: true,
      status: "PUBLISHED" as const,
      order: 4,
    },
  ];

  for (const tm of teamMembers) {
    await db.teamMember.upsert({
      where: { slug: tm.slug },
      update: { ...tm },
      create: { ...tm },
    });
  }
  console.log(`✔ ${teamMembers.length} Team members seeded and published`);

  // -------------------------------------------------------------------------
  // 7. Testimonials
  // -------------------------------------------------------------------------
  const testimonials = [
    {
      clientName: "Principal Sharma",
      company: "Springdale Public School",
      position: "Head of School",
      quote: "AKA Innovations' AI timetable scheduler turned 10 days of coordination chaos into an 85-second automated process. Truly transformative for our staff.",
      rating: 5,
      featured: true,
      order: 0,
      status: "PUBLISHED" as const,
    },
    {
      clientName: "Dr. Priya V.",
      company: "Metro General Healthcare",
      position: "Director of Cardiology",
      quote: "Their telemetry pipeline reduced alert fatigue drastically while maintaining sub-100ms anomaly response times. Exceptional engineering craft.",
      rating: 5,
      featured: true,
      order: 1,
      status: "PUBLISHED" as const,
    },
    {
      clientName: "Siddharth M.",
      company: "NexGen SaaS",
      position: "CTO & Co-Founder",
      quote: "When our database servers crashed at 2 AM before our venture pitch, AKA Innovations diagnosed and refactored our architecture in under 3 hours.",
      rating: 5,
      featured: true,
      order: 2,
      status: "PUBLISHED" as const,
    },
  ];

  for (const t of testimonials) {
    const existing = await db.testimonial.findFirst({ where: { clientName: t.clientName } });
    if (existing) {
      await db.testimonial.update({ where: { id: existing.id }, data: t });
    } else {
      await db.testimonial.create({ data: t });
    }
  }
  console.log(`✔ ${testimonials.length} Testimonials seeded and published`);

  // -------------------------------------------------------------------------
  // 8. FAQs
  // -------------------------------------------------------------------------
  const faqs = [
    {
      question: "What makes AKA Innovations School ERP different from traditional ERPs?",
      answer: "Unlike legacy school management tools that require 14-step manual forms, AKA Innovations unites classic administrative tables with autonomous Agentic AI that executes timetables, fee tracking, and compliance in plain English.",
      order: 0,
      status: "PUBLISHED" as const,
    },
    {
      question: "Can the ERP integrate with existing biometric and WhatsApp gateways?",
      answer: "Yes. Our platform provides native API endpoints, hardware biometric sync, and WhatsApp Business API integration for instant parent communications.",
      order: 1,
      status: "PUBLISHED" as const,
    },
    {
      question: "How does AKA Innovations ensure data security and compliance?",
      answer: "We enforce strict role-based access control (RBAC), immutable audit logging, end-to-end payload encryption, and human-in-the-loop approvals for sensitive modifications.",
      order: 2,
      status: "PUBLISHED" as const,
    },
    {
      question: "What engineering services do you provide besides School ERP?",
      answer: "We engineer AI/ML pipelines, cloud-native microservices, mobile apps with IoT telemetry, and conduct rigorous product health & database scalability audits.",
      order: 3,
      status: "PUBLISHED" as const,
    },
  ];

  for (const f of faqs) {
    const existing = await db.fAQ.findFirst({ where: { question: f.question } });
    if (existing) {
      await db.fAQ.update({ where: { id: existing.id }, data: f });
    } else {
      await db.fAQ.create({ data: f });
    }
  }
  console.log(`✔ ${faqs.length} FAQs seeded and published`);

  // -------------------------------------------------------------------------
  // 9. Process Steps
  // -------------------------------------------------------------------------
  const processSteps = [
    {
      number: 1,
      title: "Discovery & Architectural Audit",
      description: "We analyze your existing workflows, database bottlenecks, and define target deliverables with rigorous engineering specifications.",
      order: 0,
      status: "PUBLISHED" as const,
    },
    {
      number: 2,
      title: "Agentic AI & System Engineering",
      description: "Our team builds high-throughput microservices, AI pipelines, and interactive UI systems grounded in sub-200ms spring feel.",
      order: 1,
      status: "PUBLISHED" as const,
    },
    {
      number: 3,
      title: "Quality Assurance & Stress Testing",
      description: "Rigorous load testing, security audits, and WCAG accessibility verifications to guarantee 99.99% uptime resilience.",
      order: 2,
      status: "PUBLISHED" as const,
    },
    {
      number: 4,
      title: "Deployment & Continuous Evolution",
      description: "Zero-downtime deployment, automated CI/CD pipelines, and real-time observability telemetry to keep your systems peak-performing.",
      order: 3,
      status: "PUBLISHED" as const,
    },
  ];

  for (const ps of processSteps) {
    const existing = await db.processStep.findFirst({ where: { number: ps.number } });
    if (existing) {
      await db.processStep.update({ where: { id: existing.id }, data: ps });
    } else {
      await db.processStep.create({ data: ps });
    }
  }
  console.log(`✔ ${processSteps.length} Process Steps seeded and published`);

  // -------------------------------------------------------------------------
  // 10. Home Metrics
  // -------------------------------------------------------------------------
  const metrics = [
    { label: "Systems Deployed", value: "140", suffix: "+", order: 0, status: "PUBLISHED" as const },
    { label: "Active School Users", value: "25k", suffix: "+", order: 1, status: "PUBLISHED" as const },
    { label: "Timetable Generation", value: "85", suffix: "s", order: 2, status: "PUBLISHED" as const },
    { label: "Platform Uptime SLA", value: "99.99", suffix: "%", order: 3, status: "PUBLISHED" as const },
  ];

  for (const m of metrics) {
    const existing = await db.homeMetric.findFirst({ where: { label: m.label } });
    if (existing) {
      await db.homeMetric.update({ where: { id: existing.id }, data: m });
    } else {
      await db.homeMetric.create({ data: m });
    }
  }
  console.log(`✔ ${metrics.length} Home Metrics seeded and published`);

  console.log("🎉 Seeding completed successfully! All CMS entities are populated.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
