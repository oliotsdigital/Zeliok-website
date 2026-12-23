export interface ServiceCardData {
  id: string;
  badge: string;
  category:
    | "ai-automation"
    | "software-dev"
    | "enterprise-solutions"
    | "it-consulting"
    | "digital-growth"
    | "managed-it"
    | "zelioverse";
  title: string;
  subtitle: string;
  theme: "dark" | "light" | "space-black" | "silver";
  image?: string;
  visualType:
    | "agents"
    | "platforms"
    | "saas"
    | "workflows"
    | "infrastructure"
    | "zelioverse"
    | "enterprise"
    | "consulting"
    | "growth";
  flagship?: boolean;
  priorityLabel?: string;
  shortTag?: string;
  timelineBadge?: string;
  likes?: number;
  gradient?: string;
  routeHref?: string;
  problemSummary?: string;
  details: {
    tagline: string;
    description: string;
    capabilities: string[];
    techStack: string[];
    typicalTimeline: string;
    deliverables: string[];
  };
}

export interface ServiceCategory {
  id: string;
  num: string;
  shortTitle: string;
  fullTitle: string;
  tagline: string;
  flagship?: boolean;
  priority: "Very High" | "High" | "Medium" | "Build Progressively";
  icon: string;
  highlightItems: string[];
  allItems: string[];
  slug: string;
}

export interface ZelioverseProduct {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  icon: string;
  href: string;
}

export interface StoryHighlightItem {
  id: string;
  title: string;
  icon: string;
  metric: string;
  headline: string;
  detail: string;
  deliverable: string;
  href: string;
  serviceId?: string;
}

export interface ShowcaseReelItem {
  id: string;
  tag: string;
  title: string;
  challenge: string;
  outcome: string;
  metric: string;
  timeframe: string;
  gradient: string;
  href: string;
  serviceId?: string;
}

export const PROFILE_NOTES: string[] = [
  "Make intelligence operational ⚡️",
  "Zero-to-One AI & Software Infra 🎯",
  "Services-to-SaaS Flywheel 🚀",
  "Private VPC & 100% IP Ownership 🛡️",
];

export const ZELIOVERSE_PRODUCTS: ZelioverseProduct[] = [
  {
    id: "zelioforms",
    name: "ZelioForms",
    badge: "Conversational Forms",
    tagline: "Forms that adapt and think.",
    description:
      "Intelligent dynamic data capture that auto-adapts questions based on user responses and triggers live backend workflows.",
    icon: "file-text",
    href: "/products/zelioforms",
  },
  {
    id: "zeliosite",
    name: "ZelioSite",
    badge: "AI Web Builder",
    tagline: "High-performance digital publishing.",
    description:
      "Assemble and publish blazing-fast web experiences optimized for conversion, SEO, and sub-second Core Web Vitals.",
    icon: "code",
    href: "/products/zeliosite",
  },
  {
    id: "zeliocms",
    name: "ZelioCMS",
    badge: "Headless Content API",
    tagline: "Structured content for any surface.",
    description:
      "Flexible headless CMS engine distributing omnichannel content across web apps, mobile apps, and agentic workflows.",
    icon: "database",
    href: "/products/zeliocms",
  },
  {
    id: "zeliocard",
    name: "ZelioCard",
    badge: "One-Page Sites",
    tagline: "Ultra-fast, responsive one-page sites for anything.",
    description:
      "Lightweight, responsive one-page site and digital card builder for portfolios, profiles, and quick product landing pages.",
    icon: "credit-card",
    href: "/products/zeliocard",
  },
];

export const CONTACT_INFO = {
  website: "https://zeliok.cloud/",
  websiteDisplay: "zeliok.cloud",
  email: "office.zeliok@gmail.com",
  phones: ["+91-7387598037", "+91-9022291538"],
  whatsappUrl: "https://wa.me/917387598037",
  clinicBrochurePath: "/docs/zeliok-clinic-growth-brochure.pdf",
};

export const BRAND_INFO = {
  name: "ZELIOK",
  handle: "zeliok.ai",
  acronym: "Zero-to-One Ecosystem for Logic, Intelligence & Operational Knowledge",
  tagline: "AI-FIRST DIGITAL TRANSFORMATION PARTNER",
  headline: "Technology that transforms how businesses operate.",
  description:
    "We help businesses modernize operations through custom software, AI-powered automation, enterprise technology implementation, and managed IT services.",
  capabilities: [
    "IT Consulting",
    "Software Engineering",
    "Artificial Intelligence",
    "Intelligent Automation",
    "Enterprise Solutions",
    "Digital Growth",
    "Managed IT",
    "SaaS Products",
  ],
  flagshipPillars: [
    "AI, Machine Learning & Automation",
    "Software & Application Development",
    "Enterprise Software & Business Solutions",
  ],
};

export const SERVICES_MEGA_MENU: ServiceCategory[] = [
  {
    id: "consulting",
    num: "01",
    shortTitle: "Consulting & Transformation",
    fullTitle: "IT Consulting & Digital Transformation",
    tagline: "Helping businesses make better technology decisions and modernize operations.",
    priority: "High",
    icon: "compass",
    slug: "/services#consulting",
    highlightItems: ["IT Consulting", "Digital Transformation", "Technology Strategy"],
    allItems: [
      "IT Consulting & Advisory",
      "Digital Transformation Strategy",
      "Technology Roadmap Development",
      "Business Process Optimization",
      "IT Architecture & Consulting",
      "Technology Assessment",
      "Digitalization Strategy",
    ],
  },
  {
    id: "software",
    num: "02",
    shortTitle: "Software Development",
    fullTitle: "Software & Application Development",
    tagline: "Building custom digital products and applications around business requirements.",
    flagship: true,
    priority: "Very High",
    icon: "code",
    slug: "/services#software",
    highlightItems: ["Custom Software", "Web Applications", "Mobile Applications"],
    allItems: [
      "Custom Software Development",
      "Web Application Development",
      "Mobile App Development",
      "Website Design & Development",
      "E-commerce Development",
      "API Development & Integration",
      "UI/UX Design",
      "Legacy Application Modernization",
    ],
  },
  {
    id: "ai-automation",
    num: "03",
    shortTitle: "AI & Automation",
    fullTitle: "AI, Machine Learning & Automation",
    tagline: "Making businesses intelligent, automated and AI-powered.",
    flagship: true,
    priority: "Very High",
    icon: "sparkles",
    slug: "/services#ai-automation",
    highlightItems: ["AI Agents", "AI Chatbots", "Workflow Automation"],
    allItems: [
      "AI Agent Development",
      "AI Chatbot Development",
      "AI Knowledge Assistants",
      "Business Process Automation",
      "AI Workflow Automation",
      "Machine Learning Solutions",
      "Generative AI Applications",
      "Retrieval-Augmented Generation (RAG)",
      "Intelligent Document Processing",
      "AI Integration & Deployment",
    ],
  },
  {
    id: "enterprise",
    num: "04",
    shortTitle: "Enterprise Solutions",
    fullTitle: "Enterprise Software & Business Solutions",
    tagline: "Implementing and connecting technology systems that power business operations.",
    flagship: true,
    priority: "Very High",
    icon: "building",
    slug: "/services#enterprise",
    highlightItems: ["CRM Implementation", "ERP Solutions", "System Integration"],
    allItems: [
      "CRM Implementation",
      "ERP Implementation",
      "HRMS & Workforce Management",
      "Inventory & Operations Management",
      "Appointment & Booking Systems",
      "Business Management Systems",
      "Enterprise Application Integration",
      "Custom Enterprise Platforms",
      "Workflow & Process Management",
    ],
  },
  {
    id: "growth",
    num: "05",
    shortTitle: "Digital Growth",
    fullTitle: "Digital Marketing & Growth",
    tagline: "Helping businesses build their digital presence and acquire customers.",
    priority: "Medium",
    icon: "trending-up",
    slug: "/services#growth",
    highlightItems: ["Digital Marketing", "SEO & Performance Marketing", "Brand & Web Experience"],
    allItems: [
      "Digital Marketing Strategy",
      "Search Engine Optimization (SEO)",
      "Performance Marketing",
      "Social Media Marketing",
      "Paid Advertising Management",
      "Content Marketing",
      "Website Conversion Optimization",
      "Marketing Automation",
      "Analytics & Reporting",
    ],
  },
  {
    id: "managed-it",
    num: "06",
    shortTitle: "Managed IT Services",
    fullTitle: "Managed IT & Cloud Services",
    tagline: "Keeping business technology secure, reliable and scalable.",
    priority: "Medium",
    icon: "shield",
    slug: "/services#managed-it",
    highlightItems: ["Cloud Management", "IT Infrastructure", "Application Support"],
    allItems: [
      "Managed IT Services",
      "Cloud Infrastructure Management",
      "Cloud Migration",
      "DevOps & CI/CD",
      "Server & Infrastructure Management",
      "Application Maintenance & Support",
      "Database Management",
      "IT Security & Monitoring",
      "Technical Support",
    ],
  },
  {
    id: "zelioverse",
    num: "07",
    shortTitle: "SaaS & Digital Products",
    fullTitle: "SaaS & Digital Products (Zelioverse)",
    tagline: "Ready-to-use and purpose-built technology solutions for modern businesses.",
    priority: "Build Progressively",
    icon: "layers",
    slug: "/products",
    highlightItems: ["Business SaaS Tools", "Custom Platforms", "Digital Business Tools"],
    allItems: [
      "ZelioForms: Conversational Dynamic Forms",
      "ZelioSite: High-Performance Web Engine",
      "ZelioCMS: Omnichannel Headless Content API",
      "ZelioCard: Responsive One-Page Sites & Profiles",
      "SaaS Product Development",
      "Custom SaaS Platforms",
      "Multi-Tenant Application Development",
      "Business Productivity Tools",
    ],
  },
];

export const CATEGORIES = [
  { id: "all", label: "All Solutions", icon: "sparkles" },
  { id: "ai-automation", label: "AI & Automation", icon: "bot", flagship: true },
  { id: "software-dev", label: "Software Engineering", icon: "code", flagship: true },
  { id: "enterprise-solutions", label: "Enterprise Systems", icon: "building", flagship: true },
  { id: "it-consulting", label: "IT Consulting", icon: "compass" },
  { id: "digital-growth", label: "Digital Growth", icon: "trending-up" },
  { id: "managed-it", label: "Managed IT & Cloud", icon: "shield" },
  { id: "zelioverse", label: "Zelioverse Suite", icon: "layers" },
];

export const HERO_SERVICE_CARDS: ServiceCardData[] = [
  {
    id: "ai-automation",
    badge: "PRIMARY MARKET ENTRY · FLAGSHIP",
    category: "ai-automation",
    flagship: true,
    priorityLabel: "Flagship Pillar",
    shortTag: "AI & AUTOMATION",
    timelineBadge: "2–4 Wks to Prod",
    likes: 418,
    gradient: "from-sky-600 via-blue-700 to-indigo-950",
    routeHref: "/agents",
    problemSummary:
      "Manual L1/L2 support triage, disconnected spreadsheets, and repetitive document extraction slowing down operations.",
    title: "AI that reasons. Workflows that execute.",
    subtitle:
      "Custom AI agents, intelligent chatbots, and autonomous workflows engineered to eliminate friction across business operations.",
    theme: "space-black",
    image: "/images/agents-hero.jpg",
    visualType: "agents",
    details: {
      tagline: "Move beyond simple chat into fully autonomous operational intelligence.",
      description:
        "As an AI-first transformation partner, we build goal-directed AI agent swarms and automated workflow pipelines that integrate deeply into your business stack. From tier-1 autonomous customer triage to multi-step invoice OCR and real-time ERP sync, our agents think, invoke tools, and execute with human-in-the-loop governance.",
      capabilities: [
        "AI Agent & Multi-Agent Swarm Orchestration",
        "AI Chatbot & Knowledge Assistant Development",
        "Business Process & Intelligent Workflow Automation",
        "Retrieval-Augmented Generation (RAG) over Enterprise Data",
        "Intelligent Document Processing (OCR + LLM Extraction)",
        "Zero-Data-Retention Compliance & Security Guardrails",
      ],
      techStack: ["LangChain", "LlamaIndex", "Claude Sonnet", "GPT-4o", "DeepSeek", "n8n", "Qdrant", "PostgreSQL"],
      typicalTimeline: "2 to 4 weeks from architecture to production",
      deliverables: [
        "Production-ready Autonomous AI Agent Service",
        "Enterprise Vector Index & Semantic Cache",
        "Automated Lead & Document Processing Pipelines",
        "Live Monitoring Dashboard & Full Runbooks",
      ],
    },
  },
  {
    id: "software-dev",
    badge: "FULL-STACK ENGINEERING · FLAGSHIP",
    category: "software-dev",
    flagship: true,
    priorityLabel: "Flagship Pillar",
    shortTag: "CUSTOM SOFTWARE",
    timelineBadge: "4–8 Wks MVP",
    likes: 512,
    gradient: "from-emerald-600 via-teal-800 to-slate-950",
    routeHref: "/software",
    problemSummary:
      "Off-the-shelf software falling short of unique business workflows while bloated dev cycles stall product launches.",
    title: "Custom software. Engineered with zero debt.",
    subtitle:
      "Modern web applications, high-performance mobile apps, and scalable SaaS platforms built around your exact business requirements.",
    theme: "dark",
    image: "/images/custom-saas.jpg",
    visualType: "saas",
    details: {
      tagline: "Transform unique business workflows into high-value software assets.",
      description:
        "When off-the-shelf software falls short, Zeliok's engineering team designs and delivers bespoke web applications, SaaS products, and internal enterprise tools powered by modern, cloud-native architectures.",
      capabilities: [
        "Custom Software & Web Application Development",
        "Cross-Platform iOS & Android Mobile Apps",
        "Multi-Tenant SaaS Architecture & Billing Engine",
        "High-Performance API Development & Integration",
        "Modern Responsive UI/UX Design with React & Tailwind",
        "Legacy Application Modernization & Cloud Refactoring",
      ],
      techStack: ["Next.js", "TypeScript", "Python / FastAPI", "Node.js", "PostgreSQL", "Docker", "AWS / GCP"],
      typicalTimeline: "4 to 8 weeks for MVP launch",
      deliverables: [
        "100% Intellectual Property & Source Code Transfer",
        "Automated CI/CD Deployment Pipelines",
        "Production Cloud Hosting & Database Setup",
        "Comprehensive API Documentation & Architecture Blueprints",
      ],
    },
  },
  {
    id: "enterprise-solutions",
    badge: "BUSINESS SYSTEMS · FLAGSHIP",
    category: "enterprise-solutions",
    flagship: true,
    priorityLabel: "Flagship Pillar",
    shortTag: "ENTERPRISE OPS",
    timelineBadge: "3–6 Wks Sync",
    likes: 389,
    gradient: "from-indigo-600 via-violet-800 to-slate-950",
    routeHref: "/services#enterprise",
    problemSummary:
      "Fragmented CRM, ERP, and HRMS tools creating operational silos between sales, finance, and fulfillment teams.",
    title: "Enterprise systems. Connected and automated.",
    subtitle:
      "End-to-end CRM implementation, ERP solutions, HRMS, and enterprise application integration connecting your core operations.",
    theme: "space-black",
    visualType: "enterprise",
    details: {
      tagline: "Eliminate operational silos across your front and back office.",
      description:
        "We implement, customize, and connect modern enterprise technology systems that power everyday operations. Whether configuring Salesforce, HubSpot, or custom ERP/HRMS portals, we ensure seamless data flow across departments.",
      capabilities: [
        "CRM Implementation (Salesforce, HubSpot, Zoho, Custom)",
        "ERP Implementation & Supply Chain Management",
        "HRMS & Workforce Operations Portals",
        "Inventory, Billing & Financial System Sync",
        "Enterprise Application Integration & Middleware APIs",
        "Role-Based Access Control & Compliance Audits",
      ],
      techStack: ["HubSpot", "Salesforce", "Odoo", "PostgreSQL", "Kafka", "REST / GraphQL", "Python"],
      typicalTimeline: "3 to 6 weeks depending on data volume",
      deliverables: [
        "Configured & customized enterprise system workspace",
        "Bi-directional data sync and migration scripts",
        "Role-based permission matrix & audit logs",
        "Staff onboarding workshops & SOP documentation",
      ],
    },
  },
  {
    id: "it-consulting",
    badge: "STRATEGY & ADVISORY",
    category: "it-consulting",
    shortTag: "IT STRATEGY",
    timelineBadge: "1–2 Wks Roadmap",
    likes: 295,
    gradient: "from-teal-600 via-emerald-800 to-slate-950",
    routeHref: "/services#consulting",
    problemSummary:
      "Leadership teams unsure where AI and modern architecture deliver real ROI versus redundant SaaS tool sprawl.",
    title: "Technology decisions. Backed by expert clarity.",
    subtitle:
      "Digital transformation roadmaps, technology assessments, and IT architecture advisory helping you modernize with confidence.",
    theme: "light",
    visualType: "consulting",
    details: {
      tagline: "Strategic clarity that eliminates wasteful IT spending.",
      description:
        "Most businesses struggle to identify where AI and modern technology provide true ROI versus hype. Our advisory team audits your operational bottlenecks, evaluates tool stacks, and delivers executable digitalization roadmaps.",
      capabilities: [
        "IT Consulting & Executive Technology Advisory",
        "Digital Transformation Strategy & Roadmap",
        "Business Process Optimization & Waste Reduction",
        "IT Architecture & Vendor Feasibility Audits",
        "Enterprise Cloud & AI Readiness Assessment",
        "Vendor Selection & Contract Cost Optimization",
      ],
      techStack: ["Enterprise Architecture", "Cloud Audits", "Process Mining", "SOC-2 Assessment"],
      typicalTimeline: "1 to 2 weeks for strategic roadmap",
      deliverables: [
        "Executive Digital Transformation Roadmap",
        "Technology Stack Audit & Cost-Optimization Report",
        "Architecture Blueprints for Implementation",
        "Bi-weekly Advisory Checkpoints",
      ],
    },
  },
  {
    id: "digital-growth",
    badge: "MARKETING & REVENUE",
    category: "digital-growth",
    shortTag: "DIGITAL GROWTH",
    timelineBadge: "30-Day Sprints",
    likes: 274,
    gradient: "from-blue-600 via-cyan-800 to-slate-950",
    routeHref: "/services#growth",
    problemSummary:
      "Slow digital experiences and untracked marketing channels leaking high-intent enterprise traffic.",
    title: "Digital presence. Engineered for conversion.",
    subtitle:
      "Data-driven SEO, performance marketing, content strategy, and conversion-optimized web experiences that drive measurable revenue.",
    theme: "silver",
    visualType: "growth",
    details: {
      tagline: "Turn web visitors into qualified enterprise revenue.",
      description:
        "Digital growth requires technical excellence and commercial insight. We design high-converting digital experiences, manage performance advertising channels, and build technical SEO foundations that rank and convert.",
      capabilities: [
        "Full-Funnel Digital Marketing Strategy",
        "Technical SEO & Content Authority Architecture",
        "Paid Search & Social Advertising Management",
        "Conversion Rate Optimization (CRO) & A/B Testing",
        "Marketing Automation & Lead Nurturing Workflows",
        "Multi-Touch Attribution Analytics & Dashboards",
      ],
      techStack: ["Google Analytics 4", "Semrush", "Meta Ads", "Google Ads", "HubSpot", "Segment"],
      typicalTimeline: "Continuous agile 30-day growth sprints",
      deliverables: [
        "Growth Strategy & Competitive Keyword Matrix",
        "Live Omnichannel Ad Campaigns & Creative Sets",
        "Executive ROI & Attribution Dashboard",
        "Conversion-Optimized Landing Page Frameworks",
      ],
    },
  },
  {
    id: "managed-it",
    badge: "CLOUD & RELIABILITY",
    category: "managed-it",
    shortTag: "CLOUD & DEVOPS",
    timelineBadge: "24/7 Managed SLA",
    likes: 231,
    gradient: "from-slate-600 via-zinc-800 to-neutral-950",
    routeHref: "/services#managed-it",
    problemSummary:
      "Fragile servers, unmonitored downtime, and sensitive enterprise data exposure on public AI endpoints.",
    title: "Resilient cloud infra. 24/7 peace of mind.",
    subtitle:
      "Cloud migration, DevOps CI/CD pipelines, 24/7 infrastructure monitoring, and private VPC hosting for complete data sovereignty.",
    theme: "dark",
    visualType: "infrastructure",
    details: {
      tagline: "High-availability cloud infrastructure with zero security compromise.",
      description:
        "We build, manage, and monitor dedicated cloud environments so your mission-critical applications run without interruption, data leaks, or unmonitored downtime.",
      capabilities: [
        "Managed Cloud Infrastructure (AWS, GCP, Azure)",
        "Zero-Downtime Cloud Migration & Database Sync",
        "Automated DevOps Pipelines & CI/CD Toolchains",
        "Server Health, Threat Detection & 24/7 Monitoring",
        "Private VPC Deployment for Sensitive Enterprise Data",
        "Disaster Recovery & Automated High-Frequency Backups",
      ],
      techStack: ["AWS", "Google Cloud", "Kubernetes", "Docker", "Terraform", "GitHub Actions", "Datadog"],
      typicalTimeline: "Ongoing managed SLA / 2-week migration setup",
      deliverables: [
        "Hardened Multi-Zone Cloud Architecture",
        "Automated CI/CD Delivery Pipeline",
        "24/7 Uptime & Security Telemetry Monitoring",
        "SLA Guarantee with Dedicated Escalation Channels",
      ],
    },
  },
  {
    id: "zelioverse",
    badge: "PROPRIETARY PRODUCTS",
    category: "zelioverse",
    shortTag: "ZELIOVERSE SUITE",
    timelineBadge: "Early Access Live",
    likes: 467,
    gradient: "from-fuchsia-600 via-purple-800 to-slate-950",
    routeHref: "/products",
    problemSummary:
      "Teams stitching together slow forms, bloated website builders, rigid CMS tools, and static bio pages.",
    title: "Beyond Services. Building next-generation software.",
    subtitle:
      "Discover Zelioverse — our expanding ecosystem of intelligent tools: ZelioForms, ZelioSite, ZelioCMS, and ZelioCard.",
    theme: "space-black",
    image: "/images/zelioverse.jpg",
    visualType: "zelioverse",
    details: {
      tagline: "The Services-to-SaaS flywheel in action.",
      description:
        "From our hands-on client implementations, we extract repeatable patterns and engineer world-class standalone products that democratize intelligent operations for businesses globally.",
      capabilities: [
        "ZelioForms: AI-assisted form builder with conversational logic",
        "ZelioSite: High-performance business web publishing engine",
        "ZelioCMS: Headless structured content platform with instant APIs",
        "ZelioCard: Lightweight responsive one-page site and digital card builder",
        "Unified Identity & Single Sign-On across all products",
      ],
      techStack: ["Next.js", "React", "Node.js", "Tailwind CSS", "PostgreSQL", "Cloudflare Edge"],
      typicalTimeline: "Available now in early access",
      deliverables: [
        "Early access workspace credentials",
        "Priority product roadmap voting",
        "Dedicated onboarding support",
      ],
    },
  },
];

// Extended 9-card Instagram grid combining all 7 core Hero Service Cards + 2 deep-dive specializations from existing pages (/solutions & /about)
export const GRID_SERVICE_POSTS: ServiceCardData[] = [
  ...HERO_SERVICE_CARDS,
  {
    id: "platform-onboarding",
    badge: "COMMERCIAL CAPABILITY · AI SETUP",
    category: "ai-automation",
    shortTag: "AI PLATFORM SETUP",
    timelineBadge: "3–7 Business Days",
    likes: 342,
    gradient: "from-amber-600 via-orange-800 to-slate-950",
    visualType: "platforms",
    routeHref: "/solutions",
    problemSummary:
      "Teams wanting immediate AI leverage without building custom models from scratch or leaking workspace data.",
    title: "Third-Party AI Platform Implementation & Onboarding.",
    subtitle:
      "Configure OpenAI, Anthropic Claude, Google Gemini, n8n Enterprise, and Make.com across your organization with security governance.",
    theme: "dark",
    details: {
      tagline: "Proven AI platforms configured, integrated, and adopted in days.",
      description:
        "Not every business needs to build models from scratch. Many of the highest-ROI operational wins come from configuring, integrating, and training your team on proven third-party AI platforms with centralized gateways and zero-data-retention controls.",
      capabilities: [
        "OpenAI Enterprise & Custom GPT Team Workspaces",
        "Anthropic Claude 200k Document & Analytical Setup",
        "Self-Hosted n8n Enterprise VPC Deployment",
        "Google Gemini & Vertex AI Workspace Integration",
        "Make.com & Zapier Webhook Fallback Pipelines",
        "Staff Onboarding Workshops & SOP Runbooks",
      ],
      techStack: ["OpenAI", "Anthropic Claude", "n8n", "Google Gemini", "Make.com", "Zapier"],
      typicalTimeline: "3 to 7 business days for platform rollout",
      deliverables: [
        "Configured & Secured Enterprise AI Workspaces",
        "Centralized API Key Gateway & Usage Telemetry",
        "Live Webhook & CRM Automation Flows",
        "Team Training & Governance Playbook",
      ],
    },
  },
  {
    id: "specialist-advisory",
    badge: "HUMAN EXPERTISE + AI SYSTEMS",
    category: "it-consulting",
    shortTag: "ARCHITECT ADVISORY",
    timelineBadge: "24h Scope Reply",
    likes: 319,
    gradient: "from-rose-600 via-pink-800 to-slate-950",
    image: "/images/specialist.jpg",
    visualType: "consulting",
    routeHref: "/about",
    problemSummary:
      "Organizations facing fragmented operations without a unified engineering and AI strategy partner.",
    title: "Zero-to-One AI Architecture & Specialist Pod.",
    subtitle:
      "Multidisciplinary ZELIOK architects guiding model selection, security audits, custom builds, and team enablement.",
    theme: "dark",
    details: {
      tagline: "We don't believe businesses should figure out AI alone.",
      description:
        "From initial discovery and bottleneck mapping to full-lifecycle engineering and 24/7 optimization, ZELIOK acts as your dedicated AI and software infrastructure partner — India-headquartered, global-first.",
      capabilities: [
        "1-on-1 Solutions Architect Scoping & Feasibility",
        "Interactive AI Solution Finder & Stack Evaluation",
        "Mutual NDA & Security Architecture Review",
        "Full-Lifecycle Discover → Strategize → Architect → Optimize",
        "Dedicated Engineering Pods & Ongoing Optimization",
        "100% Intellectual Property Transfer Guarantee",
      ],
      techStack: ["AI Readiness", "Private VPC", "LangGraph", "Next.js", "PostgreSQL", "SOC-2"],
      typicalTimeline: "24-hour initial architecture response",
      deliverables: [
        "Detailed Feasibility & Architecture Blueprint",
        "Fixed-Scope Sprint & Delivery Schedule",
        "Dedicated Architect & Engineering Channel",
        "Long-Term Optimization Roadmap",
      ],
    },
  },
];

export const STORY_HIGHLIGHTS: StoryHighlightItem[] = [
  {
    id: "hl-ai",
    title: "AI & Auto",
    icon: "bot",
    metric: "70% First-Contact Resolution",
    headline: "Autonomous AI Agents & Swarms",
    detail:
      "Goal-directed multi-agent systems and n8n/API workflows connected to Stripe, HubSpot, Salesforce, and PostgreSQL with human-in-the-loop guardrails.",
    deliverable: "2–4 Weeks to Production",
    href: "/agents",
    serviceId: "ai-automation",
  },
  {
    id: "hl-saas",
    title: "Software",
    icon: "code",
    metric: "100% IP & Code Transfer",
    headline: "Custom Web, Mobile & SaaS Engineering",
    detail:
      "Full-stack Next.js, TypeScript, Python/FastAPI, and multi-tenant SaaS platforms built with zero technical debt and automated CI/CD.",
    deliverable: "4–8 Weeks MVP Launch",
    href: "/software",
    serviceId: "software-dev",
  },
  {
    id: "hl-enterprise",
    title: "Enterprise",
    icon: "building",
    metric: "CRM · ERP · HRMS Sync",
    headline: "Connected Enterprise Business Systems",
    detail:
      "End-to-end Salesforce, HubSpot, Odoo, and custom ERP/HRMS implementations with bi-directional data pipelines and role-based access control.",
    deliverable: "3–6 Weeks Implementation",
    href: "/services#enterprise",
    serviceId: "enterprise-solutions",
  },
  {
    id: "hl-zelioverse",
    title: "Zelioverse",
    icon: "layers",
    metric: "4 Proprietary Products",
    headline: "ZelioForms · ZelioSite · ZelioCMS · ZelioCard",
    detail:
      "Our Services-to-SaaS product ecosystem turning proven client operational patterns into fast, reusable software platforms.",
    deliverable: "Early Access Live Now",
    href: "/products",
    serviceId: "zelioverse",
  },
  {
    id: "hl-platforms",
    title: "Platforms",
    icon: "plug",
    metric: "3–7 Business Days Setup",
    headline: "Third-Party AI Onboarding & Integration",
    detail:
      "Enterprise workspaces for OpenAI, Anthropic Claude, Google Gemini, self-hosted n8n, and Make.com configured with zero-data-retention policies.",
    deliverable: "Turnkey Team Onboarding",
    href: "/solutions",
    serviceId: "platform-onboarding",
  },
  {
    id: "hl-cloud",
    title: "Cloud & Trust",
    icon: "shield-check",
    metric: "Private VPC · Zero Leakage",
    headline: "Managed Cloud, DevOps & Data Sovereignty",
    detail:
      "Isolated VPC hosting, Kubernetes & Docker orchestration, 24/7 monitoring, and SOC-2 aligned security ensuring client data never trains public models.",
    deliverable: "24/7 Managed SLA",
    href: "/services#managed-it",
    serviceId: "managed-it",
  },
];

export const CURATED_OFFERINGS = [
  {
    id: "sol-sme-automation",
    tag: "PRIMARY MARKET ENTRY",
    title: "AI Automation for SMEs",
    description:
      "Eliminate manual data entry, streamline invoice parsing, and sync leads across CRM, Slack, and email 24/7 without extra headcount.",
    timeframe: "1 to 2 weeks",
    priceEstimate: "Turnkey Scope",
    icon: "workflow",
    flagship: true,
  },
  {
    id: "sol-chatbots-assistants",
    tag: "PRIMARY MARKET ENTRY",
    title: "AI Chatbots & Knowledge Assistants",
    description:
      "Deploy internal RAG assistants and customer-facing agents that answer inquiries accurately with verified citations from your docs.",
    timeframe: "1 to 3 weeks",
    priceEstimate: "Turnkey Scope",
    icon: "bot",
    flagship: true,
  },
  {
    id: "sol-custom-apps",
    tag: "PRIMARY MARKET ENTRY",
    title: "Custom Software & Web Applications",
    description:
      "Bespoke digital products and full-stack web/mobile applications built with modern frameworks and zero technical debt.",
    timeframe: "4 to 6 weeks",
    priceEstimate: "Full MVP",
    icon: "code",
    flagship: true,
  },
  {
    id: "sol-crm-automation",
    tag: "PRIMARY MARKET ENTRY",
    title: "CRM Implementation & Workflow Sync",
    description:
      "Setup, customize, and automate HubSpot, Salesforce, or custom ERP systems with real-time lead routing and automated sales follow-ups.",
    timeframe: "2 to 3 weeks",
    priceEstimate: "Turnkey Scope",
    icon: "building",
    flagship: true,
  },
];

export const SHOWCASE_REELS: ShowcaseReelItem[] = [
  {
    id: "reel-sme-automation",
    tag: "TURNKEY OFFERING 01 // SME AUTOMATION",
    title: "AI Automation for SMEs & Invoice IDP",
    challenge: "Manual data entry, messy PDFs, and disconnected CRM/Slack/email tools.",
    outcome: "99.4% IDP extraction accuracy with self-healing n8n & API pipelines running 24/7.",
    metric: "20+ Hrs / Wk Saved",
    timeframe: "1 to 2 weeks",
    gradient: "from-sky-900 via-slate-900 to-indigo-950",
    href: "/automation",
    serviceId: "ai-automation",
  },
  {
    id: "reel-chatbots-rag",
    tag: "TURNKEY OFFERING 02 // ENTERPRISE RAG",
    title: "AI Chatbots & Knowledge Assistants",
    challenge: "Employees & customers waiting hours for answers buried in SOPs and PDFs.",
    outcome: "70% first-contact resolution & sub-10s cited answers via Qdrant / pgvector RAG.",
    metric: "70% Auto-Resolution",
    timeframe: "1 to 3 weeks",
    gradient: "from-indigo-950 via-slate-900 to-violet-950",
    href: "/agents",
    serviceId: "ai-automation",
  },
  {
    id: "reel-custom-apps",
    tag: "TURNKEY OFFERING 03 // CUSTOM SAAS",
    title: "Custom Software & Multi-Tenant SaaS",
    challenge: "Founders blocked by off-the-shelf tool limits and slow legacy development.",
    outcome: "Production Next.js, FastAPI, Stripe & PostgreSQL MVP with 100% IP transfer.",
    metric: "100% Client IP",
    timeframe: "4 to 6 weeks",
    gradient: "from-emerald-950 via-slate-900 to-teal-950",
    href: "/software",
    serviceId: "software-dev",
  },
  {
    id: "reel-crm-sync",
    tag: "TURNKEY OFFERING 04 // ENTERPRISE SYNC",
    title: "CRM Implementation & Workflow Sync",
    challenge: "Sales and back-office data silos across Salesforce, HubSpot, and ERP.",
    outcome: "Real-time bidirectional lead enrichment, routing, and automated follow-ups.",
    metric: "Zero Data Silos",
    timeframe: "2 to 3 weeks",
    gradient: "from-amber-950 via-slate-900 to-orange-950",
    href: "/services#enterprise",
    serviceId: "enterprise-solutions",
  },
];

export const DIFFERENCE_ITEMS = [
  {
    id: "diff-ai-first",
    icon: "sparkles",
    badge: "AI-First Partner",
    title: "Built for the Intelligence Era",
    description:
      "We don't tack AI on as an afterthought. We engineer systems around foundation models, autonomous agents, and intelligent workflows from day zero.",
  },
  {
    id: "diff-full-lifecycle",
    icon: "refresh-cw",
    badge: "End-to-End Partner",
    title: "Full-Lifecycle Transformation",
    description:
      "From strategic IT consulting and technical architecture to custom software builds and 24/7 managed cloud support, we own the complete lifecycle.",
  },
  {
    id: "diff-sovereignty",
    icon: "shield-check",
    badge: "Enterprise Trust",
    title: "Data Sovereignty & Isolation",
    description:
      "Your proprietary business knowledge and client data are never used to train public models. We enforce private VPCs, SOC-2 controls, and zero data leakage.",
  },
  {
    id: "diff-flywheel",
    icon: "layers",
    badge: "Services-to-SaaS",
    title: "Scalable Long-Term Value",
    description:
      "Through our Zelioverse flywheel, client lessons evolve into battle-tested software modules that accelerate your future development tenfold.",
  },
];

export const SERVICES_TO_SAAS_FLYWHEEL = [
  {
    step: "01",
    title: "Real Problems",
    desc: "Deep hands-on client engagements uncover genuine operational friction.",
  },
  {
    step: "02",
    title: "Custom Fixes",
    desc: "We engineer immediate, working custom automations and workflows.",
  },
  {
    step: "03",
    title: "Find Patterns",
    desc: "We analyze recurring business needs across multiple enterprise deployments.",
  },
  {
    step: "04",
    title: "Build Products",
    desc: "Validated operational wins are engineered into modular SaaS platforms.",
  },
  {
    step: "05",
    title: "Scale Ecosystem",
    desc: "Shared infrastructure accelerates capabilities for all Zeliok clients.",
  },
];

export const ADOPTION_LIFECYCLE = [
  {
    step: "01",
    title: "Discover & Assess",
    desc: "We analyze your existing operations, evaluate technical feasibility, and isolate high-ROI AI opportunities.",
    deliverable: "AI Readiness & Feasibility Blueprint",
  },
  {
    step: "02",
    title: "Select & Architect",
    desc: "Tool-agnostic evaluation. We select the ideal combination of existing platforms and custom modules.",
    deliverable: "System Architecture & Security Spec",
  },
  {
    step: "03",
    title: "Deploy & Integrate",
    desc: "We configure workspaces, secure API connections, ingest proprietary data, and establish guardrails.",
    deliverable: "Live Production Implementation",
  },
  {
    step: "04",
    title: "Onboard & Scale",
    desc: "We train your workforce, document standard operating procedures, and monitor performance continuously.",
    deliverable: "Team Training & Runbook SOPs",
  },
];

export const INSIGHTS_ARTICLES = [
  {
    id: "ai-automation-smes",
    tag: "AI & Automation",
    title: "AI Automation for SMEs: How to Eliminate 20+ Hours of Weekly Operational Friction",
    summary:
      "A practical guide to implementing self-healing workflows, invoice OCR, and automated lead routing without massive engineering budgets.",
    readTime: "5 min read",
    date: "November 2026",
    featured: true,
  },
  {
    id: "services-to-saas",
    tag: "Software Engineering",
    title: "The Services-to-SaaS Flywheel: Turning Bespoke Client Solutions into Scalable Software",
    summary:
      "How modern technology firms extract repeatable product patterns from client deployments to engineer standalone SaaS tools like Zelioverse.",
    readTime: "7 min read",
    date: "November 2026",
    featured: true,
  },
  {
    id: "rag-vs-finetuning",
    tag: "Enterprise AI",
    title: "RAG vs Fine-Tuning: What Enterprise Technology Leaders Need to Know in 2026",
    summary:
      "Why retrieval-augmented generation over private vector databases wins on cost, accuracy, and data sovereignty for 90% of enterprise use cases.",
    readTime: "6 min read",
    date: "October 2026",
    featured: false,
  },
  {
    id: "crm-erp-integration",
    tag: "Enterprise Solutions",
    title: "Connecting CRM & ERP Systems: Overcoming Data Silos Between Sales and Operations",
    summary:
      "Best practices for implementing real-time event streaming and automated data reconciliation across Salesforce, HubSpot, and ERP backends.",
    readTime: "4 min read",
    date: "October 2026",
    featured: false,
  },
  {
    id: "it-consulting-roi",
    tag: "Digital Transformation",
    title: "Cutting Wasteful IT Spending: How to Run an Objective Technology Stack Audit",
    summary:
      "A framework for identifying redundant SaaS licenses, underutilized cloud infrastructure, and tool friction across distributed teams.",
    readTime: "5 min read",
    date: "September 2026",
    featured: false,
  },
  {
    id: "managed-cloud-security",
    tag: "Managed IT & Cloud",
    title: "Zero-Data-Leakage Architecture: Deploying Open-Source LLMs in Private VPCs",
    summary:
      "How healthcare and financial enterprises run models like DeepSeek and Llama on isolated infrastructure with SOC-2 governance.",
    readTime: "8 min read",
    date: "September 2026",
    featured: false,
  },
];

export const QUICK_LINKS = [
  "AI Automation for SMEs",
  "AI Chatbots & RAG",
  "Custom SaaS Development",
  "CRM & ERP Implementation",
  "Cloud Migration & DevOps",
  "ZelioForms Beta",
  "ZelioCard Beta",
  "Talk to a Technology Specialist",
];
