import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";
import { GitHubIcon, LinkedInIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal className="relative isolate overflow-hidden rounded-[2.5rem] bg-zinc-950 px-6 py-16 text-center sm:px-12 md:py-24">
        <div aria-hidden className="absolute -top-32 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl" />
        <div aria-hidden className="absolute -right-24 -bottom-40 -z-10 size-[28rem] rounded-full bg-cyan-500/20 blur-3xl" />
        <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-[0.15] invert" />

        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[13px] text-zinc-300">
          <span className="size-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden />
          {profile.availability}
        </p>

        <h2 className="mx-auto mt-7 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
          Got a product to build?{" "}
          <span className="font-serif font-normal italic text-gradient">Let&apos;s make it real.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">
          Open to full-time roles, freelance projects and good conversations about products. The fastest way to reach me
          is email.
        </p>

        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
          className="mt-10 inline-block text-2xl font-semibold tracking-tight break-all text-white underline decoration-white/20 underline-offset-8 transition hover:decoration-violet-400 sm:text-4xl"
        >
          {profile.email}
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-zinc-900 transition hover:bg-zinc-200"
          >
            <Mail className="size-4" /> Send an email
          </a>
          <CopyEmail email={profile.email} />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <LinkedInIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-3.5" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <GitHubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" />
          </a>
          <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white">
            Resume (PDF) <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </Reveal>

      <p className="mt-10 text-center text-sm text-zinc-400">Still scrolling? I respect the commitment. 🙌</p>
    </section>
  );
}
