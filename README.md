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

All text lives in **`src/lib/data.ts`**: profile, stats, timeline, services, projects (and their case
studies, colours in `projectThemes`), experience and skills. Change it there and the home page, the `/work/[slug]` case studies and
the AI assistant all update together.

| What | Where |
| --- | --- |
| Photos | `public/ravi.jpg` (polaroid), `public/ravi-cutout.png` (hero, background removed) |
| Resume PDF | `public/Ravi-Singh-Resume.pdf` |
| Project screenshots | `public/work/*.jpg`, linked with `image` on the project in `data.ts` |
| Illustrated mockups (used when a project has no screenshot) | `src/components/ProjectMock.tsx` |
| Project folder cards | `src/components/ProjectFolder.tsx` |
| Stickers, script labels, the Chai mascot | `src/components/ui.tsx` |
| Section order | `src/app/page.tsx` |
| Colours / fonts / animations | `src/app/globals.css`, `src/app/layout.tsx` |

To add a project, append an entry to `projects` and `projectThemes` in `data.ts`. Then either drop a
screenshot in `public/work/` and set `image`, or add a mockup in `ProjectMock.tsx`.

## Little extras

- **Chai**, the assistant's mascot (a cutting-chai glass): `Chai` in `src/components/ui.tsx`.
- **Status bar**: live Bengaluru clock, uptime since the first production commit (Feb 2023) and a daily chai counter.
- **Terminal** (`src/components/Terminal.tsx`): a working fake shell. Try `help`, `projects`, `open servoraa`,
  `chai` or `sudo hire ravi`. Tab completes, ↑/↓ walk history.
- **Laptop lid** (`src/components/LaptopLid.tsx`): draggable stickers. Edit the `STICKERS` array to change them.
- **Easter eggs** (`src/components/EasterEggs.tsx`): a note in the DevTools console, a "come back" tab title, and
  the Konami code (↑ ↑ ↓ ↓ ← → ← → B A).
- **Skills as `package.json`**: `src/components/Toolbox.tsx`.

## The AI assistant (no API key)

**Chai**, the chat assistant, runs entirely in the browser. `src/lib/assistant.ts` builds a small knowledge base
from `data.ts` and ranks passages against the question with BM25 scoring, synonym expansion and stemming.
That's the retrieval half of RAG, without a paid LLM. There are no network calls and it costs nothing.

To improve its answers, add keywords or new chunks in `buildChunks()` or synonyms in `SYNONYMS`.

## Deploy (free) on Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new) and keep the defaults.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to your final domain (e.g. `https://ravisingh.dev`) so link previews use
   absolute URLs.
