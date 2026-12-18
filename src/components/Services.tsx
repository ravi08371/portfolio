import { Building2, Cloud, Gauge, Layers, Plug, Sparkles, type LucideIcon } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

const icons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  layers: Layers,
  building: Building2,
  sparkles: Sparkles,
  plug: Plug,
  gauge: Gauge,
  cloud: Cloud,
};

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What I can do"
            title={
              <>
                Hand me the <Accent>messy</Accent> problem.
              </>
            }
          />
          <p className="mb-16 hidden font-mono text-xs text-zinc-400 max-md:block" aria-hidden>
            Swipe →
          </p>
        </div>

        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal
                as="li"
                key={s.title}
                delay={(i % 3) * 80}
                className="group w-[78%] shrink-0 snap-start rounded-3xl border border-zinc-200 bg-[#fbfbfc] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-500/5 sm:w-[45%] md:w-auto"
              >
                <span className="grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 transition-colors group-hover:border-transparent group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-zinc-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{s.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
