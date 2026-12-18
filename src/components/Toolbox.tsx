import { Fragment, type ReactNode } from "react";
import { profile, skills } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ScriptLabel } from "./ui";

const KEY_COLORS = ["#7C5CFA", "#E8590C", "#0E9F6E", "#D6336C", "#1C7ED6", "#B8860B"];

const key = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z]+/g, "_")
    .replace(/^_|_$/g, "");

const Str = ({ s }: { s: string }) => <span className="text-[#0E9F6E]">&quot;{s}&quot;</span>;
const K = ({ k, color = "var(--color-violet)" }: { k: string; color?: string }) => (
  <span style={{ color }}>&quot;{k}&quot;</span>
);

/** Skills, presented as Ravi's package.json. */
export function Toolbox() {
  const rows: { indent: number; content: ReactNode }[] = [
    { indent: 0, content: "{" },
    { indent: 1, content: <><K k="name" />: <Str s="ravi-singh" />,</> },
    {
      indent: 1,
      content: (
        <>
          <K k="version" />: <Str s={`${profile.experience}.0`} />, <span className="text-zinc-400">{"// years in production"}</span>
        </>
      ),
    },
    { indent: 1, content: <><K k="description" />: <Str s="Full stack developer. Ships to production." />,</> },
    ...skills.map((g, gi) => ({
      indent: 1,
      content: (
        <>
          <K k={key(g.group)} color={KEY_COLORS[gi % KEY_COLORS.length]} />: [
          {g.items.map((item, i) => (
            <Fragment key={item}>
              <span className="whitespace-nowrap">
                <Str s={item} />
                {i < g.items.length - 1 ? "," : ""}
              </span>
              {i < g.items.length - 1 ? " " : ""}
            </Fragment>
          ))}
          ],
        </>
      ),
    })),
    {
      indent: 1,
      content: (
        <>
          <K k="scripts" />: {"{ "}
          <K k="hire" color="#1C7ED6" />:{" "}
          <a href={`mailto:${profile.email}`} className="underline decoration-dotted underline-offset-4 hover:opacity-70">
            <Str s={`mailto:${profile.email}`} />
          </a>
          {" }"}
        </>
      ),
    },
    { indent: 0, content: "}" },
  ];

  return (
    <section id="skills" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ScriptLabel>the toolbox</ScriptLabel>
        <p className="font-mono text-sm text-zinc-500">{"// what I reach for, day to day"}</p>
      </div>

      <Reveal className="mt-12 overflow-hidden border-[2.5px] border-ink bg-white shadow-[8px_8px_0_#111214]">
        <div className="flex items-center border-b-[2.5px] border-ink bg-zinc-50">
          <span className="flex items-center gap-2 border-r-[2.5px] border-ink bg-white px-4 py-2.5 font-mono text-sm font-semibold">
            <span className="size-2.5 rounded-sm bg-[#cb3837]" aria-hidden />
            package.json
          </span>
          <span className="hidden px-4 font-mono text-sm text-zinc-400 sm:block">resume.pdf</span>
          <span className="hidden px-4 font-mono text-sm text-zinc-400 sm:block">.env.example</span>
        </div>

        <div className="py-5 pr-5 font-mono text-[13px] leading-7 sm:text-[15px] sm:leading-8">
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[3rem_1fr]">
              <span className="pr-3 text-right text-zinc-300 select-none" aria-hidden>
                {i + 1}
              </span>
              <span style={{ paddingLeft: `${r.indent * 1.25}rem` }} className="min-w-0 break-words">
                {r.content}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
