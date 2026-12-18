"use client";

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { siNextdotjs, siNodedotjs, siPostgresql, siReact, siTypescript, type SimpleIcon } from "simple-icons";
import { Chai, ScriptLabel } from "./ui";

const Logo = ({ icon, color = `#${icon.hex}`, className = "size-8" }: { icon: SimpleIcon; color?: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden>
    <path d={icon.path} />
  </svg>
);

type Sticker = { id: string; x: number; y: number; r: number; label: string; node: ReactNode };

// x / y are % of the lid; r is the starting tilt.
const STICKERS: Sticker[] = [
  {
    id: "next", x: 6, y: 8, r: -8, label: "Next.js",
    node: <span className="grid size-20 place-items-center rounded-full border-4 border-white bg-black sm:size-24"><Logo icon={siNextdotjs} color="#fff" className="size-12 sm:size-14" /></span>,
  },
  {
    id: "works", x: 27, y: 12, r: 4, label: "it works on my machine",
    node: (
      <span className="block rounded-xl border-[3px] border-ink bg-white px-3 py-2 font-mono text-[11px] leading-tight font-bold text-ink sm:text-xs">
        <span className="mr-1 inline-grid size-4 place-items-center rounded-full bg-green text-[10px] text-white">✓</span>
        it works on
        <br />
        my machine
      </span>
    ),
  },
  {
    id: "chai", x: 62, y: 6, r: -5, label: "chai > coffee",
    node: (
      <span className="flex items-center gap-2 rounded-full border-[3px] border-ink bg-yellow py-1.5 pr-4 pl-2 font-display text-sm font-extrabold text-ink uppercase sm:text-base">
        <Chai className="size-8" steam={false} /> chai &gt; coffee
      </span>
    ),
  },
  {
    id: "ts", x: 84, y: 30, r: 10, label: "TypeScript",
    node: <span className="grid size-16 place-items-center rounded-lg border-4 border-white bg-[#3178C6] sm:size-20"><Logo icon={siTypescript} color="#fff" className="size-9 sm:size-11" /></span>,
  },
  {
    id: "force", x: 6, y: 46, r: 6, label: "git push --force",
    node: (
      <span className="block -skew-x-6 border-[3px] border-ink bg-pink px-3 py-2 font-mono text-xs font-bold text-white shadow-[4px_4px_0_#111214] sm:text-sm">
        git push --force
        <span className="block text-[10px] font-normal opacity-80">(sorry, team)</span>
      </span>
    ),
  },
  {
    id: "react", x: 36, y: 40, r: -12, label: "React",
    node: <span className="grid size-[4.5rem] place-items-center rounded-full border-4 border-[#61DAFB] bg-[#20232a] sm:size-20"><Logo icon={siReact} className="size-10 sm:size-12" /></span>,
  },
  {
    id: "404", x: 55, y: 44, r: 5, label: "404 sleep not found",
    node: (
      <span className="block rounded-md border-[3px] border-ink bg-violet px-3 py-2 text-center font-display font-extrabold text-white">
        <span className="block text-2xl leading-none">404</span>
        <span className="block font-mono text-[10px] font-bold tracking-wider uppercase">sleep not found</span>
      </span>
    ),
  },
  {
    id: "node", x: 80, y: 62, r: -6, label: "Node.js",
    node: (
      <span className="grid size-20 place-items-center bg-[#5FA04E] [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] sm:size-24">
        <Logo icon={siNodedotjs} color="#fff" className="size-10 sm:size-12" />
      </span>
    ),
  },
  {
    id: "blr", x: 22, y: 70, r: -4, label: "Namma Bengaluru",
    node: (
      <span className="block rounded-full border-[3px] border-ink bg-orange px-4 py-2 font-script text-xl leading-none font-bold text-white sm:text-2xl">
        📍 namma Bengaluru
      </span>
    ),
  },
  {
    id: "rag", x: 52, y: 74, r: 8, label: "RAG & roll",
    node: (
      <span className="block rounded-lg border-[3px] border-ink bg-green px-3 py-1.5 font-display text-lg font-extrabold text-ink uppercase sm:text-xl">
        RAG &amp; roll 🤘
      </span>
    ),
  },
  {
    id: "pg", x: 70, y: 20, r: 14, label: "PostgreSQL",
    node: <span className="grid size-14 place-items-center rounded-full border-4 border-white bg-[#336791] sm:size-16"><Logo icon={siPostgresql} color="#fff" className="size-8 sm:size-9" /></span>,
  },
  {
    id: "lgtm", x: 3, y: 76, r: -14, label: "LGTM stamp",
    node: (
      <span className="grid size-[4.5rem] place-items-center rounded-full border-[3px] border-dashed border-[#ff6b81] font-display text-lg font-black text-[#ff6b81] sm:size-20">
        LGTM
      </span>
    ),
  },
];

type Offset = { dx: number; dy: number; z: number; r: number };

/** A laptop lid covered in stickers you can drag around. */
export function LaptopLid() {
  const lid = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const top = useRef(STICKERS.length);
  const [pos, setPos] = useState<Record<string, Offset>>({});
  const [moved, setMoved] = useState(false);

  const get = (s: Sticker): Offset => pos[s.id] ?? { dx: 0, dy: 0, z: 0, r: s.r };

  const onDown = (s: Sticker) => (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const cur = get(s);
    drag.current = { id: s.id, sx: e.clientX, sy: e.clientY, ox: cur.dx, oy: cur.dy };
    top.current += 1;
    setPos((p) => ({ ...p, [s.id]: { ...cur, z: top.current, r: 0 } }));
  };

  const onMove = (s: Sticker) => (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== s.id || !lid.current) return;
    const box = lid.current.getBoundingClientRect();
    // keep at least part of the sticker on the lid
    const maxX = box.width * (1 - s.x / 100) - 30;
    const minX = -box.width * (s.x / 100) - 30;
    const maxY = box.height * (1 - s.y / 100) - 30;
    const minY = -box.height * (s.y / 100) - 30;
    const dx = Math.min(maxX, Math.max(minX, d.ox + e.clientX - d.sx));
    const dy = Math.min(maxY, Math.max(minY, d.oy + e.clientY - d.sy));
    setPos((p) => ({ ...p, [s.id]: { ...p[s.id], dx, dy } }));
    setMoved(true);
  };

  const onUp = (s: Sticker) => () => {
    if (drag.current?.id !== s.id) return;
    drag.current = null;
    // land with a fresh little tilt
    setPos((p) => ({ ...p, [s.id]: { ...p[s.id], r: ((s.r * 7) % 9) - 4 } }));
  };

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ScriptLabel>my laptop lid</ScriptLabel>
        <div className="flex items-center gap-4 font-mono text-sm text-zinc-500">
          <span>{"// drag the stickers around"}</span>
          {moved && (
            <button
              type="button"
              onClick={() => {
                setPos({});
                setMoved(false);
              }}
              className="border-2 border-ink bg-white px-2.5 py-1 text-xs text-ink shadow-[3px_3px_0_#111214] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              reset
            </button>
          )}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[920px]">
        <div
          ref={lid}
          className="relative aspect-[4/3] overflow-hidden rounded-[22px] border-[3px] border-ink bg-[radial-gradient(120%_90%_at_30%_20%,#3a3c44,#24252b)] shadow-[10px_10px_0_#111214] select-none sm:aspect-[16/10] sm:rounded-[30px]"
        >
          {/* glowing "logo" in the middle of the lid */}
          <span
            className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 font-display text-xl font-black text-white/70 shadow-[0_0_40px_10px_rgb(255_255_255/0.08)] sm:size-20 sm:text-2xl"
            aria-hidden
          >
            RS
          </span>

          {STICKERS.map((s) => {
            const o = get(s);
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Sticker: ${s.label}`}
                onPointerDown={onDown(s)}
                onPointerMove={onMove(s)}
                onPointerUp={onUp(s)}
                onPointerCancel={onUp(s)}
                className="absolute cursor-grab touch-none drop-shadow-[0_6px_6px_rgb(0_0_0/0.35)] transition-[rotate] duration-200 active:cursor-grabbing max-sm:scale-[0.72] max-sm:origin-top-left"
                style={
                  {
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    translate: `${o.dx}px ${o.dy}px`,
                    rotate: `${o.r}deg`,
                    zIndex: o.z || undefined,
                  } as CSSProperties
                }
              >
                {s.node}
              </button>
            );
          })}
        </div>
        {/* hinge + base */}
        <div className="mx-auto h-3 w-[86%] rounded-b-xl border-x-[3px] border-b-[3px] border-ink bg-zinc-300" aria-hidden />
      </div>
    </section>
  );
}
