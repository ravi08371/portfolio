"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

// Fixed layout for the falling cups so server and client agree.
const CUPS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: ((i * 13) % 20) / 10,
  dur: 2.4 + ((i * 7) % 10) / 5,
  size: 22 + ((i * 11) % 18),
}));

/** Small surprises for curious visitors. */
export function EasterEggs() {
  const [party, setParty] = useState(false);

  // 1. A note for developers who open DevTools.
  useEffect(() => {
    console.log(
      "%c☕ Hey, fellow dev!",
      "font: 800 20px system-ui; color: #111214; background: #F2B230; padding: 6px 12px; border: 2px solid #111214;",
    );
    console.log(
      `%cYou inspect pages too. We'd get along.\nSay hi: ${profile.email}\n\nPsst: try the Konami code on the page (↑ ↑ ↓ ↓ ← → ← → B A).`,
      "font: 13px ui-monospace, monospace; color: #555; line-height: 1.6;",
    );
  }, []);

  // 2. The tab title asks you to come back.
  useEffect(() => {
    let saved = document.title;
    const onVis = () => {
      if (document.hidden) {
        saved = document.title;
        document.title = "☕ come back, your chai's getting cold";
      } else {
        document.title = saved;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // 3. Konami code.
  useEffect(() => {
    let i = 0;
    let timer: number | undefined;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        setParty(true);
        window.clearTimeout(timer);
        timer = window.setTimeout(() => setParty(false), 5200);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, []);

  if (!party) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" role="status">
      {CUPS.map((c, i) => (
        <span
          key={i}
          className="animate-fall absolute -top-12"
          style={{ left: `${c.left}%`, fontSize: c.size, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s` }}
          aria-hidden
        >
          ☕
        </span>
      ))}
      <div className="animate-pop absolute top-1/2 left-1/2 w-[min(90vw,30rem)] -translate-x-1/2 -translate-y-1/2">
        <div className="border-[3px] border-ink bg-yellow p-6 text-center shadow-[10px_10px_0_#111214]">
          <p className="font-display text-3xl font-black uppercase sm:text-4xl">Cheat code accepted</p>
          <p className="mt-3 font-mono text-sm">+30 lives · unlimited chai · Ravi is now 10% more hireable</p>
        </div>
      </div>
    </div>
  );
}
