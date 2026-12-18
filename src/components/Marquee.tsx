import { marquee } from "@/lib/data";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div
      className="relative overflow-hidden border-y border-zinc-200/80 bg-white py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      aria-label="Technologies I work with"
    >
      <ul className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <li
            key={`${t}-${i}`}
            aria-hidden={i >= marquee.length}
            className="flex items-center gap-10 text-lg font-medium whitespace-nowrap text-zinc-400 transition-colors hover:text-zinc-900"
          >
            {t}
            <span className="size-1.5 rounded-full bg-brand opacity-60" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  );
}
