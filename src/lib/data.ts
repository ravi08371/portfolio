// Single source of truth for every fact on the site.
// Edit here and the home page, case studies and the AI assistant all update.

export const profile = {
  name: "Ravi Singh",
  firstName: "Ravi",
  role: "Full Stack Developer",
  location: "Bengaluru, India",
  email: "ravi08371@gmail.com",
  github: "https://github.com/ravi08371",
  linkedin: "https://www.linkedin.com/in/ravi-singh-8b0132120",
  resume: "/Ravi-Singh-Resume.pdf",
  experience: "3.9",
  availability: "Available now · Immediate joiner",
  education: "Bachelor of Computer Applications (BCA), Amity University Online · CGPA 8.6 / 10",
};

export const stats = [
  { value: "3.9", unit: "yrs", label: "Shipping production apps" },
  { value: "5", unit: "", label: "Flagship products built end to end" },
  { value: "40", unit: "%", label: "Faster initial page loads via SSR" },
  { value: "~1", unit: "yr", label: "Building AI / LLM features" },
];

export const marquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "LangChain",
  "OpenAI",
  "RAG",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "Socket.IO",
  "Prisma",
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  role: string;
  tags: [string, string];
  tagline: string;
  summary: string;
  problem: string;
  built: { title: string; body: string }[];
  architecture: string[];
  results?: { value: string; label: string }[];
  stack: string[];
  url?: string;
  urlLabel?: string;
  cover: "servoraa" | "plenora" | "flyden" | "clippet" | "fourr";
  accent: { from: string; to: string };
};

export const projects: Project[] = [
  {
    slug: "servoraa",
    name: "Servoraa",
    year: "2026 — Present",
    role: "Full Stack Developer",
    tags: ["Hospitality SaaS", "AI · RAG"],
    tagline:
      "A restaurant runs on a hundred small moments. Servoraa puts every one of them in one system, and lets the owner just ask.",
    summary:
      "A management operating system for restaurants, cafés and hotels: QR dine-in ordering, POS, kitchen display, inventory and an owner console with an AI assistant that answers questions from the venue's own data.",
    problem:
      "Owners were juggling separate tools for ordering, billing, kitchen tickets, staff and reports, and getting a simple answer like \"what sold best today?\" meant digging through report screens. Every venue also needed its data strictly isolated, with money movements that could be audited later.",
    built: [
      {
        title: "AI admin assistant",
        body: "Owners ask in plain English (total sales for a day, top-selling items, operational summaries) instead of navigating reports. A RAG pipeline embeds business data into a vector database, retrieves the relevant context per question, and OpenAI generates an answer grounded in that tenant's own data.",
      },
      {
        title: "Multi-tenant architecture",
        body: "A tenant-isolated data model keyed with UUID v7, so every restaurant or hotel only ever sees its own records, across PMS, POS, revenue management and security modules.",
      },
      {
        title: "Append-only ledger & audit trail",
        body: "Financial events are written once and never mutated, which gives a complete, traceable history of every bill, payment and adjustment.",
      },
      {
        title: "Order-to-revenue flow",
        body: "Worked across the customer PWA, partner app and owner console: guests scan a table QR and order, tickets flow to the kitchen display, then billing and payments (cash, card, UPI) reconcile into revenue.",
      },
    ],
    architecture: [
      "Next.js + React front ends: guest PWA, staff/partner app, owner console",
      "Node.js + Express microservices behind REST APIs",
      "LangChain RAG pipeline: embeddings → vector DB → retrieval → OpenAI",
      "Tenant-scoped data with UUID v7 keys and append-only ledgers",
      "Deployed on AWS",
    ],
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "Microservices",
      "REST APIs",
      "OpenAI API",
      "LangChain",
      "RAG",
      "Vector DB",
      "AWS",
    ],
    url: "https://servoraa.in",
    urlLabel: "servoraa.in",
    cover: "servoraa",
    accent: { from: "#7c3aed", to: "#06b6d4" },
  },
  {
    slug: "plenora",
    name: "Plenora AI",
    year: "2026",
    role: "Backend & Admin Developer",
    tags: ["Community", "Hyperlocal · Geo"],
    tagline:
      "Someone nearby has more lemons than they can use. Plenora finds the neighbour who needs them.",
    summary:
      "A hyperlocal sharing platform where people list surplus items and get matched with requests close by, with realtime chat, push notifications and an internal console to keep the community safe.",
    problem:
      "Sharing was never the hard part; finding the right person nearby was. The platform had to match listings to requests by distance and meaning, let people talk instantly, and give the team the tools to moderate a growing community.",
    built: [
      {
        title: "Location-aware matching",
        body: "PostgreSQL with PostGIS for distance queries and pgvector for semantic search, backed by a canonical item catalogue with aliases so \"lemons\" and \"nimbu\" land on the same thing.",
      },
      {
        title: "Realtime chat at scale",
        body: "A Socket.IO server with a Redis adapter, so conversations keep working across multiple instances.",
      },
      {
        title: "AI gateway",
        body: "One place for every AI call: a provider registry, versioned prompts and a per-feature budget guard so costs can't run away.",
      },
      {
        title: "Admin console",
        body: "Next.js 15 + React 19 with Server Components for reads and Server Actions for writes: a KPI dashboard, user and listing moderation, report and flag queues, catalogue management and a full audit log behind an httpOnly session.",
      },
    ],
    architecture: [
      "Module-per-feature Express API: controller, service, repo, router, schema and tests",
      "PostgreSQL 16 + PostGIS + pgvector via Knex migrations",
      "Redis + BullMQ for background jobs; cron only enqueues work",
      "S3 presigned uploads (no proxying files through the API), FCM push, pluggable OTP SMS",
      "Zod-validated env and inputs, Pino logging, Jest + Supertest, Docker",
    ],
    stack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "PostGIS",
      "pgvector",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Zod",
      "AWS S3",
      "Next.js 15",
      "TypeScript",
      "Docker",
    ],
    cover: "plenora",
    accent: { from: "#16a34a", to: "#06b6d4" },
  },
  {
    slug: "flyden",
    name: "Flyden Holidays",
    year: "2023",
    role: "Full Stack Developer",
    tags: ["Travel", "Booking platform"],
    tagline:
      "Flights, hotels and holiday packages, searched, priced and paid for in one flow that doesn't lose people halfway.",
    summary:
      "A full-stack travel platform with flight and hotel search, booking and holiday packages, wired to third-party travel APIs for live availability and pricing, with Razorpay checkout.",
    problem:
      "Travel prices change by the minute, and every slow page in a booking funnel costs a customer. Search had to be live, pages had to load fast, and payments had to just work.",
    built: [
      {
        title: "Live search & pricing",
        body: "Integrated third-party travel APIs for real-time flight and hotel availability and pricing.",
      },
      {
        title: "Booking & payments",
        body: "End-to-end booking flows for flights, hotels and packages, with Razorpay payments.",
      },
      {
        title: "Faster funnel",
        body: "Moved key pages to server-side rendering and tuned the API layer to cut both drop-off and latency.",
      },
    ],
    architecture: [
      "Next.js + React with SSR on the booking funnel",
      "Node.js REST APIs over MongoDB",
      "Third-party travel API integrations",
      "Razorpay payment gateway",
    ],
    results: [
      { value: "20%", label: "Lower booking drop-off" },
      { value: "30%", label: "Lower API latency" },
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Razorpay", "REST APIs"],
    cover: "flyden",
    accent: { from: "#2563eb", to: "#06b6d4" },
  },
  {
    slug: "clippet",
    name: "Clippet.ai",
    year: "2023 — 2024",
    role: "Full Stack Developer",
    tags: ["Marketplace", "Microfrontends"],
    tagline:
      "150+ creative services in one marketplace, split into microfrontends so each part could ship on its own.",
    summary:
      "An SEO-optimised design marketplace built as Single-SPA microfrontends, with realtime data sync and secure authentication.",
    problem:
      "A marketplace with this many services grows fast in every direction. One big frontend would slow every release down, and the catalogue still had to rank well in search.",
    built: [
      {
        title: "Microfrontend architecture",
        body: "Split the product into Single-SPA microfrontends so features could be developed and deployed independently.",
      },
      {
        title: "Realtime state",
        body: "Redux Toolkit on the client kept in sync with Firebase Firestore in real time.",
      },
      {
        title: "Auth & SEO",
        body: "JWT + cookie-based authentication, and server rendering with Next.js for SEO-friendly marketplace pages.",
      },
    ],
    architecture: [
      "Single-SPA root config orchestrating Next.js / React microfrontends",
      "Redux Toolkit + Firestore realtime sync",
      "Node.js + MongoDB services",
      "JWT + httpOnly cookie authentication",
    ],
    results: [{ value: "50+", label: "Active users on launch" }],
    stack: ["Next.js", "Single-SPA", "Redux Toolkit", "Node.js", "MongoDB", "Firebase"],
    cover: "clippet",
    accent: { from: "#db2777", to: "#7c3aed" },
  },
  {
    slug: "4r-recycle",
    name: "4R Recycle",
    year: "2026",
    role: "Full Stack Developer",
    tags: ["B2B CRM", "Operations"],
    tagline:
      "Seven stages from lead to pickup, four teams involved. Now everyone can see exactly where a deal stands.",
    summary:
      "A digital inspection, pricing and quotation platform for a recycling business, taking every deal from first lead through site inspection, costing and quotation to final pickup.",
    problem:
      "Deals moved through sales, inspectors, pricing and logistics, and lived in spreadsheets and phone calls along the way. Nobody could see the whole pipeline, and quotations took hours to put together.",
    built: [
      {
        title: "Lead-to-pickup pipeline",
        body: "Lead → Opportunity → Inspector assignment → Inspection → Cost sheet → Quotation → Pickup, with every hand-off tracked.",
      },
      {
        title: "Field inspections",
        body: "Inspection checklists with photo uploads straight to S3 via presigned URLs, processed with sharp.",
      },
      {
        title: "One-click documents",
        body: "Quotation PDFs generated from EJS templates with Puppeteer and pdf-lib, plus Excel exports with ExcelJS.",
      },
      {
        title: "Roles & accountability",
        body: "Role and department-based access, an activity log of every change, and rate-limited JWT auth.",
      },
    ],
    architecture: [
      "Next.js 15 (App Router) + React 19, shadcn/ui, TanStack Query, React Hook Form + Zod",
      "Express API with Prisma on PostgreSQL (AWS RDS)",
      "S3 presigned uploads, Puppeteer + pdf-lib document generation",
      "Frontend deployed on AWS Amplify",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "shadcn/ui",
      "TanStack Query",
      "Express",
      "Prisma",
      "PostgreSQL",
      "AWS",
      "Puppeteer",
      "Zod",
    ],
    cover: "fourr",
    accent: { from: "#ea580c", to: "#db2777" },
  },
];

export const experience = {
  title: "Full Stack Developer",
  company: "Geeksynergy Technologies Pvt. Ltd.",
  location: "Bengaluru",
  period: "Feb 2023 — Dec 2026",
  points: [
    "Built AI/LLM features for about a year, including Servoraa's admin AI chatbot (OpenAI API + LangChain + RAG over a vector database).",
    "Led frontend development of 3+ production Next.js apps, cutting initial page load time by 40% with SSR and route-based code-splitting, and improving performance 35% with dynamic imports, lazy loading and memoization across 50+ components.",
    "Architected REST services with Express & Mongoose (2× faster CRUD), integrated Razorpay / Easebuzz payments, and rolled out Redux Toolkit across 20+ components (40% fewer data-sync bugs).",
    "Deployed and monitored apps on Vercel and AWS (EC2, S3) with CI/CD pipelines (30% faster releases), and mentored 3 junior developers.",
  ],
};

export const commits = [
  { hash: "a7f3c91", date: "Now", type: "head", msg: "open to new roles: immediate joiner" },
  { hash: "e41b0d2", date: "2026", type: "feat", scope: "servoraa", msg: "AI admin assistant with RAG over tenant data" },
  { hash: "9c2d7a4", date: "2026", type: "feat", scope: "4r-recycle", msg: "lead-to-pickup CRM with generated PDF quotations" },
  { hash: "5b8e113", date: "2026", type: "feat", scope: "plenora", msg: "geo-matching, realtime chat and admin console" },
  { hash: "c03f6e8", date: "2023–24", type: "feat", scope: "clippet", msg: "Single-SPA microfrontend marketplace" },
  { hash: "71aa4f0", date: "2023", type: "feat", scope: "flyden", msg: "travel booking with live pricing + Razorpay" },
  { hash: "0d19b5c", date: "Feb 2023", type: "init", msg: "joined Geeksynergy Technologies" },
];

export const services = [
  {
    title: "Full-stack web apps",
    body: "Next.js App Router, SSR/SSG and React on the front; Node.js and Express APIs behind them.",
    icon: "layers",
  },
  {
    title: "SaaS & multi-tenant platforms",
    body: "Tenant isolation, roles and permissions, audit logs, and ledgers you can trust.",
    icon: "building",
  },
  {
    title: "AI that uses your data",
    body: "RAG pipelines with LangChain, embeddings and vector databases, so answers come from your data, not guesses.",
    icon: "sparkles",
  },
  {
    title: "APIs & integrations",
    body: "REST APIs, payment gateways (Razorpay, Easebuzz), third-party APIs and realtime with Socket.IO.",
    icon: "plug",
  },
  {
    title: "Performance & SEO",
    body: "Code-splitting, lazy loading, memoization and server rendering that move real Core Web Vitals.",
    icon: "gauge",
  },
  {
    title: "Cloud & delivery",
    body: "AWS (EC2, S3, Amplify), Vercel, Docker and CI/CD pipelines that make releases boring.",
    icon: "cloud",
  },
] as const;

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Next.js (App Router, SSR, SSG)", "React", "Redux Toolkit", "React Query", "Single-SPA", "Tailwind CSS", "shadcn/ui", "Material UI"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Socket.IO", "BullMQ", "JWT auth", "Zod", "Prisma", "Knex", "Mongoose"],
  },
  {
    group: "AI / LLM",
    items: ["OpenAI API", "LangChain", "RAG", "Vector databases", "Embeddings", "Prompt engineering", "AI chatbots"],
  },
  {
    group: "Data",
    items: ["MongoDB", "PostgreSQL", "PostGIS", "pgvector", "Redis", "Firebase / Firestore"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (EC2, S3, RDS, Amplify)", "Vercel", "Azure", "Docker", "CI/CD"],
  },
  {
    group: "Languages & tools",
    items: ["TypeScript", "JavaScript (ES6+)", "Java", "HTML5 / CSS3", "Git", "Postman", "Jira", "Agile / Scrum"],
  },
];

export const principles = [
  {
    title: "Validate at the edges",
    body: "Schemas on every input and every env var. Bad data gets rejected at the door, not discovered in the database.",
  },
  {
    title: "Make money traceable",
    body: "Append-only ledgers and audit logs for anything financial, so every number has a history.",
  },
  {
    title: "Measure, then optimise",
    body: "Profile first. SSR, code-splitting and memoization go where they actually pay off.",
  },
  {
    title: "Leave it easy to change",
    body: "Module-per-feature structure, typed contracts and docs the next developer can actually read.",
  },
];
