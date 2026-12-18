"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const hourFmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", hourCycle: "h23" });

// First day as a full stack developer (Geeksynergy, Feb 2023).
const FIRST_COMMIT = Date.UTC(2023, 1, 1);

function uptime(now: Date) {
  const months = Math.floor((now.getTime() - FIRST_COMMIT) / (1000 * 60 * 60 * 24 * 30.44));
  return `${Math.floor(months / 12)}y ${months % 12}m`;
}

/** One cutting chai roughly every three hours after 7 a.m. Bengaluru time. */
function cups(now: Date) {
  const h = Number(hourFmt.format(now));
  return h < 7 ? 0 : Math.min(6, 1 + Math.floor((h - 7) / 3));
}

/** Editor-style status strip with a live Bengaluru clock. */
export function StatusBar() {
  const [time, setTime] = useState<string | null>(null);
  const [up, setUp] = useState<string | null>(null);
  const [chai, setChai] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(fmt.format(now).toUpperCase());
      setUp(uptime(now));
      setChai(cups(now));
    };
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="relative z-10 flex h-11 items-center justify-between border-b border-line bg-white/85 px-4 font-mono text-[11px] tracking-wider text-zinc-500 backdrop-blur sm:px-6">
      <span className="hidden items-center gap-2 sm:flex">
        <span className="size-2 rounded-full bg-green" aria-hidden />
        ravi@portfolio:<span className="text-violet">~</span>$
      </span>
      <span className="mx-auto tabular-nums sm:absolute sm:left-1/2 sm:-translate-x-1/2" suppressHydrationWarning>
        BLR · {time ?? "--:--:-- --"}
      </span>
      <span className="hidden items-center gap-4 md:flex" suppressHydrationWarning>
        <span title="Time since my first production commit">
          <span className="text-zinc-400">uptime</span> {up ?? "--"}
        </span>
        <span title="Cutting chais today (estimated, scientifically)">☕ ×{chai ?? "-"} today</span>
        <span className="hidden text-green lg:inline">✓ build passing</span>
      </span>
    </div>
  );
}
