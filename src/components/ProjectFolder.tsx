import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { projectThemes } from "@/lib/data";
import { ProjectMock } from "./ProjectMock";
import { Bars } from "./ui";

const TAB_X = ["lg:left-0", "lg:left-[20%]", "lg:left-[40%]", "lg:left-[20%]", "lg:left-0"];

/** One project as a bold colour "folder": tab on top, story left, visual right. */
export function ProjectFolder({ project: p, index }: { project: Project; index: number }) {
  const t = projectThemes[p.slug];
  const light = t.fg === "ink";
  const text = light ? "text-ink" : "text-white";
  const sub = light ? "text-ink/80" : "text-white/85";
  const tabClip = TAB_X[index % TAB_X.length] === "lg:left-0" ? "tab-left" : "tab-left lg:tab-mid";

  return (
    <article className="group relative pt-14">
      <div
        className={`absolute top-0 left-0 flex h-[3.6rem] w-[17rem] items-center gap-3 pl-7 font-mono text-sm tracking-[0.28em] uppercase sm:w-[19rem] lg:justify-center lg:pl-0 ${TAB_X[index % TAB_X.length]} ${tabClip} ${text}`}
        style={{ background: t.bg }}
      >
        <Bars className="h-3 w-3.5" />
        Project {String(index + 1).padStart(2, "0")}
      </div>

      <div className={`grid lg:grid-cols-2 ${text}`} style={{ background: t.bg }}>
        {/* Story */}
        <div className="flex flex-col p-6 sm:p-10">
          <p className="flex items-center gap-3 font-mono text-sm tracking-[0.2em]">
            <span className="size-2.5 rounded-full bg-current" aria-hidden />
            {p.year}
          </p>
          <h3 className="mt-4 text-[3.2rem] leading-[0.95] font-semibold tracking-[-0.05em] sm:text-7xl">
            <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">
              {p.name}
            </Link>
          </h3>
          <p className={`mt-6 max-w-md text-xl leading-snug font-medium tracking-tight sm:text-2xl ${sub}`}>{p.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <span className="border-b-2 border-current pb-1.5 font-mono text-sm tracking-[0.25em] uppercase">
              View project <span aria-hidden>↗</span>
            </span>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative z-10 font-mono text-sm tracking-[0.2em] uppercase underline-offset-4 hover:underline ${sub}`}
              >
                {p.urlLabel} ↗
              </a>
            )}
          </div>

          <ul className="mt-12 flex flex-wrap gap-3 lg:mt-auto lg:pt-16">
            {p.tags.map((tag) => (
              <li
                key={tag}
                className="tag-folder bg-ink px-5 pt-[1.15rem] pb-3 font-mono text-xs tracking-[0.22em] uppercase sm:text-[13px]"
                style={{ color: t.tagText }}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="p-3 pt-0 sm:p-4 lg:pt-4">
          <div className="relative flex h-full min-h-[280px] items-center justify-center p-5 sm:min-h-[400px] sm:p-10" style={{ background: t.panel }}>
            {p.image ? (
              <Image
                src={p.image}
                alt={`${p.name} website`}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full max-w-[520px]">
                <ProjectMock project={p} />
              </div>
            )}

            <span className="absolute top-3 right-3 z-10 flex items-center gap-2 bg-ink px-2 py-1.5 font-mono text-[11px] tracking-widest uppercase sm:top-5 sm:right-5">
              <span className="px-1.5 py-0.5 text-ink" style={{ background: t.bg }}>
                {p.image ? "Live" : "TSX"}
              </span>
              <span style={{ color: t.bg === "#111214" ? "#fff" : t.tagText }}>{p.image ? p.urlLabel : "preview.tsx"}</span>
            </span>

            {/* Screenshot-tool corner brackets */}
            {["top-1.5 left-1.5 border-t-[3px] border-l-[3px]", "top-1.5 right-1.5 border-t-[3px] border-r-[3px]", "bottom-1.5 left-1.5 border-b-[3px] border-l-[3px]", "bottom-1.5 right-1.5 border-b-[3px] border-r-[3px]"].map((c) => (
              <span key={c} className={`absolute z-10 size-5 border-ink ${c}`} aria-hidden />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
