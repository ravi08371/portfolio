import { projects } from "@/lib/data";
import { ProjectFolder } from "./ProjectFolder";
import { Reveal } from "./Reveal";
import { ScriptLabel } from "./ui";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1280px] px-5 pt-12 pb-24 sm:px-10 md:pt-16 md:pb-32">
      <div className="text-center">
        <ScriptLabel underline>explore my work!</ScriptLabel>
        <Reveal as="h2" className="mt-14 font-display leading-[0.88] font-black tracking-tight uppercase">
          <span className="block text-[clamp(3.4rem,12vw,9.5rem)]">Built. Shipped.</span>
          <span className="mt-3 block text-[clamp(1.35rem,4.6vw,4.2rem)]">Still running in production.</span>
        </Reveal>
        <Reveal className="mt-12 inline-block">
          <p className="-rotate-2 bg-note px-7 py-5 text-left text-lg leading-snug font-medium shadow-[0_12px_24px_-10px_rgb(0_0_0/0.3)] sm:text-xl">
            Products, APIs and a few 2&nbsp;a.m. bug hunts
            <br className="hidden sm:block" /> I&apos;ve had the chance to build.
          </p>
        </Reveal>
      </div>

      <ol className="mt-20 space-y-20 sm:mt-28">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.slug}>
            <ProjectFolder project={p} index={i} />
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
