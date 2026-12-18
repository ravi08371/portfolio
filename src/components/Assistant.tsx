"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { answer, SUGGESTIONS, type Answer } from "@/lib/assistant";
import { OPEN_ASSISTANT } from "./AskButton";

type Msg =
  | { id: number; role: "user"; text: string }
  | ({ id: number; role: "bot"; animate: boolean } & Answer);

const GREETING: Msg = {
  id: 0,
  role: "bot",
  animate: false,
  text: "Hi! I'm Ravi's portfolio assistant. Ask me about his projects, tech stack, AI work or availability.",
  sources: [],
  related: [],
};

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const idRef = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollDown = useCallback(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  const ask = useCallback(
    (q: string) => {
      const question = q.trim();
      if (!question || thinking) return;
      setMessages((m) => [...m, { id: idRef.current++, role: "user", text: question }]);
      setInput("");
      setThinking(true);
      // A short pause reads as "retrieving" rather than an instant canned reply.
      window.setTimeout(() => {
        const a = answer(question);
        setMessages((m) => [...m, { id: idRef.current++, role: "bot", animate: true, ...a }]);
        setThinking(false);
      }, 420);
    },
    [thinking],
  );

  // Open (and optionally ask) from anywhere on the page.
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) window.setTimeout(() => ask(q), 250);
    };
    window.addEventListener(OPEN_ASSISTANT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT, onOpen);
  }, [ask]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 200);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(scrollDown, [messages, thinking, scrollDown]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const onlyGreeting = messages.length === 1;

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask Ravi's AI assistant"
        className={`group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-zinc-900 py-3 pr-5 pl-4 text-sm font-medium text-white shadow-2xl shadow-violet-500/30 transition-all duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6 ${
          open ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"
        }`}
      >
        <span className="relative grid size-6 place-items-center rounded-full bg-brand">
          <Sparkles className="size-3.5" />
        </span>
        Ask Ravi&apos;s AI
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="false"
        aria-label="Ravi's AI assistant"
        className={`fixed inset-x-2 bottom-2 z-50 flex h-[min(620px,calc(100dvh-5rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-[0_40px_100px_-20px_rgb(0_0_0/0.35)] transition-all duration-300 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px] ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4">
          <span className="grid size-9 place-items-center rounded-full bg-brand text-white">
            <Sparkles className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-zinc-900">Ask about Ravi</p>
            <p className="truncate text-xs text-zinc-500">Runs in your browser · no API key · no tracking</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-9 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            aria-label="Close assistant"
          >
            <X className="size-4" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-zinc-900 px-4 py-2.5 text-sm text-white">{m.text}</p>
              </div>
            ) : (
              <BotMessage key={m.id} msg={m} onTick={scrollDown} onAsk={ask} onNavigate={() => setOpen(false)} />
            ),
          )}

          {thinking && (
            <div className="flex items-center gap-1.5 px-2 text-zinc-400" aria-label="Thinking">
              {[0, 150, 300].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: `${d}ms` }} />
              ))}
              <span className="ml-2 font-mono text-[11px]">retrieving…</span>
            </div>
          )}

          {onlyGreeting && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-zinc-200 px-3 py-1.5 text-left text-[13px] text-zinc-700 transition hover:border-violet-300 hover:bg-violet-50/50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t border-zinc-100 p-3">
          <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-[#fbfbfc] py-1.5 pr-1.5 pl-4 focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-500/10">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Ravi…"
              aria-label="Your question"
              maxLength={200}
              className="min-w-0 flex-1 bg-transparent text-[15px] text-zinc-900 outline-none placeholder:text-zinc-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-zinc-900 text-white transition enabled:hover:bg-brand disabled:opacity-30"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-zinc-400">
            BM25 retrieval over Ravi&apos;s resume, the same idea as RAG without a paid LLM.
          </p>
        </form>
      </div>
    </>
  );
}

function BotMessage({
  msg,
  onTick,
  onAsk,
  onNavigate,
}: {
  msg: Extract<Msg, { role: "bot" }>;
  onTick: () => void;
  onAsk: (q: string) => void;
  onNavigate: () => void;
}) {
  const words = msg.text.split(" ");
  const [shown, setShown] = useState(() =>
    msg.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : words.length,
  );
  const done = shown >= words.length;

  useEffect(() => {
    if (done) return;
    const t = window.setInterval(() => setShown((n) => Math.min(n + 2, words.length)), 28);
    return () => window.clearInterval(t);
  }, [done, words.length]);

  useEffect(onTick, [shown, onTick]);

  return (
    <div className="max-w-[92%]">
      <p className="rounded-2xl rounded-bl-md bg-zinc-100/80 px-4 py-2.5 text-sm leading-relaxed text-zinc-800">
        {words.slice(0, shown).join(" ")}
        {!done && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-violet-500" />}
      </p>
      {done && (msg.sources.length > 0 || msg.related.length > 0) && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-1">
          {msg.sources.map((s) =>
            s.href ? (
              <Link
                key={s.label}
                href={s.href}
                onClick={onNavigate}
                className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[11px] text-violet-700 hover:bg-violet-100"
              >
                ↳ {s.label}
              </Link>
            ) : (
              <span key={s.label} className="rounded-full border border-zinc-200 px-2.5 py-1 font-mono text-[11px] text-zinc-500">
                ↳ {s.label}
              </span>
            ),
          )}
          {msg.related.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onAsk(r)}
              className="rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
            >
              {r}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
