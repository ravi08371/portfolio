import { principles } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

export function Principles() {
  return (
    <section id="principles" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How I work"
          title={
            <>
              Software that doesn&apos;t <Accent>surprise</Accent> you.
            </>
          }
        />
        <ol className="grid gap-px overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-200 sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 80} className="bg-white p-7 sm:p-9">
              <span className="font-mono text-sm text-gradient">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-zinc-900">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-600">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
