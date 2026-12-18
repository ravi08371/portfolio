"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-[15px] font-medium text-white transition hover:bg-white/10"
      aria-live="polite"
    >
      {copied ? <Check className="size-4 text-green-400" /> : <Copy className="size-4" />}
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}
