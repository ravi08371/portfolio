import Image from "next/image";
import type { ReactNode } from "react";
import photo from "../../public/ravi.jpg";
import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ScriptLabel, StickerFace } from "./ui";

function Chip({ bg, children, rotate = 0 }: { bg: string; children: ReactNode; rotate?: number }) {
  return (
    <span
      className="mx-1 inline-grid h-[0.95em] min-w-[1.3em] translate-y-[0.08em] place-items-center rounded-[0.22em] border-[0.06em] border-ink px-[0.18em] align-baseline font-mono text-[0.48em] font-bold"
      style={{ background: bg, rotate: `${rotate}deg` }}
      aria-hidden
    >
      {children}
    </span>
  );
}

function Polaroid({
  children,
  caption,
  rotate,
  className = "",
}: {
  children: ReactNode;
  caption: string;
  rotate: number;
  className?: string;
}) {
  return (
    <figure
      className={`bg-white p-3 pb-2 shadow-[0_25px_50px_-15px_rgb(0_0_0/0.3)] transition-transform duration-300 hover:rotate-0 ${className}`}
      style={{ rotate: `${rotate}deg` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">{children}</div>
      <figcaption className="pt-2 text-center font-script text-xl font-bold text-zinc-700">{caption}</figcaption>
    </figure>
  );
}

function PhotoPolaroid(props: { className?: string; rotate: number }) {
  return (
    <Polaroid caption="that's me :)" {...props}>
      <Image src={photo} alt="Ravi Singh" placeholder="blur" sizes="240px" className="h-full w-full object-cover object-[50%_25%]" />
    </Polaroid>
  );
}

function TerminalPolaroid(props: { className?: string; rotate: number }) {
  return (
    <Polaroid caption="natural habitat" {...props}>
      <div className="flex h-full flex-col bg-ink p-3 font-mono text-[10px] leading-relaxed text-zinc-300 sm:text-[11px]">
        <div className="mb-2 flex gap-1">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </div>
        <p>
          <span className="text-green">➜</span> <span className="text-cyan">servoraa</span> npm run build
        </p>
        <p className="text-zinc-500">▲ Next.js</p>
        <p className="text-green">✓ Compiled</p>
        <p className="text-green">✓ Type-checked</p>
        <p className="text-green">✓ 0 errors</p>
        <p className="mt-1">
          <span className="text-green">➜</span> <span className="text-cyan">servoraa</span> git push
        </p>
        <p className="text-violet-300">deploying…</p>
        <p className="mt-auto">
          <span className="text-green">➜</span> <span className="inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-zinc-300" />
        </p>
      </div>
    </Polaroid>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1280px] px-5 py-24 sm:px-10 md:py-32">
      <ScriptLabel className="lg:ml-[18%]">about me!</ScriptLabel>

      <PhotoPolaroid rotate={-7} className="absolute top-[38%] left-4 hidden w-56 lg:block xl:left-0" />
      <TerminalPolaroid rotate={6} className="absolute top-[52%] right-4 hidden w-56 lg:block xl:right-0" />

      <div className="relative mx-auto mt-16 max-w-3xl text-center">
        {/* DevTools-style element highlight */}
        <Reveal className="inline-block">
          <div className="relative inline-block">
            <span className="absolute -top-7 left-0 rounded bg-ink px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-white">
              <span className="text-violet-300">h2</span>
              <span className="text-cyan">.whoami</span> <span className="text-zinc-500">168 × 52</span>
            </span>
            <span className="inline-block border border-cyan bg-cyan/10 px-6 py-2.5 font-mono text-xl">whoami</span>
          </div>
        </Reveal>

        <Reveal as="h2" className="mt-10 text-[2.5rem] leading-[1.1] font-medium tracking-[-0.04em] sm:text-6xl md:text-7xl">
          Hi. I&apos;m Ravi
          <span className="mx-2 inline-block h-[0.82em] w-[0.82em] translate-y-[0.1em] overflow-hidden rounded-[0.2em] border-[0.05em] border-ink align-baseline">
            <Image src={photo} alt="" sizes="64px" className="h-full w-full object-cover object-[50%_25%]" />
          </span>
          . I build
          <Chip bg="var(--color-yellow)" rotate={-6}>
            {"{}"}
          </Chip>
          the whole thing, front to back
          <Chip bg="var(--color-pink)" rotate={5}>
            {"</>"}
          </Chip>
          .
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-zinc-500 sm:text-xl">
          <p>
            I&apos;m a full stack developer with {profile.experience} years of building production apps: the schema, the
            API, the Next.js front end, the payments, the deploy. Lately, also the AI.
          </p>
          <p>
            Most of my work starts with a messy, real business: a restaurant juggling five tools, a recycling company
            running deals on spreadsheets, neighbours who can&apos;t find each other. It ends with software people use every
            day.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Working code is nice. Code that keeps working is better.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <a href={profile.resume} download className="group inline-block">
            <StickerFace variant="hire" tilt={-2} innerClassName="font-display text-lg font-extrabold tracking-wide uppercase [text-shadow:2px_2px_0_#111214]">
              Grab my resume
            </StickerFace>
          </a>
        </Reveal>

        {/* Polaroids sit inline on smaller screens */}
        <div className="mt-16 flex justify-center gap-4 lg:hidden">
          <PhotoPolaroid rotate={-6} className="w-40 sm:w-52" />
          <TerminalPolaroid rotate={5} className="w-40 sm:w-52" />
        </div>
      </div>
    </section>
  );
}
