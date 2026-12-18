"use client";

import { useState } from "react";
import { StickerFace } from "./ui";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="group"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
    >
      <StickerFace variant="hire" tilt={-1.5} innerClassName="font-mono text-sm font-semibold tracking-[0.12em] normal-case [text-shadow:1px_1px_0_#111214]">
        {copied ? "Copied! ✓" : `${email} ⧉`}
      </StickerFace>
    </button>
  );
}
