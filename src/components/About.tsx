import { profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { Accent, SectionHeading } from "./SectionHeading";

const facts = [
  { k: "Based in", v: profile.location },
  { k: "Experience", v: `${profile.experience} years · Geeksynergy` },
  { k: "Focus", v: "Next.js · Node.js · AI / LLM" },
  { k: "Education", v: "BCA, Amity University · 8.6 CGPA" },
  { k: "Mentored", v: "3 junior developers" },
  { k: "Status", v: "Open to work · immediate joiner" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <SectionHeading
        eyebrow="About me"
        title={
          <>
            Hi, I&apos;m Ravi. I like owning the <Accent>whole</Accent> thing.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <Reveal className="space-y-6 text-lg leading-relaxed text-zinc-600 sm:text-xl">
          <p>
            Most of my work starts with a messy, real business: a restaurant juggling five different tools, a recycling
            company running deals on spreadsheets, neighbours who can&apos;t find each other. It ends with software
            those people <span className="text-zinc-900">use every day</span>.
          </p>
          <p>
            I&apos;m comfortable across the stack. I design the schema and the API, build the Next.js front end, wire up
            payments and realtime, and deploy to AWS. Lately that includes AI:{" "}
            <span className="text-zinc-900">retrieval pipelines</span> that let an owner ask a question in plain English
            and get an answer from their own data.
          </p>
          <p>
            I care about the boring parts too: validation, audit trails, page speed and code the next developer can
            read.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <dl className="divide-y divide-zinc-200 rounded-3xl border border-zinc-200 bg-white px-6 shadow-sm">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-mono text-xs uppercase tracking-widest text-zinc-400">{f.k}</dt>
                <dd className="text-right text-[15px] font-medium text-zinc-900">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
