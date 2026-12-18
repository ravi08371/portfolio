import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { ProjectCover } from "./ProjectCover";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

export function Work() {
  return (
    <section id="work" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Five products, built <Accent>end to end.</Accent>
            </>
          }
          intro="From the database schema to the last loading state. Each one has a short case study: the problem, what I built and how it works under the hood."
        />

        <ol className="space-y-6 md:space-y-8">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <article className="group relative grid items-center gap-6 rounded-[2rem] border border-zinc-200 bg-[#fbfbfc] p-4 transition-all duration-500 hover:border-zinc-300 hover:shadow-[0_30px_80px_-30px_rgb(0_0_0/0.18)] sm:p-5 md:grid-cols-2 md:gap-10 md:p-6">
                <div className={i % 2 ? "md:order-2" : ""}>
                  <ProjectCover project={p} />
                </div>

                <div className="px-2 pb-3 md:px-2 md:py-4">
                  <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-zinc-300" />
                    <span>{p.year}</span>
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                    <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[2rem]">
                      {p.name}
                    </Link>
                  </h3>

                  <p className="mt-3 text-[17px] leading-relaxed text-zinc-600">{p.tagline}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 font-mono text-xs leading-relaxed text-zinc-400">
                    {p.stack.slice(0, 6).join(" · ")}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                      Read case study
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-1 text-sm text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline"
                      >
                        {p.urlLabel} <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
