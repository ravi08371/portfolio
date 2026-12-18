import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AskButton } from "@/components/AskButton";
import { ProjectCover } from "@/components/ProjectCover";
import { Reveal } from "@/components/Reveal";
import { profile, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: case study`,
    description: p.summary,
    openGraph: { title: `${p.name} · ${profile.name}`, description: p.summary },
  };
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { k: "Role", v: p.role },
    { k: "Timeline", v: p.year },
    { k: "Type", v: p.tags.join(" · ") },
  ];

  return (
    <article className="pt-28 sm:pt-32">
      <header className="mx-auto max-w-6xl px-5 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-600 transition hover:text-zinc-900"
        >
          <ArrowLeft className="size-4" /> All work
        </Link>

        <Reveal className="mt-10 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            Case study · {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.035em] text-zinc-900 sm:text-7xl">{p.name}</h1>
          <p className="mt-6 text-xl leading-relaxed text-zinc-600 sm:text-2xl">{p.tagline}</p>
        </Reveal>

        <Reveal delay={100}>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-zinc-200 py-6 sm:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">{m.k}</dt>
                <dd className="mt-1 text-[15px] font-medium text-zinc-900">{m.v}</dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">Live</dt>
              <dd className="mt-1 text-[15px] font-medium text-zinc-900">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                    {p.urlLabel} <ArrowUpRight className="size-3.5" />
                  </a>
                ) : (
                  <span className="text-zinc-500">Private / client work</span>
                )}
              </dd>
            </div>
          </dl>
        </Reveal>
      </header>

      <Reveal className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        <div className="group">
          <ProjectCover project={p} large />
        </div>
      </Reveal>

      <div className="mx-auto mt-20 grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 space-y-2 text-sm">
            {[
              ["overview", "Overview"],
              ["problem", "The problem"],
              ["built", "What I built"],
              ["under-the-hood", "Under the hood"],
              ...(p.results ? [["results", "Results"]] : []),
              ["stack", "Stack"],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="block text-zinc-500 transition hover:text-zinc-900">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="max-w-3xl space-y-20">
          <Section id="overview" title="Overview">
            <p className="text-xl leading-relaxed text-zinc-700">{p.summary}</p>
          </Section>

          <Section id="problem" title="The problem">
            <p className="text-lg leading-relaxed text-zinc-600">{p.problem}</p>
          </Section>

          <Section id="built" title="What I built">
            <div className="grid gap-4 sm:grid-cols-2">
              {p.built.map((b, i) => (
                <Reveal key={b.title} delay={(i % 2) * 80} className="rounded-3xl border border-zinc-200 bg-white p-6">
                  <span className="font-mono text-xs text-gradient">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{b.body}</p>
                </Reveal>
              ))}
            </div>
          </Section>

          <Section id="under-the-hood" title="Under the hood">
            <ul className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 font-mono text-[13px] leading-relaxed text-zinc-300 sm:p-8">
              {p.architecture.map((a) => (
                <li key={a} className="flex gap-3 py-1.5">
                  <span className="text-violet-400">▸</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Section>

          {p.results && (
            <Section id="results" title="Results">
              <dl className="grid gap-4 sm:grid-cols-2">
                {p.results.map((r) => (
                  <div key={r.label} className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6">
                    <dt className="order-2 mt-1 text-zinc-600">{r.label}</dt>
                    <dd className="order-1 text-5xl font-semibold tracking-tight text-gradient">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          <Section id="stack" title="Stack">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm text-zinc-700">
                  {s}
                </li>
              ))}
            </ul>
            <AskButton
              question={`Tell me about ${p.name}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-900"
            >
              ✦ Ask my AI about {p.name}
            </AskButton>
          </Section>
        </div>
      </div>

      {/* Next project */}
      <div className="mx-auto mt-28 max-w-6xl px-5 pb-8 sm:px-8">
        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col justify-between gap-6 rounded-[2rem] border border-zinc-200 bg-white p-8 transition hover:border-zinc-300 hover:shadow-xl sm:flex-row sm:items-end sm:p-10"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">Next project</p>
            <p className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">{next.name}</p>
            <p className="mt-2 max-w-xl text-zinc-600">{next.tagline}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-zinc-900 text-white transition group-hover:bg-brand">
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <Reveal>
        <h2 className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
          <span className="h-px w-6 bg-brand" aria-hidden />
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
