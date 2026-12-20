import assert from "node:assert/strict";
import { test } from "node:test";
import { LIMITS, basicAnswer, cleanTurns, parseAnswer, privateAnswer, suggestions, systemPrompt } from "../lib/chat";

test("suggested questions reach the right section without AI", () => {
  assert.deepEqual(suggestions.map((s) => basicAnswer(s).sources[0]), ["claimpilot", "docqa", "skills"]);
  assert.equal(basicAnswer("How do I contact her?").sources[0], "contact");
  assert.match(basicAnswer("Who does she work for right now?").answer, /prefers to share/);
  assert.deepEqual(basicAnswer("xyzzy plugh").sources, []);
});

test("made-up sources are dropped and bad JSON is refused", () => {
  assert.deepEqual(parseAnswer('{"answer":"Hi","sources":["skills","fake","skills"]}')?.sources, ["skills"]);
  assert.equal(parseAnswer("not json"), null);
  assert.equal(parseAnswer('{"answer":"  "}'), null);
});

test("turns are limited and must end with a question", () => {
  const many = Array.from({ length: 21 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", text: "x".repeat(5000) }));
  const t = cleanTurns(many)!;
  assert.ok(t.length <= LIMITS.turns && t[0].role === "user" && t.at(-1)!.text.length === LIMITS.question);
  assert.equal(cleanTurns([{ role: "assistant", text: "hi" }]), null);
  assert.equal(cleanTurns("hi"), null);
  assert.equal(cleanTurns([{ role: "system", text: "hi" }]), null);
});

test("no phone number in the prompt", () => {
  assert.doesNotMatch(systemPrompt(), /\d{3}[-\s]\d{4}/);
});

test("visa, pay and start date always get the fixed reply", () => {
  for (const q of ["Does she need H1B sponsorship?", "is she on OPT?", "What salary does she want?", "Is she a US citizen?", "authorized to work in the US?", "What is her notice period?"])
    assert.match(privateAnswer(q)?.answer ?? "", /prefers to talk about that herself/, q);
  for (const q of ["Did she opt for LangGraph?", "How does ClaimPilot decide the payout?", "What has she built with AI agents?", "Can agents adopt new tools?"])
    assert.equal(privateAnswer(q), null, q);
});
