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

/** Byte: the portfolio assistant's mascot. */
export function Byte({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 132" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <rect x="28" y="104" width="20" height="22" rx="7" fill="#7C5CFA" stroke="#111214" strokeWidth="6" />
      <rect x="72" y="104" width="20" height="22" rx="7" fill="#7C5CFA" stroke="#111214" strokeWidth="6" />
      <line x1="60" y1="24" x2="60" y2="10" stroke="#111214" strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="9" r="7" fill="#2BBDEE" stroke="#111214" strokeWidth="5" />
      <rect x="8" y="24" width="104" height="88" rx="32" fill="#7C5CFA" stroke="#111214" strokeWidth="6" />
      <rect x="38" y="48" width="13" height="26" rx="6.5" fill="#111214" />
      <rect x="69" y="48" width="13" height="26" rx="6.5" fill="#111214" />
      <circle cx="27" cy="82" r="6" fill="#EC1F55" opacity="0.55" />
      <circle cx="93" cy="82" r="6" fill="#EC1F55" opacity="0.55" />
      <rect x="52" y="86" width="16" height="6" rx="3" fill="#111214" className="animate-blink" />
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
