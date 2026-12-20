"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { LIMITS, basicAnswer, privateAnswer, suggestions, type Answer, type Turn } from "@/lib/chat";
import { links, sources } from "@/lib/profile";

type Item = { role: "user"; text: string } | { role: "assistant"; text: string; from: string[]; mode: Answer["mode"] };
const label = (id: string) => sources.find((s) => s.id === id)?.label ?? id;

/** Make her email and "LinkedIn" clickable inside an answer. */
function Linked({ text }: { text: string }) {
  return text.split(new RegExp(`(${links.email.replaceAll(".", "\\.")}|LinkedIn)`)).map((part, i) =>
    part === links.email || part === "LinkedIn" ? (
      <a key={i} href={part === "LinkedIn" ? links.linkedin : `mailto:${links.email}`} className="font-medium text-plum underline underline-offset-2">{part}</a>
    ) : (
      part
    ),
  );
}

export default function Ask() {
  const [items, setItems] = useState<Item[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [items, busy]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setError("");
    setText("");
    setBusy(true);
    const next: Item[] = [...items, { role: "user", text: q }];
    setItems(next);
    let result: Answer;
    try {
      const turns: Turn[] = next.map(({ role, text }) => ({ role, text }));
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ turns }) });
      if (res.status === 429) {
        setError((await res.json()).error);
        setItems(items);
        setText(q);
        setBusy(false);
        return;
      }
      if (!res.ok) throw new Error();
      result = await res.json();
    } catch {
      result = privateAnswer(q) ?? basicAnswer(q);
    }
    setItems([...next, { role: "assistant", text: result.answer, from: result.sources, mode: result.mode }]);
    setBusy(false);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    ask(text);
  }

  return (
    <div className="flex h-[30rem] flex-col rounded-2xl bg-white text-ink shadow-[0_24px_60px_-24px_rgba(107,29,79,.35)]">
      <div className="border-b border-line px-5 py-4">
        <h2 className="text-lg font-semibold">Ask about my work</h2>
        <p className="text-sm text-soft">An AI answers from this page and shows where it looked.</p>
      </div>
      <div ref={log} role="log" aria-label="Conversation" aria-live="polite" className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {items.length === 0 && (
          <div className="flex flex-col items-start gap-2">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)} className="min-h-11 rounded-xl bg-blush px-4 py-2 text-left font-medium text-plum hover:bg-blush-deep">
                {s}
              </button>
            ))}
          </div>
        )}
        {items.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-plum px-4 py-2 text-white">{m.text}</p>
          ) : (
            <div key={i} className="max-w-[92%]">
              <p className="[overflow-wrap:anywhere]"><Linked text={m.text} /></p>
              {m.from.length > 0 && (
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-soft">
                  From
                  {m.from.map((id) => (
                    <a key={id} href={`#${id}`} className="rounded-md bg-marigold/30 px-2 py-0.5 font-medium text-ink hover:bg-marigold/60">{label(id)}</a>
                  ))}
                </p>
              )}
              {m.mode === "basic" && <p className="mt-1 text-sm text-soft">Short saved answer. The AI is busy right now.</p>}
            </div>
          ),
        )}
        {busy && <p className="text-soft">Looking through her work…</p>}
      </div>
      {error && <p role="alert" className="px-5 pb-2 text-sm font-medium text-alert">{error}</p>}
      <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
        <label htmlFor="question" className="sr-only">Your question</label>
        <input id="question" value={text} onChange={(e) => setText(e.target.value)} maxLength={LIMITS.question} autoComplete="off" placeholder="Type a question" className="min-h-11 min-w-0 flex-1 rounded-xl border border-line px-4 placeholder:text-soft" />
        <button type="submit" disabled={busy || !text.trim()} className="min-h-11 rounded-xl bg-marigold px-5 font-semibold text-ink hover:bg-marigold-deep disabled:bg-blush disabled:text-soft">Ask</button>
      </form>
    </div>
  );
}
