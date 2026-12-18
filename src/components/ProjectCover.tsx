import type { ReactNode } from "react";
import type { Project } from "@/lib/data";

/**
 * Illustrated "product shot" for each project, built from plain elements so
 * it stays crisp at any size and needs no screenshots. Figures shown are
 * illustrative UI, not real data.
 */
export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const { from, to } = project.accent;
  return (
    <div
      aria-hidden
      className={`relative isolate flex overflow-hidden rounded-[1.75rem] ${large ? "aspect-[16/9]" : "aspect-[16/11]"}`}
      style={{ background: `linear-gradient(135deg, ${from}1f, ${to}26)` }}
    >
      <div
        className="absolute -right-16 -bottom-16 -z-10 size-72 rounded-full blur-3xl"
        style={{ background: `${to}40` }}
      />
      <div
        className="absolute -top-20 -left-10 -z-10 size-64 rounded-full blur-3xl"
        style={{ background: `${from}30` }}
      />
      <div className="m-auto w-[86%] translate-y-[6%] overflow-hidden rounded-xl border border-white/70 bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.25)] transition-transform duration-700 group-hover:translate-y-[3%] group-hover:scale-[1.02]">
        <div className="flex items-center gap-1.5 border-b border-zinc-100 bg-zinc-50/80 px-3 py-2">
          <span className="size-2 rounded-full bg-zinc-300" />
          <span className="size-2 rounded-full bg-zinc-300" />
          <span className="size-2 rounded-full bg-zinc-300" />
          <span className="ml-3 truncate rounded-md bg-white px-2 py-0.5 font-mono text-[9px] text-zinc-400 sm:text-[10px]">
            {URLS[project.cover]}
          </span>
        </div>
        <div className="p-3 text-[9px] sm:p-4 sm:text-[11px]">{BODIES[project.cover]({ from, to })}</div>
      </div>
    </div>
  );
}

const URLS: Record<Project["cover"], string> = {
  servoraa: "servoraa.in/console/assistant",
  plenora: "plenora.app/nearby",
  flyden: "flyden.holidays/search",
  clippet: "clippet.ai/services",
  fourr: "4r-recycle/pipeline",
};

type C = { from: string; to: string };

const Bar = ({ w, c, h = "h-1.5" }: { w: string; c?: string; h?: string }) => (
  <div className={`${h} rounded-full ${c ?? "bg-zinc-100"}`} style={{ width: w }} />
);

const BODIES: Record<Project["cover"], (c: C) => ReactNode> = {
  servoraa: ({ from, to }) => (
    <div className="grid grid-cols-[1fr_1.3fr] gap-3">
      <div className="space-y-2">
        <div className="rounded-lg border border-zinc-100 p-2">
          <p className="text-zinc-400">Today</p>
          <p className="font-semibold text-zinc-900 sm:text-sm">142 orders</p>
        </div>
        <div className="flex h-16 items-end gap-1 rounded-lg border border-zinc-100 p-2 sm:h-20">
          {[40, 65, 30, 80, 55, 95, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${h}%`, background: `linear-gradient(${from}, ${to})`, opacity: 0.35 + i * 0.09 }}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-end gap-2">
        <div className="ml-auto max-w-[90%] rounded-xl rounded-br-sm bg-zinc-900 px-2.5 py-1.5 text-white">
          What sold best today?
        </div>
        <div className="max-w-[95%] rounded-xl rounded-bl-sm border border-zinc-100 bg-zinc-50 px-2.5 py-1.5 text-zinc-700">
          <span className="font-semibold" style={{ color: from }}>
            ✦{" "}
          </span>
          Paneer Tikka led with 38 orders, then Cold Coffee (31).
        </div>
        <div className="flex gap-1">
          <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 text-zinc-400">source: orders</span>
          <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 text-zinc-400">tenant-scoped</span>
        </div>
      </div>
    </div>
  ),
  plenora: ({ from, to }) => (
    <div className="grid grid-cols-[1.2fr_1fr] gap-3">
      <div className="relative h-28 overflow-hidden rounded-lg bg-zinc-50 sm:h-36">
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div
          className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-full border sm:size-28"
          style={{ borderColor: `${from}66`, background: `${from}14` }}
        />
        <div className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white" style={{ background: from }} />
        {[
          ["30%", "35%"],
          ["62%", "28%"],
          ["70%", "62%"],
          ["38%", "70%"],
        ].map(([l, t], i) => (
          <div key={i} className="absolute size-2 rounded-full ring-2 ring-white" style={{ left: l, top: t, background: to }} />
        ))}
      </div>
      <div className="space-y-1.5">
        {[
          ["🍋", "Lemons", "300 m"],
          ["🥭", "Mangoes", "0.8 km"],
          ["🌿", "Curry leaves", "1.2 km"],
        ].map(([e, n, d]) => (
          <div key={n} className="flex items-center gap-1.5 rounded-lg border border-zinc-100 p-1.5">
            <span className="grid size-5 place-items-center rounded-md bg-zinc-50 sm:size-6">{e}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-zinc-800">{n}</p>
              <p className="text-zinc-400">{d} away</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  flyden: ({ from }) => (
    <div className="space-y-2">
      <div className="flex items-center gap-2 rounded-lg border border-zinc-100 p-2">
        <span className="font-semibold text-zinc-900">BLR</span>
        <span className="text-zinc-300">⟶</span>
        <span className="font-semibold text-zinc-900">GOI</span>
        <span className="ml-auto rounded-md px-2 py-0.5 font-medium text-white" style={{ background: from }}>
          Search
        </span>
      </div>
      {[
        ["06:10", "07:25", "1h 15m", "₹3,240"],
        ["09:45", "11:05", "1h 20m", "₹2,980"],
        ["18:30", "19:50", "1h 20m", "₹3,610"],
      ].map(([a, b, d, p], i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-zinc-100 px-2 py-1.5">
          <span className="font-medium text-zinc-800">{a}</span>
          <span className="flex flex-1 items-center gap-1 text-zinc-300">
            <span className="h-px flex-1 bg-zinc-200" />
            <span className="text-zinc-400">{d}</span>
            <span className="h-px flex-1 bg-zinc-200" />
          </span>
          <span className="font-medium text-zinc-800">{b}</span>
          <span className="ml-1 font-semibold" style={{ color: i === 1 ? from : undefined }}>
            {p}
          </span>
        </div>
      ))}
    </div>
  ),
  clippet: ({ from, to }) => (
    <div className="grid grid-cols-3 gap-2">
      {["Logo design", "UI / UX", "Video edit", "Branding", "Illustration", "Motion"].map((s, i) => (
        <div
          key={s}
          className={`rounded-lg border p-1.5 ${i < 3 ? "border-dashed" : "border-zinc-100"}`}
          style={i < 3 ? { borderColor: `${from}80` } : undefined}
        >
          <div className="mb-1.5 h-8 rounded-md sm:h-12" style={{ background: `linear-gradient(135deg, ${from}${i % 2 ? "26" : "40"}, ${to}26)` }} />
          <p className="truncate font-medium text-zinc-800">{s}</p>
          <Bar w="60%" h="h-1" />
        </div>
      ))}
      <div className="col-span-3 flex gap-1.5">
        <span className="rounded-full px-1.5 py-0.5 font-mono text-white" style={{ background: from }}>
          @mf/catalog
        </span>
        <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 font-mono text-zinc-400">@mf/checkout</span>
        <span className="rounded-full border border-zinc-200 px-1.5 py-0.5 font-mono text-zinc-400">@mf/auth</span>
      </div>
    </div>
  ),
  fourr: ({ from, to }) => {
    const stages = ["Lead", "Opp.", "Assign", "Inspect", "Cost", "Quote", "Pickup"];
    return (
      <div className="space-y-2.5">
        <div className="flex items-center gap-1">
          {stages.map((s, i) => (
            <div key={s} className="flex-1">
              <div
                className="h-1.5 rounded-full"
                style={{ background: i < 5 ? `linear-gradient(90deg, ${from}, ${to})` : "#f4f4f5", opacity: i < 5 ? 0.5 + i * 0.1 : 1 }}
              />
              <p className={`mt-1 truncate text-center ${i === 4 ? "font-semibold text-zinc-900" : "text-zinc-400"}`}>{s}</p>
            </div>
          ))}
        </div>
        {[
          ["Steel scrap · Peenya", "Cost sheet", "64%"],
          ["E-waste lot · Whitefield", "Quotation", "80%"],
          ["Copper cable · Hosur", "Inspection", "48%"],
        ].map(([n, st, w]) => (
          <div key={n} className="flex items-center gap-2 rounded-lg border border-zinc-100 px-2 py-1.5">
            <span className="size-1.5 rounded-full" style={{ background: from }} />
            <span className="min-w-0 flex-1 truncate font-medium text-zinc-800">{n}</span>
            <span className="hidden w-16 sm:block">
              <Bar w={w} c="bg-zinc-200" />
            </span>
            <span className="rounded-full bg-zinc-50 px-1.5 py-0.5 text-zinc-500">{st}</span>
          </div>
        ))}
      </div>
    );
  },
};
