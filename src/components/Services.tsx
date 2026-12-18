"use client";

import { useState } from "react";
import { Building2, Cloud, Gauge, Layers, Plug, Sparkles, type LucideIcon } from "lucide-react";
import { services } from "@/lib/data";
import { ScriptLabel } from "./ui";

const ICONS: Record<(typeof services)[number]["icon"], LucideIcon> = {
  layers: Layers,
  building: Building2,
  sparkles: Sparkles,
  plug: Plug,
  gauge: Gauge,
  cloud: Cloud,
};

// Fanned-out hand of cards: y offset (px) and tilt (deg); x is spread evenly.
const FAN = [
  { y: 70, r: -10 },
  { y: 95, r: -4 },
  { y: 0, r: 3 },
  { y: 70, r: -5 },
  { y: 10, r: -3 },
  { y: 60, r: 5 },
];

type Service = (typeof services)[number];

function Card({ s, showBody = false }: { s: Service; showBody?: boolean }) {
  const Icon = ICONS[s.icon];
  const light = s.fg === "ink";
  return (
    <div
      className="flex h-full flex-col rounded-[28px] p-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)]"
      style={{ background: s.bg, color: light ? "#111214" : "#fff" }}
    >
      <div
        className={`grid place-items-center rounded-[20px] ${showBody ? "h-44" : "h-[60%]"} ${light ? "bg-black/10" : "bg-white/12"}`}
        style={{ backgroundImage: "linear-gradient(135deg, rgb(255 255 255 / 0.18), transparent 60%)" }}
      >
        <Icon className={`size-24 ${light ? "opacity-55" : "opacity-60"}`} strokeWidth={1.1} />
      </div>
      <p className="mt-auto px-2 pt-4 text-[1.7rem] leading-[1.05] font-semibold tracking-[-0.03em]">{s.title}</p>
      {showBody && <p className={`mt-3 px-2 pb-2 text-[15px] leading-relaxed ${light ? "text-ink/75" : "text-white/80"}`}>{s.body}</p>}
    </div>
  );
}

export function Services() {
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked === null ? null : services[picked];

  return (
    <section id="services" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
      <ScriptLabel>what I can do</ScriptLabel>

      {/* Desktop: a fanned hand of cards */}
      <div className="relative mt-14 hidden h-[560px] lg:block">
        {services.map((s, i) => {
          const f = FAN[i];
          const isPicked = picked === i;
          return (
            <button
              key={s.title}
              type="button"
              onClick={() => setPicked(isPicked ? null : i)}
              aria-pressed={isPicked}
              aria-label={`${s.title}: show details`}
              className="absolute h-[400px] w-[300px] text-left transition-all duration-300 ease-out hover:z-30 hover:-translate-y-6 hover:rotate-0! focus-visible:z-30 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-violet"
              style={{
                left: `calc((100% - 300px) * ${i / (services.length - 1)})`,
                top: f.y,
                rotate: `${isPicked ? 0 : f.r}deg`,
                zIndex: isPicked ? 40 : i + 1,
                translate: isPicked ? "0 -28px" : undefined,
              }}
            >
              <Card s={s} />
            </button>
          );
        })}
      </div>

      <div className="hidden min-h-32 lg:block" aria-live="polite">
        {current ? (
          <div className="mx-auto max-w-2xl border-[2.5px] border-ink bg-white p-6 shadow-[6px_6px_0_#111214]">
            <p className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase">{current.title}</p>
            <p className="mt-2 text-xl leading-relaxed">{current.body}</p>
          </div>
        ) : (
          <p className="pt-6 text-center font-mono text-sm tracking-[0.3em] text-zinc-500 uppercase">Tap a card</p>
        )}
      </div>

      {/* Mobile / tablet: swipeable row */}
      <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:-mx-10 sm:px-10 lg:hidden">
        {services.map((s) => (
          <li key={s.title} className="w-[84%] shrink-0 snap-center sm:w-[46%]">
            <Card s={s} showBody />
          </li>
        ))}
      </ul>
      <p className="text-center font-mono text-sm tracking-[0.3em] text-zinc-500 uppercase lg:hidden" aria-hidden>
        Swipe →
      </p>
    </section>
  );
}
