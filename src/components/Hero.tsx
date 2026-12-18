import Image from "next/image";
import { ArrowDownToLine, MapPin, Sparkles } from "lucide-react";
import portrait from "../../public/ravi.jpg";
import { profile } from "@/lib/data";
import { AskButton } from "./AskButton";
import { Accent } from "./SectionHeading";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 md:pb-24">
      {/* Background: faint grid + two soft brand glows */}
      <div
        aria-hidden
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 size-[34rem] rounded-full bg-violet-300/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-20 -right-40 size-[30rem] rounded-full bg-cyan-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white/80 py-1.5 pr-4 pl-2.5 text-[13px] text-zinc-700 shadow-sm backdrop-blur">
            <span className="size-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
            {profile.availability}
          </p>

          <h1 className="mt-7 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] text-zinc-900 sm:text-6xl md:text-7xl">
            I build software from the <Accent>database</Accent> to the <Accent>pixel.</Accent>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 sm:text-xl">
            I&apos;m Ravi, a full stack developer with {profile.experience} years of shipping production apps with
            Next.js, React and Node.js, from hospitality POS and travel booking to marketplaces and{" "}
            <span className="font-medium text-zinc-900">AI features that answer from real business data.</span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
              className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-zinc-900 px-6 text-[15px] font-medium text-white shadow-lg shadow-violet-500/20 transition hover:shadow-violet-500/35"
            >
              <span className="absolute inset-0 bg-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative">Hire me</span>
            </a>
            <AskButton
              question="Give me a quick summary of Ravi"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 text-[15px] font-medium text-zinc-900 transition hover:border-violet-300 hover:shadow-md hover:shadow-violet-500/10"
            >
              <Sparkles className="size-4 text-violet-600" />
              Ask my AI about me
            </AskButton>
            <a
              href={profile.resume}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-[15px] font-medium text-zinc-600 transition hover:text-zinc-900"
            >
              <ArrowDownToLine className="size-4" />
              Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" /> {profile.location}
            </span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-zinc-900">
              <GitHubIcon className="size-4" /> ravi08371
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-zinc-900">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div className="rounded-[2.25rem] bg-brand p-[1.5px] shadow-2xl shadow-violet-500/15">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2.25rem-1.5px)] bg-white">
              <Image
                src={portrait}
                alt="Portrait of Ravi Singh"
                placeholder="blur"
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 400px, 352px"
                className="h-full w-full object-cover object-[50%_28%]"
              />
            </div>
          </div>

          <div className="animate-float absolute -left-3 top-8 rounded-2xl border border-zinc-200/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:-left-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">Frontend</p>
            <p className="text-sm font-semibold text-zinc-900">Next.js · SSR / SSG</p>
          </div>

          <div
            className="animate-float absolute -right-3 top-1/2 rounded-2xl border border-zinc-200/80 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur [animation-delay:-2s] sm:-right-8"
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">AI</p>
            <p className="text-sm font-semibold text-zinc-900">
              <span className="text-gradient">RAG</span> + LangChain
            </p>
          </div>

          <div className="animate-float absolute -bottom-6 left-4 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-[12px] leading-relaxed text-zinc-300 shadow-2xl [animation-delay:-4s] sm:-left-12">
            <span className="text-violet-400">const</span> ravi = {"{"}
            <br />
            &nbsp;&nbsp;stack: <span className="text-cyan-300">&quot;full&quot;</span>,
            <br />
            &nbsp;&nbsp;status: <span className="text-green-400">&quot;shipping&quot;</span>
            <br />
            {"}"}
          </div>
        </div>
      </div>
    </section>
  );
}
