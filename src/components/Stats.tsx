import { stats } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Stats() {
  return (
    <section aria-label="At a glance" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-10">
      <dl className="grid grid-cols-2 gap-y-14 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="flex flex-col items-center text-center">
            <dt className="order-2 mt-4 font-mono text-[11px] tracking-[0.28em] text-zinc-500 uppercase sm:text-sm">{s.label}</dt>
            <dd className="order-1 text-[4.5rem] leading-none font-bold tracking-[-0.06em] sm:text-8xl">
              {s.value}
              <span className="ml-1 align-baseline text-[0.42em] font-semibold tracking-normal text-zinc-400">{s.suffix}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
