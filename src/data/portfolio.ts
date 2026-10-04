import { Project, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: "Ashish Suvarna",
  title: "Software Engineer · Product Builder · Product / UI/UX",
  location: "Navi Mumbai, India",
  timezone: "Asia/Kolkata",
  email: "ashishsuvarna23@gmail.com",
  emailMailto: "mailto:ashishsuvarna23@gmail.com",
  linkedin: "https://www.linkedin.com/in/a5shish/",
  github: "https://github.com/theashishsuvarna",
  portfolio: "https://ashishsuvarna.vercel.app/",
  deskRef: "https://ashish.devs.surf/",
  overview:
    "Software engineer and product builder combining full-stack development, AI workflows, and product design. Built products across fintech, creator economy, procurement, and community platforms with a focus on usable interfaces, automation, and end-to-end product execution.",
  status: "Available for work",
};

export const PROJECTS: Project[] = [
  {
    id: "revanta-ai",
    number: "01",
    name: "REVANTA AI",
    category: "Business Expansion & Market Redevelopment AI",
    shortCategory: "AI / Market Intelligence",
    year: "2026",
    description:
      "Designed AI-powered market analysis and localization workflows for cross-border expansion.",
    overview:
      "Revanta AI is an intelligent expansion engine engineered to evaluate international market vectors, regional consumer behaviors, and regulatory friction for businesses scaling into new territories.",
    problem:
      "Cross-border expansion traditionally depends on costly consulting retainers, fragmented regulatory documentation, and months of manual market research before any actionable strategy emerges.",
    solution:
      "Engineered automated data ingestion and localization pipelines that analyze market signals, assess regional compliance, and synthesize structured market expansion roadmaps in real time.",
    role: "Full-Stack Engineer & AI Workflow Architect",
    keyFeatures: [
      "Cross-Border Market Intelligence & consumer sentiment synthesis",
      "Automated Localization Workflows adapting product copy and pricing",
      "Regulatory Risk & Tariff vector evaluation across target jurisdictions",
      "Data analysis pipelines transforming unstructured signals into roadmaps",
    ],
    tech: ["AI Models", "Data Analysis", "Automation"],
    pillars: [
      {
        title: "Cross-Border Market Intelligence",
        description: "Automated analysis pipelines evaluate consumer signals, regional regulations, and localization vectors.",
      },
      {
        title: "Localization Workflows",
        description: "Adaptive content and regulatory alignment tailored for multi-region business redevelopment.",
      },
      {
        title: "Automated Ingestion",
        description: "Data analysis workflows transforming unstructured business indicators into expansion roadmaps.",
      },
    ],
    githubUrl: "https://github.com/theashishsuvarna/revantaai",
    liveUrl: "https://revantaai.vercel.app/",
    previewType: "revanta",
  },
  {
    id: "nexora",
    number: "02",
    name: "NEXORA",
    category: "AI-Powered Procurement OS",
    shortCategory: "AI Procurement OS",
    year: "2026",
    description:
      "Built procurement workflows for vendor onboarding, RFQs, POs and invoicing with an AI Copilot for quotation comparison, spend analytics, and recommendations.",
    overview:
      "Nexora streamlines enterprise procurement into an integrated operating system, combining rigorous RFQ lifecycle workflows with an AI Copilot that cross-analyzes supplier proposals.",
    problem:
      "Supply chain teams drown in manual PDF bid sheets, fragmented communication channels, delayed approvals, and unoptimized spending that leaks millions annually.",
    solution:
      "Built a unified Next.js + PostgreSQL platform handling end-to-end procurement with algorithmic bid comparison, automated invoice reconciliation, and proactive vendor spend recommendations.",
    role: "Full-Stack Developer & Product Designer",
    keyFeatures: [
      "End-to-End Procurement Lifecycle (Onboarding, RFQs, POs, Invoicing)",
      "AI Copilot for multi-vendor quote comparison and clause risk flags",
      "PostgreSQL spend analytics surfacing leakage and consolidation opportunities",
      "Vendor performance scoring based on historical lead times and SLA compliance",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    pillars: [
      {
        title: "End-to-End Procurement Lifecycle",
        description: "Structured workflows managing vendor onboarding, request for quotations (RFQs), purchase orders, and invoicing.",
      },
      {
        title: "AI Copilot Quotation Comparison",
        description: "Intelligent comparison of vendor bids analyzing unit costs, delivery lead-times, and contract clauses.",
      },
      {
        title: "Spend Analytics & Recommendations",
        description: "Relational data modeling in PostgreSQL surfacing procurement leakage and actionable vendor optimizations.",
      },
    ],
    githubUrl: "https://github.com/theashishsuvarna/Nexora-Procurement-OS",
    liveUrl: "https://osnexora.vercel.app/",
    previewType: "nexora",
  },
  {
    id: "aikya",
    number: "03",
    name: "AIKYA",
    category: "Organization Intelligence & Management SaaS",
    shortCategory: "Organization Intelligence",
    year: "2026",
    description:
      "Built an AI org-builder and simulator for reporting layers, role overlaps, and managerial bottlenecks, with natural-language org search and workforce planning.",
    overview:
      "AIKYA provides leadership with an interactive visual simulator and query engine to map reporting depth, detect operational bottlenecks, and plan team restructures without blind spots.",
    problem:
      "Growing companies frequently suffer from organizational bloat, redundant managerial sign-off chains, and opaque cross-functional role overlaps that slow execution speed.",
    solution:
      "Created an interactive organizational intelligence graph with real-time span-of-control calculations, prompt-based talent search, and workforce headcount impact simulation.",
    role: "Full-Stack Developer & AI Systems Builder",
    keyFeatures: [
      "Visual org-hierarchy tree simulator and reporting depth analysis",
      "Algorithmic role-overlap detector flagging duplicate responsibilities",
      "Natural-language org search for rapid skill and team discovery",
      "Scenario modeling for restructuring and head-count cost projections",
    ],
    tech: ["Next.js", "TypeScript", "AI Models"],
    pillars: [
      {
        title: "Org Simulator & Structural Mapping",
        description: "Interactive visual simulator identifying reporting depth, duplicate roles, and operational managerial bottlenecks.",
      },
      {
        title: "Natural-Language Org Search",
        description: "Prompt-driven team queries to locate cross-functional talent, span-of-control ratios, and departmental dependencies.",
      },
      {
        title: "Workforce Planning Engine",
        description: "Scenario modeling for team restructuring, growth planning, and head-count cost impact simulation.",
      },
    ],
    githubUrl: "https://github.com/theashishsuvarna/aikya",
    liveUrl: "https://aikyaos.vercel.app/",
    previewType: "aikya",
  },
  {
    id: "zerocap",
    number: "04",
    name: "ZERO CAP",
    category: "Trust-less Delivery Platform for Freelancers",
    shortCategory: "Payments / Creator Infrastructure",
    year: "2026",
    description:
      "Built secure pay-to-unlock delivery workflows with dynamic watermarking and UPI-based asset unlocking.",
    overview:
      "ZeroCap eliminates default risk for independent creative professionals and software freelancers by enforcing payment before high-resolution deliverables are unsealed.",
    problem:
      "Independent creators suffer from unpaid client balances after delivering raw assets, while traditional escrow services charge high commission fees and hold client funds for days.",
    solution:
      "Engineered an automated deliverable portal with client-preview watermarking that triggers instant, zero-escrow release upon verified UPI webhook confirmation.",
    role: "Web Developer & UI/UX Designer",
    keyFeatures: [
      "Dynamic visual and cryptographic watermarking on deliverable previews",
      "Instant UPI webhook reconciliation for real-time asset unlocking",
      "Zero middleman escrow fees with direct creator bank settlement",
      "Lossless, uncompressed master asset release upon verified payment",
    ],
    tech: ["Web Development", "Payments", "UPI"],
    pillars: [
      {
        title: "Dynamic Watermark Engine",
        description: "Automated cryptographic and visual watermarking preventing asset theft prior to transaction completion.",
      },
      {
        title: "Instant UPI Asset Unlocking",
        description: "Seamless webhook-driven payment verification instantly releasing pristine, uncompressed client deliverables.",
      },
      {
        title: "Zero-Escrow Freelance Security",
        description: "Eliminates payment default risk for independent creators without requiring middleman escrow holds.",
      },
    ],
    githubUrl: "https://github.com/theashishsuvarna/zerocap",
    liveUrl: "https://zerocap.vercel.app/",
    previewType: "zerocap",
  },
  {
    id: "bunkgo",
    number: "05",
    name: "BUNKGO",
    category: "Hyperlocal Event Discovery Platform",
    shortCategory: "Hyperlocal Events",
    year: "2026",
    description:
      "Built location/category discovery, responsive booking flows, and organizer analytics for community events.",
    overview:
      "BunkGo connects community members to local events, meetups, and gatherings through a frictionless, lightning-fast discovery and RSVP flow.",
    problem:
      "Mainstream ticketing portals are bloated with ads, service markups, and multi-step logins that lead to high bounce rates for casual neighborhood meetups.",
    solution:
      "Developed a mobile-first, lightweight discovery platform utilizing Next.js 16 and Tailwind v4, offering instant category filtering, QR ticket passes, and host dashboard metrics.",
    role: "Frontend Engineer & UI Designer",
    keyFeatures: [
      "Hyperlocal geospatial and category-based event discovery",
      "Ultra-low friction booking and instant QR pass generation",
      "Calendar integration and reminder syncing for attendees",
      "Host analytics showing RSVPs, ticket counts, and attendance rates",
    ],
    tech: ["Next.js 16", "TypeScript", "Tailwind v4", "shadcn/ui"],
    pillars: [
      {
        title: "Hyperlocal Category Discovery",
        description: "Fluid geospatial and interest-based event filtering tailored for local community meetups and happenings.",
      },
      {
        title: "Frictionless Booking & RSVP",
        description: "Mobile-first checkout flow with minimal steps, instant QR pass generation, and calendar syncing.",
      },
      {
        title: "Organizer Performance Analytics",
        description: "Real-time attendance tracking, conversion ratios, and demographic engagement insights for hosts.",
      },
    ],
    githubUrl: "https://github.com/theashishsuvarna/bunkgo",
    liveUrl: "https://bunkgo.vercel.app/",
    previewType: "bunkgo",
  },
  {
    id: "alexaaude",
    number: "06",
    name: "ALEXAAUDE",
    category: "AI / Family Operating System",
    shortCategory: "AI Family Operating System",
    year: "2026",
    description:
      "The AI Operating System for Family Life — understanding household context, finances, schedules, preferences, and proactively managing everyday family life.",
    overview:
      "AlexaAude is a persistent AI family system that understands household context, finances, schedules, preferences, and responsibilities, proactively helping manage everyday family life.",
    problem:
      "Modern families navigate fragmented workflows across childcare portals, banking apps, work calendars, repair contractors, grocery lists, and travel apps with zero central intelligence or proactive execution.",
    solution:
      "AlexaAude brings disconnected family systems together into one intelligent Family OS that understands what is happening, predicts what needs to happen next, plans the best option and executes it.",
    role: "Product Architect & Full-Stack Builder",
    keyFeatures: [
      "Family & Schedule Management: Coordinates family work calendars, children's academic/PTMs, appointments, events, leave and family commitments.",
      "Money & Savings: Understands income, expenses, EMIs, subscriptions, savings and financial goals to help families decide what they can afford.",
      "Smart Home & Household: Tracks appliances, warranties, repairs and maintenance and uses purchase history to anticipate recurring household needs.",
      "Travel & Life Planning: Combines schedules, leave, holiday calendars, budget and preferences to determine travel opportunities and plan trips.",
      "Proactive Execution: Identifies things that need to be repaired, renewed, purchased, scheduled or paid and helps execute them with permission.",
      "Family Memory: Remembers preferences, important dates, previous purchases, trips, routines, documents and household patterns.",
      "Life Event Planning: Coordinates complex life events such as moving homes, new milestones, festivals, vacations, and major purchases.",
      "One Intelligent Layer: Brings fragmented family workflows across calendars, banking, shopping, and reminders into one intelligent system.",
    ],
    tech: ["AI Models", "Next.js", "TypeScript", "Tailwind CSS"],
    pillars: [
      {
        title: "One Intelligent Layer",
        description: "Brings fragmented family workflows across calendars, banking, shopping, and reminders into one unified proactive system.",
      },
      {
        title: "Proactive Execution Engine",
        description: "Anticipates maintenance, renewals, and commitments before they become urgent, preparing options for permissioned execution.",
      },
      {
        title: "Holistic Family Context",
        description: "Synthesizes schedules, financial goals, and household habits to plan balanced everyday routines and life events.",
      },
    ],
    liveUrl: "https://alexaude.vercel.app/",
    previewType: "alexaaude",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-db",
    title: "Languages & Databases",
    tagline: "Core engineering foundation & persistent data structures",
    skills: [
      "Python",
      "TypeScript",
      "SQL",
      "PostgreSQL",
      "MySQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "frameworks-tools",
    title: "Frameworks & Tools",
    tagline: "Component systems, interfaces, tooling & version control",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Figma",
      "FigJam",
      "Framer",
      "GitHub",
      "Postman",
      "VS Code",
      "Notion",
      "Jira",
    ],
  },
  {
    id: "product-domain",
    title: "Product & Domain",
    tagline: "Interface craftsmanship, creator economy & intelligent workflows",
    skills: [
      "Product Design",
      "UI/UX Design",
      "Content Strategy",
      "Social Media",
      "Influencer Marketing",
      "Creator Management",
      "AI Workflows",
      "Automation",
    ],
  },
];
