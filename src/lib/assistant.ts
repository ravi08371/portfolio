// A tiny retrieval engine that runs entirely in the browser.
// No API key, no network: questions are scored against a knowledge base built
// from data.ts using BM25-style term weighting, and the best passage answers.

import { experience, principles, profile, projects, skills } from "./data";

export type Chunk = {
  id: string;
  label: string;
  keywords: string;
  answer: string;
  href?: string;
};

export type Answer = {
  text: string;
  sources: { label: string; href?: string }[];
  related: string[];
};

const STOP = new Set(
  "a an the is are was were be been being am do does did of to in on at for with and or but if then so than as by from about into over his him he her she they them their its it this that these those what which who whom whose how when where why can could would should will shall may might must i me my you your we our us any some tell know please give show list".split(
    " ",
  ),
);

const SYNONYMS: Record<string, string[]> = {
  ai: ["llm", "rag", "chatbot", "openai", "langchain"],
  llm: ["ai", "rag"],
  chatbot: ["ai", "assistant", "rag"],
  stack: ["skill", "tech", "technology"],
  tech: ["skill", "stack"],
  technology: ["skill", "stack"],
  tool: ["skill"],
  language: ["skill"],
  framework: ["skill"],
  hire: ["contact", "email", "available"],
  reach: ["contact", "email"],
  email: ["contact"],
  phone: ["contact"],
  job: ["available", "experience", "work"],
  join: ["available"],
  notice: ["available"],
  company: ["experience", "work"],
  work: ["experience", "project"],
  project: ["work", "built"],
  build: ["project", "built"],
  built: ["project"],
  study: ["education"],
  degree: ["education"],
  college: ["education"],
  university: ["education"],
  cv: ["resume"],
  live: ["location"],
  based: ["location"],
  city: ["location"],
  fast: ["performance"],
  speed: ["performance"],
  optimize: ["performance"],
  optimise: ["performance"],
  pay: ["payment"],
  razorpay: ["payment"],
  restaurant: ["servoraa", "hospitality"],
  hotel: ["servoraa", "hospitality"],
  pos: ["servoraa"],
  travel: ["flyden"],
  flight: ["flyden"],
  marketplace: ["clippet"],
  microfrontend: ["clippet"],
  recycling: ["4r", "recycle"],
  recycle: ["4r"],
  crm: ["4r"],
  inspection: ["4r"],
  quotation: ["4r"],
  sharing: ["plenora"],
  neighbour: ["plenora"],
  neighbor: ["plenora"],
  backend: ["node", "express", "api"],
  frontend: ["react", "next"],
  database: ["mongodb", "postgresql", "data"],
  db: ["database"],
  cloud: ["aws", "devops"],
  deploy: ["aws", "vercel", "devops"],
  year: ["experience"],
  senior: ["experience"],
  approach: ["principle"],
  philosophy: ["principle"],
};

function stem(word: string) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("es") && !word.endsWith("ses")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  return word;
}

export function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/next\.js/g, "next")
    .replace(/node\.js/g, "node")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [
    {
      id: "about",
      label: "About",
      keywords: "about who ravi introduce summary overview background profile full stack developer",
      answer: `Ravi Singh is a ${profile.role.toLowerCase()} in ${profile.location} with ${profile.experience} years of experience shipping production apps with Next.js, React and Node.js. For the last year or so he has also been building AI/LLM features, like the RAG-powered admin assistant in Servoraa. He has shipped multi-tenant SaaS, microfrontends, travel booking and B2B ops platforms.`,
      href: "/#about",
    },
    {
      id: "experience",
      label: "Experience",
      keywords: "experience work job company employer geeksynergy career role year senior history",
      answer: `${experience.title} at ${experience.company}, ${experience.location} (${experience.period}). Highlights: a 40% faster initial load with SSR and code-splitting, 2× faster CRUD with Express & Mongoose, 40% fewer data-sync bugs after rolling out Redux Toolkit, 30% faster releases with CI/CD, and mentoring 3 junior developers. That's ${profile.experience} years in total.`,
      href: "/#experience",
    },
    {
      id: "availability",
      label: "Availability",
      keywords: "available availability join joiner notice period open hire hiring freelance full time role opportunity start",
      answer:
        "Yes, Ravi is open to new full-time roles and can join immediately, with no notice period to wait out. He's also happy to talk about freelance or contract work. The fastest route is an email.",
      href: "/#contact",
    },
    {
      id: "contact",
      label: "Contact",
      keywords: "contact email mail reach hire linkedin github message talk connect phone",
      answer: `Email ${profile.email}, or find him on LinkedIn (ravi-singh-8b0132120) and GitHub (ravi08371). His resume has his phone number.`,
      href: "/#contact",
    },
    {
      id: "ai",
      label: "AI / LLM work",
      keywords: "ai llm rag langchain openai chatbot vector embedding prompt machine learning gpt assistant",
      answer:
        "Ravi has spent about a year building AI/LLM features. His main one is Servoraa's admin AI chatbot: owners ask things like \"what were today's sales?\" and a RAG pipeline (LangChain + embeddings + a vector database) retrieves the relevant business data so OpenAI can answer from that tenant's own records. On Plenora he worked on an AI gateway with a provider registry, versioned prompts and per-feature budget limits. Fun fact: this assistant uses the same retrieval idea, minus the paid LLM.",
      href: "/work/servoraa",
    },
    {
      id: "education",
      label: "Education",
      keywords: "education degree college university study bca amity cgpa graduate qualification",
      answer: `${profile.education}.`,
    },
    {
      id: "location",
      label: "Location",
      keywords: "location based live city where bengaluru bangalore india remote relocate",
      answer: "Ravi is based in Bengaluru, India.",
    },
    {
      id: "resume",
      label: "Resume",
      keywords: "resume cv download pdf",
      answer: "You can download Ravi's resume as a PDF from the download button in the dock at the bottom of the page.",
      href: profile.resume,
    },
    {
      id: "performance",
      label: "Performance",
      keywords: "performance fast speed optimize optimise ssr lighthouse load web vitals code splitting lazy",
      answer:
        "Performance is something Ravi measures. He cut initial page load by 40% with SSR and route-based code-splitting, improved performance 35% with dynamic imports, lazy loading and memoization across 50+ components, and on Flyden SSR work cut booking drop-off by 20% and API latency by 30%.",
    },
    {
      id: "payments",
      label: "Payments",
      keywords: "payment gateway razorpay easebuzz upi checkout billing",
      answer:
        "He has integrated Razorpay and Easebuzz payment flows: Razorpay checkout on Flyden Holidays, and cash, card and UPI billing that reconciles into revenue on Servoraa.",
    },
    {
      id: "mentoring",
      label: "Leadership",
      keywords: "lead leadership mentor mentoring team junior manage teach",
      answer:
        "Ravi led frontend development on 3+ production Next.js apps and mentored 3 junior developers on Next.js, React hooks and Redux best practices.",
    },
    {
      id: "principles",
      label: "How he works",
      keywords: "principle approach philosophy process practice quality code style",
      answer: principles.map((p) => `${p.title}: ${p.body}`).join(" "),
      href: "/#about",
    },
    {
      id: "projects",
      label: "Projects",
      keywords: "project projects portfolio built work products apps list showcase",
      answer: `The five products featured here: ${projects
        .map((p) => `${p.name} (${p.tags[0]})`)
        .join(", ")}. Ask about any of them for details.`,
      href: "/#work",
    },
  ];

  const groupAliases: Record<string, string> = {
    Frontend: "frontend ui client react",
    Backend: "backend server api",
    "AI / LLM": "ai llm",
    Data: "database databases db storage sql nosql",
    "Cloud & DevOps": "cloud devops deploy deployment infrastructure",
    "Languages & tools": "language languages programming tools",
  };

  for (const g of skills) {
    chunks.push({
      id: `skills-${g.group}`,
      label: `Skills: ${g.group}`,
      keywords: `skill ${g.group} ${groupAliases[g.group] ?? ""} ${groupAliases[g.group] ?? ""} ${g.items.join(" ")}`,
      answer: `${g.group}: ${g.items.join(", ")}.`,
      href: "/#skills",
    });
  }

  chunks.push({
    id: "skills-all",
    label: "Tech stack",
    keywords: "skill stack tech technology tools languages frameworks main primary",
    answer:
      "Core stack: Next.js, React and TypeScript on the frontend; Node.js and Express on the backend; MongoDB and PostgreSQL (with Redis) for data; LangChain, OpenAI and vector databases for AI; deployed on AWS and Vercel with Docker and CI/CD.",
    href: "/#skills",
  });

  for (const p of projects) {
    chunks.push({
      id: `project-${p.slug}`,
      label: p.name,
      keywords: `${p.name} ${p.slug} ${p.tags.join(" ")} ${p.stack.join(" ")} project`,
      answer: `${p.name} (${p.year}): ${p.summary} Ravi's role: ${p.role}. Key work: ${p.built
        .map((b) => b.title.toLowerCase())
        .join(", ")}.${p.results ? ` Results: ${p.results.map((r) => `${r.value} ${r.label.toLowerCase()}`).join(", ")}.` : ""}`,
      href: `/work/${p.slug}`,
    });
  }

  return chunks;
}

type Indexed = { chunk: Chunk; tf: Map<string, number>; len: number };

let INDEX: { docs: Indexed[]; idf: Map<string, number>; avgLen: number } | null = null;

function getIndex() {
  if (INDEX) return INDEX;
  const docs = buildChunks().map((chunk) => {
    const tf = new Map<string, number>();
    const add = (text: string, weight: number) => {
      for (const t of tokenize(text)) tf.set(t, (tf.get(t) ?? 0) + weight);
    };
    add(chunk.keywords, 3);
    add(chunk.label, 3);
    add(chunk.answer, 1);
    let len = 0;
    tf.forEach((v) => (len += v));
    return { chunk, tf, len };
  });
  const df = new Map<string, number>();
  for (const d of docs) d.tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1));
  const idf = new Map<string, number>();
  df.forEach((n, t) => idf.set(t, Math.log(1 + (docs.length - n + 0.5) / (n + 0.5))));
  const avgLen = docs.reduce((s, d) => s + d.len, 0) / docs.length;
  INDEX = { docs, idf, avgLen };
  return INDEX;
}

// Synonym keys are stemmed so "recycling" -> "recycl" still finds its entry.
const STEMMED_SYNONYMS = new Map(Object.entries(SYNONYMS).map(([k, v]) => [stem(k), v.map(stem)]));

function expand(tokens: string[]) {
  const out = new Map<string, number>();
  for (const t of tokens) {
    out.set(t, Math.max(out.get(t) ?? 0, 1));
    for (const s of STEMMED_SYNONYMS.get(t) ?? []) out.set(s, Math.max(out.get(s) ?? 0, 0.5));
  }
  return out;
}

export function search(query: string) {
  const { docs, idf, avgLen } = getIndex();
  const q = expand(tokenize(query));
  const k1 = 1.2;
  const b = 0.6;
  return docs
    .map((d) => {
      let score = 0;
      q.forEach((qw, t) => {
        const f = d.tf.get(t);
        if (!f) return;
        const w = idf.get(t) ?? 0;
        score += qw * w * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
      });
      return { chunk: d.chunk, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

const SMALL_TALK: [RegExp, string][] = [
  [/^(hi+|hey+|hello+|yo|hola|namaste|sup)\b/i, "Hey! 👋 I'm Chai, Ravi's portfolio assistant. Ask me about his projects, stack, AI work or availability."],
  [/\b(thanks|thank you|thx|cheers)\b/i, "Anytime! Anything else you'd like to know about Ravi?"],
  [/\b(why chai|your name|chai or coffee|coffee or chai|tea or coffee|coffee)\b/i, "Because Ravi's code runs on cutting chai, not coffee ☕ Bengaluru rules. Now, want to hear about his projects?"],
  [/\b(who|what) are you\b|\bhow do you work\b|\bare you (real|ai|gpt|chatgpt)\b/i, "I'm Chai: a small retrieval engine that runs entirely in your browser, with no API calls and no LLM. I score your question against a knowledge base built from Ravi's resume and projects (BM25-style), then answer from the best match. It's the retrieval half of RAG, which is the same idea Ravi used for Servoraa's AI assistant."],
];

export function answer(question: string): Answer {
  const trimmed = question.trim();
  for (const [re, text] of SMALL_TALK) {
    if (re.test(trimmed) && trimmed.split(/\s+/).length <= 6) return { text, sources: [], related: [] };
  }
  const results = search(trimmed);
  if (!results.length || results[0].score < 0.8) {
    return {
      text: `I don't have that one in my notes. Ravi would be happy to answer it himself: ${profile.email}.`,
      sources: [],
      related: ["What's his tech stack?", "Has he built AI features?", "Is he available?"],
    };
  }
  const top = results[0];
  const related = results
    .slice(1, 4)
    .filter((r) => r.score > top.score * 0.35 && r.chunk.id !== top.chunk.id)
    .slice(0, 2)
    .map((r) => (r.chunk.id.startsWith("project-") ? `Tell me about ${r.chunk.label}` : `${r.chunk.label}?`));
  return {
    text: top.chunk.answer,
    sources: [{ label: top.chunk.label, href: top.chunk.href }],
    related,
  };
}

export const SUGGESTIONS = [
  "What's his tech stack?",
  "Has he built AI features?",
  "Tell me about Servoraa",
  "Is he available to join?",
  "How do I contact him?",
];
