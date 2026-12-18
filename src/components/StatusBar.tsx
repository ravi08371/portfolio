"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

/** Editor-style status strip with a live Bengaluru clock. */
export function StatusBar() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()).toUpperCase());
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
      <span className="hidden items-center gap-2 md:flex">
        <span className="text-zinc-400">main</span>
        <span className="text-green">✓ build passing</span>
      </span>
    </div>
  );
}
