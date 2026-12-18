import { skills } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        eyebrow="Skills"
        title={
          <>
            The <Accent>toolbox.</Accent>
          </>
        }
        intro="What I reach for day to day, grouped by where it lives in the stack."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 80} className="rounded-3xl border border-zinc-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              {g.group}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-zinc-200 bg-[#fbfbfc] px-3 py-1.5 text-[13px] text-zinc-700 transition-colors hover:border-violet-300 hover:text-zinc-900"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
