import { profile } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";
import { Chai, StickerFace } from "./ui";

function Chevrons() {
  return (
    <span className="grid size-11 place-items-center bg-pink sm:size-14" aria-hidden>
      <span className="grid size-8 rotate-45 place-items-center bg-ink sm:size-10">
        <svg viewBox="0 0 24 24" className="size-5 -rotate-45 text-yellow sm:size-6" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M6 6l6 6-6 6M12 6l6 6-6 6" strokeLinecap="square" />
        </svg>
      </span>
    </span>
  );
}

export function Contact() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`;
  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-10 md:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="mx-auto w-52 sm:w-72 lg:w-full lg:max-w-sm">
          <Chai className="w-full animate-bob drop-shadow-[0_20px_25px_rgb(0_0_0/0.15)]" title="Chai, Ravi's assistant mascot" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-[clamp(3rem,9vw,6.8rem)] leading-[0.92] font-black uppercase">
            Got something to build?
          </h2>
          <p className="mt-7 text-3xl font-semibold tracking-tight">Good. Let&apos;s ship it.</p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-zinc-500 sm:text-xl">
            I&apos;m open to full-time roles, freelance projects and good conversations about products that need to actually
            work. I can join immediately.
          </p>
        </Reveal>
      </div>

      {/* Hazard-tape panel with the big contact button */}
      <Reveal className="relative mt-24 sm:mt-28">
        <div
          className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[28px] px-4 sm:min-h-[460px]"
          style={{
            background: "repeating-linear-gradient(-50deg, #f2b230 0 110px, #2a211c 110px 220px)",
          }}
        >
          <a href={mailto} className="group relative z-10 mt-24 sm:mt-0" aria-label={`Contact Ravi: email ${profile.email}`}>
            <span className="absolute inset-0 translate-x-2 translate-y-2 bg-ink transition-transform group-hover:translate-x-3 group-hover:translate-y-3" aria-hidden />
            <span className="relative flex items-center gap-3 border-[3px] border-ink bg-cyan p-2.5 transition-transform group-hover:-translate-y-0.5 sm:gap-6 sm:p-3.5">
              <Chevrons />
              <span className="font-display text-4xl font-black tracking-wide uppercase sm:text-7xl">Contact</span>
              <Chevrons />
            </span>
          </a>
        </div>

        {/* GitHub-style review comment */}
        <div className="absolute -top-10 left-3 w-[min(330px,calc(100%-1.5rem))] rotate-[-1.5deg] rounded-xl border border-zinc-200 bg-white text-left shadow-[0_24px_50px_-15px_rgb(0_0_0/0.4)] sm:left-8">
          <p className="border-b border-zinc-100 px-4 py-2.5 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">Review comment</p>
          <div className="flex gap-3 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-violet/15">
              <Chai className="size-6" steam={false} />
            </span>
            <div className="min-w-0">
              <p className="text-sm">
                <span className="font-semibold">ravi08371</span> <span className="text-zinc-500">commented just now</span>
              </p>
              <p className="mt-1.5 leading-snug">LGTM. Send me the brief and I&apos;ll take it from here. 🚀</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-cyan/50 bg-cyan/10 px-2.5 py-1">🚀 1</span>
                <span className="rounded-full border border-green/40 bg-green/10 px-2.5 py-1 font-medium text-green">✓ Approved</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
        <CopyEmail email={profile.email} />
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group">
          <StickerFace variant="cyan" tilt={1} innerClassName="font-mono text-sm font-semibold tracking-[0.2em] uppercase">
            LinkedIn ↗
          </StickerFace>
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group">
          <StickerFace variant="yellow" tilt={-1} innerClassName="font-mono text-sm font-semibold tracking-[0.2em] uppercase">
            GitHub ↗
          </StickerFace>
        </a>
      </div>
    </section>
  );
}
