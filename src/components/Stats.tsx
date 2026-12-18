import { stats } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Stats() {
  return (
    <section aria-label="At a glance" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="flex flex-col bg-white p-6 sm:p-8">
            <dt className="order-2 mt-2 text-sm leading-snug text-zinc-500">{s.label}</dt>
            <dd className="order-1 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
              {s.value}
              <span className="text-gradient ml-0.5 text-2xl sm:text-3xl">{s.unit}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
