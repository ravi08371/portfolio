"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile, projects, skills } from "@/lib/data";
import { OPEN_ASSISTANT } from "./AskButton";
import { ScriptLabel } from "./ui";

type Line = { id: number; kind: "in" | "out" | "err"; body: ReactNode };

const PROMPT = "visitor@ravi:~$";

const COMMANDS: { name: string; help: string }[] = [
  { name: "help", help: "list commands" },
  { name: "whoami", help: "who is Ravi, in one line" },
  { name: "projects", help: "list projects (alias: ls)" },
  { name: "open", help: "open <project> — read a case study" },
  { name: "skills", help: "cat package.json" },
  { name: "ask", help: "ask <question> — hand it to Chai, my assistant" },
  { name: "contact", help: "how to reach me" },
  { name: "resume", help: "download my resume" },
  { name: "chai", help: "brew one" },
  { name: "sudo", help: "try: sudo hire ravi" },
  { name: "date", help: "time in Bengaluru" },
  { name: "history", help: "commands you've typed" },
  { name: "clear", help: "clear the screen" },
];

const CHAI_ART = String.raw`    ( (
     ) )
  ........
  |      |]
  \      /
   '----'   cutting chai, ready.`;

const skillsList = (
  <span className="grid gap-0.5">
    {skills.map((g) => (
      <span key={g.group}>
        <span className="text-violet-300">{g.group.toLowerCase()}</span>
        <span className="text-zinc-500">: </span>
        <span className="text-zinc-300">{g.items.join(", ")}</span>
      </span>
    ))}
  </span>
);

const a = "underline decoration-dotted underline-offset-4 hover:text-white";

/** A small fake shell. Every answer comes from data.ts. */
export function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: "out", body: <span className="text-zinc-400">ravi-os 3.9.0 (tty1) · type <b className="text-yellow">help</b> to get started</span> },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const nextId = useRef(1);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const print = (...out: Omit<Line, "id">[]) =>
    setLines((prev) => [...prev, ...out.map((l) => ({ ...l, id: nextId.current++ }))]);

  const findProject = (q: string) => {
    const k = q.toLowerCase().replace(/[^a-z0-9]/g, "");
    return projects.find((p) => p.slug.replace(/[^a-z0-9]/g, "") === k || p.name.toLowerCase().replace(/[^a-z0-9]/g, "").startsWith(k));
  };

  const run = (raw: string) => {
    const cmd = raw.trim();
    const echo: Omit<Line, "id"> = { kind: "in", body: cmd };
    if (!cmd) return print(echo);
    setHistory((h) => [...h, cmd]);
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ");
    const out = (body: ReactNode) => print(echo, { kind: "out", body });
    const err = (body: ReactNode) => print(echo, { kind: "err", body });
    const hire = () => {
      out(
        <span className="grid gap-0.5">
          <span className="text-zinc-400">[sudo] password for recruiter: ********</span>
          <span className="text-green">✓ access granted. opening your mail client …</span>
        </span>,
      );
      window.setTimeout(() => {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`;
      }, 1100);
    };

    switch (head.toLowerCase()) {
      case "help":
        return out(
          <span className="grid grid-cols-[7rem_1fr] gap-x-3 sm:grid-cols-[8rem_1fr]">
            {COMMANDS.map((c) => (
              <span key={c.name} className="contents">
                <span className="text-yellow">{c.name}</span>
                <span className="text-zinc-400">{c.help}</span>
              </span>
            ))}
          </span>,
        );
      case "whoami":
        return out(`${profile.name} · ${profile.role} · ${profile.experience} yrs · ${profile.location}. I ship the whole thing: schema, API, UI, deploy, and lately the AI.`);
      case "ls":
      case "projects":
        return out(
          <span className="grid gap-0.5">
            {projects.map((p) => (
              <span key={p.slug}>
                <span className="text-cyan">{p.slug.padEnd(12, " ")}</span>
                <span className="text-zinc-400">{p.year} · {p.name}</span>
              </span>
            ))}
            <span className="mt-1 text-zinc-500">→ open &lt;name&gt; to read one</span>
          </span>,
        );
      case "cd":
      case "open":
      case "cat": {
        if (head === "cat" && /package|skills/i.test(arg)) return out(skillsList);
        const p = findProject(arg);
        if (!p) return err(arg ? `no such project: ${arg}. try 'projects'` : "usage: open <project>");
        out(<span>opening <span className="text-cyan">/work/{p.slug}</span> …</span>);
        window.setTimeout(() => router.push(`/work/${p.slug}`), 500);
        return;
      }
      case "skills":
        return out(skillsList);
      case "ask":
        if (!arg) return err("usage: ask <question>   e.g. ask has he built AI features?");
        out(<span>passing that to Chai ☕ …</span>);
        window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT, { detail: { question: arg } }));
        return;
      case "contact":
      case "email":
        return out(
          <span className="grid gap-0.5">
            <span>email&nbsp;&nbsp;&nbsp;&nbsp;<a className={a} href={`mailto:${profile.email}`}>{profile.email}</a></span>
            <span>linkedin&nbsp;<a className={a} href={profile.linkedin} target="_blank" rel="noopener noreferrer">/in/ravi-singh</a></span>
            <span>github&nbsp;&nbsp;&nbsp;<a className={a} href={profile.github} target="_blank" rel="noopener noreferrer">@ravi08371</a></span>
          </span>,
        );
      case "resume":
        out(<span>downloading <a className={a} href={profile.resume} download>Ravi-Singh-Resume.pdf</a> …</span>);
        window.setTimeout(() => {
          const link = document.createElement("a");
          link.href = profile.resume;
          link.download = "";
          link.click();
        }, 300);
        return;
      case "chai":
      case "tea":
      case "coffee":
        return out(
          <pre className="font-mono leading-snug text-yellow">{head.toLowerCase() === "coffee" ? "coffee? in this house we drink chai.\n\n" : ""}{CHAI_ART}</pre>,
        );
      case "sudo":
        if (/hire/i.test(arg)) return hire();
        return err("nice try. the only sudo command here is: sudo hire ravi");
      case "hire":
        return hire();
      case "date":
        return out(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }).format(new Date()) + " · Bengaluru");
      case "echo":
        return out(arg);
      case "history":
        return out(history.length ? history.map((h, i) => `${i + 1}  ${h}`).join("\n") : "nothing yet");
      case "clear":
        setLines([]);
        return;
      case "rm":
        return err("nice try. this filesystem is read-only, and so is my patience for rm -rf 🙂");
      case "exit":
      case "logout":
        return out("you can't leave yet. the chai is still hot ☕");
      case "vim":
      case "nano":
      case "emacs":
        return out(`${head}? brave. press :q! to escape (it won't help, this isn't ${head}).`);
      case "pwd":
        return out("/home/visitor/ravi-portfolio");
      case "ping":
        return out(`PONG from ${profile.name}. average reply time: under 24 hours.`);
      default:
        return err(<>command not found: {head}. type <span className="text-yellow">help</span></>);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(value);
      setValue("");
      setCursor(null);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown" && cursor !== null) {
      e.preventDefault();
      const i = cursor + 1;
      if (i >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(i);
        setValue(history[i]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const [head, ...rest] = value.split(" ");
      if (rest.length && /^(open|cd|cat)$/.test(head)) {
        const hit = projects.find((p) => p.slug.startsWith(rest.join(" ").toLowerCase()));
        if (hit) setValue(`${head} ${hit.slug}`);
      } else {
        const hit = COMMANDS.find((c) => c.name.startsWith(head.toLowerCase()));
        if (hit) setValue(hit.name + " ");
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const QUICK = ["help", "whoami", "projects", "chai", "sudo hire ravi"];

  return (
    <section id="terminal" className="mx-auto max-w-[1280px] px-5 py-20 sm:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ScriptLabel>try my terminal</ScriptLabel>
        <p className="font-mono text-sm text-zinc-500">{"// yes, it actually works. start with help"}</p>
      </div>

      <div className="mt-12 border-[2.5px] border-ink bg-[#16171b] shadow-[8px_8px_0_var(--color-pink)]">
        <div className="flex items-center gap-2 border-b-[2.5px] border-ink bg-zinc-100 px-4 py-2.5">
          <span className="size-3 rounded-full border border-ink/40 bg-[#ff5f57]" />
          <span className="size-3 rounded-full border border-ink/40 bg-[#febc2e]" />
          <span className="size-3 rounded-full border border-ink/40 bg-[#28c840]" />
          <span className="mx-auto pr-12 font-mono text-xs text-zinc-500">visitor@ravi — zsh — 80×24</span>
        </div>

        <div
          ref={screen}
          onClick={() => input.current?.focus({ preventScroll: true })}
          className="h-[360px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-6 text-zinc-200 sm:h-[400px] sm:px-6 sm:text-sm"
        >
          {lines.map((l) =>
            l.kind === "in" ? (
              <div key={l.id} className="break-words">
                <span className="text-green">{PROMPT}</span> {l.body}
              </div>
            ) : (
              <div key={l.id} className={`mb-2 break-words whitespace-pre-wrap ${l.kind === "err" ? "text-[#ff6b81]" : ""}`}>
                {l.body}
              </div>
            ),
          )}
          <label className="flex items-center gap-2">
            <span className="shrink-0 text-green">{PROMPT}</span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-white caret-yellow outline-none"
            />
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {QUICK.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => run(q)}
            className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-xs shadow-[3px_3px_0_#111214] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            $ {q}
          </button>
        ))}
      </div>
    </section>
  );
}
