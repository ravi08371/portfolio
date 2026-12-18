import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-semibold text-zinc-900">Ravi Singh</p>
          <p className="mt-1 text-sm text-zinc-500">
            Designed &amp; built with Next.js, TypeScript and Tailwind. © 2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid size-10 place-items-center rounded-full border border-zinc-200 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-900"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid size-10 place-items-center rounded-full border border-zinc-200 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-900"
          >
            <LinkedInIcon className="size-[18px]" />
          </a>
          <a
            href="#main"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-zinc-500 transition hover:text-zinc-900"
          >
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
