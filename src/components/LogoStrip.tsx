import {
  siDocker,
  siExpress,
  siFirebase,
  siGit,
  siJavascript,
  siLangchain,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siRedis,
  siRedux,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

type Logo = { title: string; icon?: SimpleIcon; word?: string; color?: string };

// AWS and OpenAI marks aren't redistributable, so they appear as wordmarks.
const LOGOS: Logo[] = [
  { title: "Next.js", icon: siNextdotjs },
  { title: "React", icon: siReact },
  { title: "TypeScript", icon: siTypescript },
  { title: "JavaScript", icon: siJavascript },
  { title: "Node.js", icon: siNodedotjs },
  { title: "Express", icon: siExpress },
  { title: "MongoDB", icon: siMongodb },
  { title: "PostgreSQL", icon: siPostgresql },
  { title: "Redis", icon: siRedis },
  { title: "Prisma", icon: siPrisma },
  { title: "OpenAI", word: "OpenAI", color: "#111214" },
  { title: "LangChain", icon: siLangchain },
  { title: "Tailwind CSS", icon: siTailwindcss },
  { title: "Redux", icon: siRedux },
  { title: "Socket.IO", icon: siSocketdotio },
  { title: "Firebase", icon: siFirebase },
  { title: "AWS", word: "aws", color: "#9aa3b2" },
  { title: "Docker", icon: siDocker },
  { title: "Vercel", icon: siVercel },
  { title: "Git", icon: siGit },
  { title: "Postman", icon: siPostman },
];

export function LogoStrip() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <div className="relative z-10 overflow-hidden border-y-2 border-ink bg-white py-6 sm:py-8" aria-label="Technologies I work with">
      <ul className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused] sm:gap-20">
        {row.map((l, i) => (
          <li key={`${l.title}-${i}`} title={l.title} aria-hidden={i >= LOGOS.length} className="shrink-0 transition-transform hover:scale-110">
            {l.icon ? (
              <svg viewBox="0 0 24 24" className="size-10 sm:size-12" fill={`#${l.icon.hex === "000000" || l.icon.hex === "0A0A0A" || l.icon.hex === "010101" ? "111214" : l.icon.hex}`} role="img" aria-label={l.title}>
                <path d={l.icon.path} />
              </svg>
            ) : (
              <span className="block text-3xl font-black tracking-tighter sm:text-4xl" style={{ color: l.color }}>
                {l.word}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
