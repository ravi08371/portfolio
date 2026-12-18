"use client";

import type { ReactNode } from "react";

export const OPEN_ASSISTANT = "assistant:open";

/** Opens the floating assistant, optionally with a question pre-asked. */
export function AskButton({
  question,
  className,
  children,
}: {
  question?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT, { detail: { question } }))}
    >
      {children}
    </button>
  );
}
