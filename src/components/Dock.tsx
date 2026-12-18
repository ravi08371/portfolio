"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowDownToLine, House, LayoutGrid, Sparkles, SquareTerminal, UserRound } from "lucide-react";
import { profile } from "@/lib/data";
import { OPEN_ASSISTANT } from "./AskButton";
import { GitHubIcon, LinkedInIcon } from "./icons";

const SECTIONS = ["top", "work", "about", "terminal"] as const;

const item =
  "grid size-11 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-violet";

/** Floating bottom dock, the site's main navigation. */
export function Dock() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState<(typeof SECTIONS)[number]>("top");

  useEffect(() => {
    if (!onHome) return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as (typeof SECTIONS)[number]);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  const link = (id: (typeof SECTIONS)[number], label: string, Icon: typeof House) => {
    const isActive = onHome && active === id;
    return (
      <Link
        href={id === "top" ? "/" : `/#${id}`}
        aria-label={label}
        title={label}
        aria-current={isActive ? "true" : undefined}
        className={`${item} ${isActive ? "bg-cyan hover:bg-cyan" : ""}`}
      >
        <Icon className="size-5" strokeWidth={isActive ? 2.4 : 2} fill={isActive && id === "top" ? "currentColor" : "none"} />
      </Link>
    );
  };

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-[1.4rem] border border-zinc-200 bg-white/90 p-2 shadow-[0_18px_50px_-12px_rgb(0_0_0/0.25)] backdrop-blur-xl sm:bottom-6 sm:gap-1.5"
    >
      {link("top", "Home", House)}
      {link("work", "Work", LayoutGrid)}
      {link("about", "About", UserRound)}
      {link("terminal", "Terminal", SquareTerminal)}
      <button
        type="button"
        aria-label="Ask Chai, my AI assistant"
        title="Ask Chai"
        className={item}
        onClick={() => window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT, { detail: {} }))}
      >
        <Sparkles className="size-5" />
      </button>
      <a href={profile.resume} download aria-label="Download resume" title="Resume (PDF)" className={item}>
        <ArrowDownToLine className="size-5" />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        className={`${item} hidden sm:grid`}
      >
        <LinkedInIcon className="size-5" />
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
        className={`${item} hidden sm:grid`}
      >
        <GitHubIcon className="size-5" />
      </a>

    </nav>
  );
}
