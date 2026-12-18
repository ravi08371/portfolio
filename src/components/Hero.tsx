import Image from "next/image";
import cutout from "../../public/ravi-cutout.png";
import { profile } from "@/lib/data";
import { AskButton } from "./AskButton";
import { Chai, ScriptLabel, StickerFace } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-[1280px] overflow-hidden px-5 sm:px-10 lg:min-h-[calc(100svh-2.75rem)] lg:overflow-visible">
      <div className="relative z-10 pt-10 pb-6 sm:pt-16 lg:max-w-[58%] lg:pt-12 lg:pb-24">
        <ScriptLabel underline>my name is</ScriptLabel>

        <h1 className="mt-6 text-[clamp(4.2rem,11vw,8.75rem)] leading-[0.84] font-bold tracking-[-0.065em] uppercase">
          Ravi
          <br />
          Singh
        </h1>

        <p className="mt-6 font-mono text-sm tracking-[0.2em] sm:tracking-[0.32em] text-zinc-600 uppercase sm:text-lg">
          Full stack developer · {profile.experience} yrs
        </p>
        <p className="mt-3 text-zinc-500 sm:text-lg">Next.js · Node.js · AI / LLM · Bengaluru</p>

        <p className="mt-9 max-w-xl text-[2.1rem] leading-[1.08] font-medium tracking-[-0.03em] sm:text-5xl lg:text-[2.75rem]">
          I build software that survives production.
        </p>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-zinc-500 sm:text-xl">
          Frontend, backend, the database, and the AI bits in between.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-6">
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`} className="group">
            <StickerFace variant="hire" tilt={-2} innerClassName="font-display text-xl font-extrabold tracking-wide uppercase [text-shadow:2px_2px_0_#111214]">
              Hire me !
            </StickerFace>
          </a>
          <AskButton question="Give me a quick summary of Ravi" className="group">
            <StickerFace
              variant="violet"
              tilt={1.5}
              icon={
                <span className="grid size-9 place-items-center rounded-full border-2 border-ink bg-white">
                  <Chai className="size-6" steam={false} />
                </span>
              }
              innerClassName="text-lg font-bold tracking-tight"
            >
              Ask Chai about me
            </StickerFace>
          </AskButton>
        </div>
      </div>

      {/* Portrait: background-removed photo with a DevTools-style inspect label */}
      <div className="relative mx-auto mt-14 -mb-2 aspect-[880/1010] w-full max-w-[380px] sm:max-w-[460px] lg:absolute lg:right-6 lg:bottom-0 lg:mt-0 lg:mb-0 lg:h-[86%] lg:w-auto lg:max-w-none">
        {/* "face detected" box around the head, like an inspector overlay */}
        <div className="absolute top-[1%] left-[33%] h-[44%] w-[40%] border-2 border-dashed border-cyan" aria-hidden>
          <span className="absolute -top-1 -left-1 size-2 bg-cyan" />
          <span className="absolute -top-1 -right-1 size-2 bg-cyan" />
          <span className="absolute -bottom-1 -left-1 size-2 bg-cyan" />
          <span className="absolute -right-1 -bottom-1 size-2 bg-cyan" />
        </div>
        <div className="absolute top-[1%] left-[33%] z-10 flex -translate-y-[calc(100%+6px)] items-center gap-2 rounded-md bg-ink px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-white shadow-lg" aria-hidden>
          <span className="text-violet-300">img</span>
          <span className="text-cyan">.ravi</span>
          <span className="text-zinc-500">|</span>
          <span className="text-zinc-300">full-stack × shipping</span>
        </div>
        <Image
          src={cutout}
          alt="Ravi Singh"
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 640px, 460px"
          className="relative h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
        />
        <p className="absolute top-[34%] -left-2 hidden -rotate-6 font-script text-2xl font-bold text-zinc-700 xl:block">
          that&apos;s me,
          <br />
          probably debugging
          <svg viewBox="0 0 90 40" className="mt-1 ml-16 h-8 w-20" aria-hidden>
            <path d="M4 6 C 30 4, 60 14, 82 32" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <path d="M70 31 L 83 33 L 80 20" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </p>
      </div>
    </section>
  );
}
