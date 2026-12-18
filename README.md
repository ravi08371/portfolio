# Ravi Singh — Portfolio

Personal portfolio for Ravi Singh, Full Stack Developer (Next.js · React · Node.js · AI/LLM).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**. Every page is
statically generated, so it's fast and free to host.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Edit the content

All text lives in **`src/lib/data.ts`**: profile, stats, projects (and their case studies), experience,
skills, services and principles. Change it there and the home page, the `/work/[slug]` case studies and
the AI assistant all update together.

| What | Where |
| --- | --- |
| Photo | `public/ravi.jpg` |
| Resume PDF | `public/Ravi-Singh-Resume.pdf` |
| Project covers (illustrated UI mockups) | `src/components/ProjectCover.tsx` |
| Section order | `src/app/page.tsx` |
| Colours / animations | `src/app/globals.css` |

To add a project, append an entry to `projects` in `data.ts` and add a matching cover in `ProjectCover.tsx`.

## The AI assistant (no API key)

The "Ask Ravi's AI" chat runs entirely in the browser. `src/lib/assistant.ts` builds a small knowledge base
from `data.ts` and ranks passages against the question with BM25 scoring, synonym expansion and stemming.
That's the retrieval half of RAG, without a paid LLM. There are no network calls and it costs nothing.

To improve its answers, add keywords or new chunks in `buildChunks()` or synonyms in `SYNONYMS`.

## Deploy (free) on Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) and keep the defaults.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://ravisingh.dev`) so link previews use
   absolute URLs.
