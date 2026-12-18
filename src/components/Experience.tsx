import { Briefcase } from "lucide-react";
import { commits, experience } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

const typeColor: Record<string, string> = {
  head: "text-green-400",
  feat: "text-violet-300",
  init: "text-cyan-300",
};

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        eyebrow="Experience"
        title={
          <>
            The plot so far, as a <Accent>git log.</Accent>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
        {/* Role card */}
        <Reveal className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-white">
              <Briefcase className="size-5" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-zinc-900">{experience.title}</h3>
              <p className="text-zinc-600">
                {experience.company} · {experience.location}
              </p>
              <p className="mt-1 font-mono text-xs text-zinc-400">{experience.period}</p>
            </div>
          </div>
          <ul className="mt-7 space-y-4">
            {experience.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-zinc-600">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Terminal */}
        <Reveal delay={120} className="overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950 shadow-2xl shadow-zinc-900/20">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-zinc-500">~/ravi — zsh</span>
          </div>
          <div className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed sm:p-7">
            <p className="text-zinc-500">
              <span className="text-green-400">➜</span> <span className="text-cyan-300">career</span> git log --oneline
            </p>
            <ol className="mt-4 space-y-3">
              {commits.map((c, i) => (
                <li key={c.hash} className="grid grid-cols-[auto_1fr] gap-x-3">
                  <span className="text-amber-300">{c.hash}</span>
                  <span className="text-zinc-300">
                    {i === 0 && <span className="text-cyan-300">(HEAD → main) </span>}
                    <span className={typeColor[c.type] ?? "text-zinc-300"}>
                      {c.type === "head" ? "chore" : c.type}
                      {"scope" in c && c.scope ? `(${c.scope})` : ""}:
                    </span>{" "}
                    {c.msg}
                    <span className="ml-2 text-zinc-600">· {c.date}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-zinc-500">
              <span className="text-green-400">➜</span> <span className="text-cyan-300">career</span> git checkout -b{" "}
              <span className="text-white">your-team</span>
              <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-zinc-300" aria-hidden />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
