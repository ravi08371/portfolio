"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled || open
            ? "border-zinc-200/80 bg-white/75 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.12)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-full bg-brand text-[13px] font-bold tracking-tight text-white">
            RS
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-900">
            Ravi Singh
            <span className="ml-2 hidden font-normal text-zinc-500 sm:inline">/ full stack</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:border-zinc-300 hover:shadow-sm sm:inline-flex"
          >
            Resume <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
            className="hidden rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-zinc-800 hover:bg-zinc-100 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-zinc-200 bg-white/95 shadow-xl backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="flex flex-col p-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-zinc-800 hover:bg-zinc-50"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-zinc-200 py-3 text-center text-sm font-medium"
            >
              Resume
            </a>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
              className="rounded-full bg-zinc-900 py-3 text-center text-sm font-medium text-white"
            >
              Hire me
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
