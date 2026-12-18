import type { CSSProperties, ReactNode } from "react";

/** Handwritten section label, e.g. "about me!", optionally with a scribbled underline. */
export function ScriptLabel({
  children,
  underline = false,
  className = "",
}: {
  children: ReactNode;
  underline?: boolean;
  className?: string;
}) {
  return (
    <p className={`relative inline-block -rotate-3 font-script text-[2rem] leading-none font-bold sm:text-[2.4rem] ${className}`}>
      {children}
      {underline && (
        <svg viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden className="absolute -bottom-4 left-0 h-4 w-full">
          <path d="M3 13 C 55 4, 120 5, 197 8" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M10 19 C 62 12, 128 13, 188 14" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7" />
        </svg>
      )}
    </p>
  );
}

const STICKERS = {
  hire: { frame: "var(--color-cyan)", fill: "var(--color-pink)", text: "#fff" },
  violet: { frame: null, fill: "var(--color-violet)", text: "#fff" },
  yellow: { frame: "var(--color-pink)", fill: "var(--color-yellow)", text: "var(--color-ink)" },
  cyan: { frame: "var(--color-pink)", fill: "var(--color-cyan)", text: "var(--color-ink)" },
} as const;

/**
 * Chunky tilted "sticker" button face. Put it inside an <a>/<button> that has
 * the `group` class so hover/press animate.
 */
export function StickerFace({
  children,
  variant = "hire",
  icon,
  tilt = -2,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  variant?: keyof typeof STICKERS;
  icon?: ReactNode;
  tilt?: number;
  className?: string;
  innerClassName?: string;
}) {
  const s = STICKERS[variant];
  const face = `dots flex items-center justify-center gap-3 border-ink ${innerClassName}`;
  return (
    <span
      className={`relative inline-block rotate-[var(--tilt)] transition-[rotate,translate] duration-200 group-hover:-translate-y-0.5 group-hover:rotate-0 ${className}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      <span
        aria-hidden
        className="absolute inset-0 translate-x-[6px] translate-y-[6px] bg-ink transition-transform duration-200 group-hover:translate-x-[8px] group-hover:translate-y-[8px] group-active:translate-x-[2px] group-active:translate-y-[2px]"
      />
      {s.frame ? (
        <span className="relative block border-[2.5px] border-ink p-[5px]" style={{ background: s.frame }}>
          <span className={`${face} border-[2.5px] px-6 py-2.5`} style={{ backgroundColor: s.fill, color: s.text }}>
            {icon}
            {children}
          </span>
        </span>
      ) : (
        <span className={`${face} relative border-[3px] px-5 py-3`} style={{ backgroundColor: s.fill, color: s.text }}>
          {icon}
          {children}
        </span>
      )}
    </span>
  );
}

/** Chai: the portfolio assistant's mascot, a Bengaluru cutting-chai glass. */
export function Chai({ className = "", title, steam = true }: { className?: string; title?: string; steam?: boolean }) {
  return (
    <svg viewBox="0 0 120 132" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {steam && (
        <g fill="none" stroke="#111214" strokeWidth="4.5" strokeLinecap="round">
          <path className="animate-steam" d="M42 30 C 34 22, 50 16, 42 6" />
          <path className="animate-steam [animation-delay:0.6s]" d="M60 28 C 52 20, 68 14, 60 2" />
          <path className="animate-steam [animation-delay:1.2s]" d="M78 30 C 70 22, 86 16, 78 6" />
        </g>
      )}
      {/* glass */}
      <path d="M12 38 H108 L96 120 Q95 127 88 127 H32 Q25 127 24 120 Z" fill="#EAF6FB" stroke="#111214" strokeWidth="6" strokeLinejoin="round" />
      {/* tea + froth */}
      <path d="M16.5 52 H103.5 L93.6 118 Q93 122 88 122 H32 Q27 122 26.4 118 Z" fill="#C97B32" />
      <path d="M16.5 52 H103.5 L102.6 59 H17.4 Z" fill="#F3D3A1" />
      {/* glass ridges */}
      <g stroke="#fff" strokeOpacity="0.45" strokeWidth="3.5" strokeLinecap="round">
        <line x1="31" y1="62" x2="34" y2="116" />
        <line x1="89" y1="62" x2="86" y2="116" />
      </g>
      {/* face */}
      <rect x="41" y="70" width="11" height="19" rx="5.5" fill="#111214" />
      <rect x="68" y="70" width="11" height="19" rx="5.5" fill="#111214" />
      <circle cx="44.5" cy="75" r="2.6" fill="#fff" />
      <circle cx="71.5" cy="75" r="2.6" fill="#fff" />
      <circle cx="34" cy="96" r="6" fill="#EC1F55" opacity="0.5" />
      <circle cx="86" cy="96" r="6" fill="#EC1F55" opacity="0.5" />
      <path d="M52 98 Q60 106 68 98" fill="none" stroke="#111214" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** Small "signal bars" glyph used in project folder tabs. */
export function Bars({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 12" aria-hidden className={className} fill="currentColor">
      <rect x="0" y="7" width="3.5" height="5" />
      <rect x="5" y="4" width="3.5" height="8" />
      <rect x="10" y="0" width="3.5" height="12" />
    </svg>
  );
}
