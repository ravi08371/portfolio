import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskButton } from "@/components/AskButton";
import { ProjectMock } from "@/components/ProjectMock";
import { Reveal } from "@/components/Reveal";
import { Bars, Chai, ScriptLabel, StickerFace } from "@/components/ui";
import { profile, projects, projectThemes } from "@/lib/data";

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

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mt-24">
      <Reveal>
        <ScriptLabel>{label}</ScriptLabel>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  );
}

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const t = projectThemes[p.slug];
  const next = projects[(index + 1) % projects.length];
  const nt = projectThemes[next.slug];
  const light = t.fg === "ink";
  const text = light ? "text-ink" : "text-white";

  const meta = [
    { k: "Role", v: p.role },
    { k: "Timeline", v: p.year },
    { k: "Type", v: p.tags.join(" · ") },
  ];

  return (
    <article className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-10 sm:pt-14">
      <Link href="/#work" className="group inline-block">
        <StickerFace variant="yellow" tilt={-1.5} innerClassName="font-mono text-xs font-semibold tracking-[0.2em] uppercase">
          ← All work
        </StickerFace>
      </Link>

      {/* Folder header */}
      <header className="relative mt-14 pt-14">
        <div className={`tab-left absolute top-0 left-0 flex h-[3.6rem] w-[18rem] items-center gap-3 pl-7 font-mono text-sm tracking-[0.28em] uppercase ${text}`} style={{ background: t.bg }}>
          <Bars className="h-3 w-3.5" />
          Case study {String(index + 1).padStart(2, "0")}
        </div>
        <div className={`p-6 sm:p-10 ${text}`} style={{ background: t.bg }}>
          <p className="flex items-center gap-3 font-mono text-sm tracking-[0.2em]">
            <span className="size-2.5 rounded-full bg-current" aria-hidden />
            {p.year}
          </p>
          <h1 className="mt-4 text-[3.4rem] leading-[0.92] font-semibold tracking-[-0.055em] sm:text-8xl">{p.name}</h1>
          <p className={`mt-6 max-w-3xl text-xl leading-snug font-medium sm:text-3xl ${light ? "text-ink/80" : "text-white/85"}`}>{p.tagline}</p>

          <dl className="mt-10 grid gap-6 border-t-2 border-current/25 pt-6 sm:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="font-mono text-[11px] tracking-[0.25em] uppercase opacity-70">{m.k}</dt>
                <dd className="mt-1 font-semibold">{m.v}</dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[11px] tracking-[0.25em] uppercase opacity-70">Live</dt>
              <dd className="mt-1 font-semibold">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {p.urlLabel} ↗
                  </a>
                ) : (
                  "Private / client work"
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-8 p-3 sm:p-4" style={{ background: t.panel }}>
            <div className="relative flex min-h-[260px] items-center justify-center p-4 sm:min-h-[480px] sm:p-10">
              {p.image ? (
                <Image src={p.image} alt={`${p.name} website`} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-left-top" preload />
              ) : (
                <div className="w-full max-w-2xl">
                  <ProjectMock project={p} />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl">
        <Section label="the gist">
          <p className="text-2xl leading-snug font-medium tracking-tight sm:text-3xl">{p.summary}</p>
        </Section>

        <Section label="the problem">
          <p className="text-lg leading-relaxed text-zinc-600 sm:text-xl">{p.problem}</p>
        </Section>

        <Section label="what I built">
          <div className="grid gap-6 sm:grid-cols-2">
            {p.built.map((b, i) => (
              <div key={b.title} className="border-[2.5px] border-ink bg-white p-6 shadow-[6px_6px_0_#111214]">
                <span
                  className={`inline-grid size-9 place-items-center border-2 border-ink font-display font-black ${text}`}
                  style={{ background: t.bg }}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-zinc-600">{b.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section label="under the hood">
          <div className="overflow-hidden border-[2.5px] border-ink bg-ink shadow-[6px_6px_0_rgb(0_0_0/0.25)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-zinc-500">~/{p.slug}/ARCHITECTURE.md</span>
            </div>
            <ul className="p-6 font-mono text-[13px] leading-relaxed text-zinc-300 sm:p-8 sm:text-sm">
              {p.architecture.map((a) => (
                <li key={a} className="flex gap-3 py-1.5">
                  <span style={{ color: t.tagText }}>▸</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {p.results && (
          <Section label="the results">
            <dl className="grid gap-10 sm:grid-cols-2">
              {p.results.map((r) => (
                <div key={r.label} className="flex flex-col">
                  <dt className="order-2 mt-3 font-mono text-sm tracking-[0.25em] text-zinc-500 uppercase">{r.label}</dt>
                  <dd className="order-1 text-8xl leading-none font-bold tracking-[-0.06em]">{r.value}</dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        <Section label="the stack">
          <ul className="flex flex-wrap gap-3">
            {p.stack.map((s) => (
              <li key={s} className="border-2 border-ink bg-white px-3.5 py-1.5 font-mono text-sm">
                {s}
              </li>
            ))}
          </ul>
          <AskButton question={`Tell me about ${p.name}`} className="group mt-12 inline-block">
            <StickerFace
              variant="violet"
              tilt={-1}
              icon={
                <span className="grid size-8 place-items-center rounded-full border-2 border-ink bg-white">
                  <Chai className="size-5" steam={false} />
                </span>
              }
              innerClassName="font-bold"
            >
              Ask Chai about {p.name}
            </StickerFace>
          </AskButton>
        </Section>
      </div>

      {/* Next project folder */}
      <Link href={`/work/${next.slug}`} className="group relative mt-32 block pt-14">
        <span
          className={`tab-left absolute top-0 left-0 flex h-[3.6rem] w-[16rem] items-center gap-3 pl-7 font-mono text-sm tracking-[0.28em] uppercase ${nt.fg === "ink" ? "text-ink" : "text-white"}`}
          style={{ background: nt.bg }}
        >
          <Bars className="h-3 w-3.5" /> Next up
        </span>
        <span
          className={`flex flex-col justify-between gap-6 p-8 transition-[padding] sm:flex-row sm:items-end sm:p-10 sm:group-hover:pb-14 ${nt.fg === "ink" ? "text-ink" : "text-white"}`}
          style={{ background: nt.bg }}
        >
          <span>
            <span className="block text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">{next.name}</span>
            <span className="mt-3 block max-w-xl text-lg opacity-85">{next.tagline}</span>
          </span>
          <span className="border-b-2 border-current pb-1.5 font-mono text-sm tracking-[0.25em] whitespace-nowrap uppercase">View project ↗</span>
        </span>
      </Link>
    </article>
  );
}
