import { timeline } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ScriptLabel } from "./ui";

// A slightly wobbly, hand-drawn looking line (deterministic, so SSR == client).
function wobble(width: number, y: number, step = 40) {
  let d = `M0 ${y}`;
  for (let x = step, i = 0; x <= width; x += step, i++) {
    const dy = [1.4, -1.1, 0.8, -1.6, 1.1, -0.6][i % 6];
    d += ` Q ${x - step / 2} ${y + dy * 2} ${x} ${y + dy * 0.4}`;
  }
  return d;
}

export function Timeline() {
  return (
    <section id="experience" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
      <ScriptLabel>the plot so far</ScriptLabel>

      {/* Desktop: horizontal */}
      <Reveal className="relative mt-16 hidden md:block">
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none" className="absolute top-[6px] left-[10%] h-5 w-[80%] text-ink" aria-hidden>
          <path d={wobble(1000, 10)} stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute top-[6px] left-0 h-5 w-[10%]" aria-hidden>
          <path d="M0 10 L100 10" stroke="#a1a1aa" strokeWidth="2.5" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative grid grid-cols-5">
          {timeline.map((t) => (
            <li key={t.when} className="flex flex-col items-center px-2 text-center">
              <span
                className={`relative z-10 mt-[7px] size-4 rounded-full border-[3px] border-ink ${t.next ? "bg-white" : "bg-ink"}`}
                aria-hidden
              />
              <p className={`mt-8 font-mono text-sm tracking-[0.25em] uppercase ${t.next ? "text-green" : "text-zinc-500"}`}>{t.when}</p>
              <p className={`mt-3 text-xl leading-tight font-semibold tracking-tight ${t.next ? "text-green" : ""}`}>{t.title}</p>
              {t.where && <p className="mt-2 text-[15px] text-zinc-500">{t.where}</p>}
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Mobile: vertical */}
      <ol className="relative mt-12 ml-2 space-y-9 border-l-[3px] border-ink pl-8 md:hidden">
        {timeline.map((t) => (
          <Reveal as="li" key={t.when} className="relative">
            <span
              className={`absolute top-1 -left-[43px] size-4 rounded-full border-[3px] border-ink ${t.next ? "bg-white" : "bg-ink"}`}
              aria-hidden
            />
            <p className={`font-mono text-xs tracking-[0.25em] uppercase ${t.next ? "text-green" : "text-zinc-500"}`}>{t.when}</p>
            <p className={`mt-1.5 text-xl font-semibold tracking-tight ${t.next ? "text-green" : ""}`}>{t.title}</p>
            {t.where && <p className="mt-1 text-zinc-500">{t.where}</p>}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
