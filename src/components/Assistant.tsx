"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, X } from "lucide-react";
import { answer, SUGGESTIONS, type Answer } from "@/lib/assistant";
import { OPEN_ASSISTANT } from "./AskButton";
import { Chai } from "./ui";

type Msg =
  | { id: number; role: "user"; text: string }
  | ({ id: number; role: "bot"; animate: boolean } & Answer);

const GREETING: Msg = {
  id: 0,
  role: "bot",
  animate: false,
  text: "Hey! I'm Chai, Ravi's portfolio assistant. Ask me about his projects, stack, AI work or availability.",
  sources: [],
  related: [],
};

const INTRO_KEY = "chai-intro-dismissed";

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [intro, setIntro] = useState(false);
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
      window.setTimeout(() => {
        const a = answer(question);
        setMessages((m) => [...m, { id: idRef.current++, role: "bot", animate: true, ...a }]);
        setThinking(false);
      }, 420);
    },
    [thinking],
  );

  const dismissIntro = () => {
    setIntro(false);
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
  };

  // "New here?" nudge, once per visit.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {}
    if (seen) return;
    // Desktop: after a short pause. Phones: once past the hero, so it never covers the hero buttons.
    if (window.matchMedia("(min-width: 640px)").matches) {
      const t = window.setTimeout(() => setIntro(true), 2600);
      return () => window.clearTimeout(t);
    }
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.1) {
        setIntro(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      setIntro(false);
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

  return (
    <>
      {/* Intro nudge */}
      <div
        className={`fixed right-4 bottom-[10.5rem] z-40 w-[min(300px,calc(100vw-2rem))] rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_24px_60px_-15px_rgb(0_0_0/0.35)] transition-all duration-300 sm:right-6 sm:bottom-28 ${
          intro && !open ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
        }`}
        role="status"
      >
        <p className="text-[17px] leading-snug">New here? Want the 20-second version of Ravi?</p>
        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              dismissIntro();
              window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT, { detail: { question: "Give me a quick summary of Ravi" } }));
            }}
            className="rounded-full bg-violet px-5 py-2.5 font-semibold text-white transition hover:bg-ink"
          >
            Yes please
          </button>
          <button type="button" onClick={dismissIntro} className="text-zinc-500 hover:text-ink">
            Not now
          </button>
        </div>
      </div>

      {/* Launcher */}
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dismissIntro();
        }}
        aria-label="Ask Chai, Ravi's AI assistant"
        className={`group fixed right-4 bottom-24 z-40 flex items-center gap-2 rounded-full border-2 border-ink bg-white p-1.5 shadow-[4px_4px_0_#111214] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111214] sm:right-6 sm:bottom-6 sm:pr-5 ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <span className="grid size-12 place-items-center rounded-full bg-violet/10">
          <Chai className="size-9 transition-transform group-hover:-rotate-6" />
        </span>
        <span className="hidden text-lg font-semibold sm:inline">Ask Chai</span>
      </button>

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="false"
        aria-label="Chai, Ravi's AI assistant"
        className={`fixed inset-x-2 bottom-2 z-50 flex h-[min(620px,calc(100dvh-4rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.5rem] border-[2.5px] border-ink bg-white shadow-[8px_8px_0_#111214] transition-all duration-300 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[410px] ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <header className="flex items-center gap-3 border-b-[2.5px] border-ink bg-violet px-4 py-3 text-white">
          <span className="grid size-11 place-items-center rounded-full border-2 border-ink bg-white">
            <Chai className="size-8" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg leading-none font-extrabold uppercase">Chai</p>
            <p className="mt-1 truncate text-xs text-white/80">Runs in your browser · no API key · no tracking</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-9 place-items-center rounded-full border-2 border-ink bg-white text-ink hover:bg-yellow"
            aria-label="Close assistant"
          >
            <X className="size-4" />
          </button>
        </header>

        <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm border-2 border-ink bg-yellow px-4 py-2.5 text-[15px]">{m.text}</p>
              </div>
            ) : (
              <BotMessage key={m.id} msg={m} onTick={scrollDown} onAsk={ask} onNavigate={() => setOpen(false)} />
            ),
          )}

          {thinking && (
            <div className="flex items-center gap-1.5 px-2 text-zinc-400" aria-label="Thinking">
              {[0, 150, 300].map((d) => (
                <span key={d} className="size-2 animate-bounce rounded-full bg-violet" style={{ animationDelay: `${d}ms` }} />
              ))}
              <span className="ml-2 font-mono text-[11px]">retrieving…</span>
            </div>
          )}

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border-2 border-ink bg-white px-3 py-1.5 text-left text-[13px] font-medium transition hover:bg-cyan"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t-[2.5px] border-ink p-3">
          <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-white py-1.5 pr-1.5 pl-4 focus-within:ring-4 focus-within:ring-violet/25">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Ravi…"
              aria-label="Your question"
              maxLength={200}
              className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-zinc-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white transition enabled:hover:bg-violet disabled:opacity-30"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center font-mono text-[10px] text-zinc-400">
            BM25 retrieval over Ravi&apos;s resume. RAG minus the paid LLM.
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
    <div className="flex max-w-[94%] gap-2">
      <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-violet/10">
        <Chai className="size-5" steam={false} />
      </span>
      <div className="min-w-0">
        <p className="rounded-2xl rounded-tl-sm border-2 border-ink bg-white px-4 py-2.5 text-[15px] leading-relaxed">
          {words.slice(0, shown).join(" ")}
          {!done && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-violet" />}
        </p>
        {done && (msg.sources.length > 0 || msg.related.length > 0) && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {msg.sources.map((s) =>
              s.href ? (
                <Link
                  key={s.label}
                  href={s.href}
                  onClick={onNavigate}
                  className="rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] text-white hover:bg-violet"
                >
                  ↳ {s.label}
                </Link>
              ) : (
                <span key={s.label} className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-600">
                  ↳ {s.label}
                </span>
              ),
            )}
            {msg.related.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onAsk(r)}
                className="rounded-full border-2 border-ink px-2.5 py-0.5 text-[11px] font-medium hover:bg-cyan"
              >
                {r}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
