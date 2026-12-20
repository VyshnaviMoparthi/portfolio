import { LIMITS, basicAnswer, cleanTurns, parseAnswer, privateAnswer, systemPrompt } from "@/lib/chat";

export const runtime = "nodejs";
export const maxDuration = 20;

// Best effort: each server instance keeps its own counts. The real cap is the Gemini quota.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (hits.size > 5000) hits.clear();
  if (recent.length >= LIMITS.perMinute) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ error: "That’s a lot of questions at once. Try again in a minute." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const turns = cleanTurns(body?.turns);
  if (!turns) return Response.json({ error: "Type a question first." }, { status: 400 });
  const question = turns[turns.length - 1].text;

  const fixed = privateAnswer(question);
  if (fixed) return Response.json(fixed);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json(basicAnswer(question));

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const call = () => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(8_000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt() }] },
        contents: turns.map((t) => ({ role: t.role === "user" ? "user" : "model", parts: [{ text: t.text }] })),
        generationConfig: {
          maxOutputTokens: 1024,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: { answer: { type: "STRING" }, sources: { type: "ARRAY", items: { type: "STRING" } } },
            required: ["answer", "sources"],
          },
        },
      }),
    });
    let res = await call();
    if (res.status >= 500) {
      // Gemini is sometimes briefly overloaded. Try once more.
      await new Promise((r) => setTimeout(r, 1000));
      res = await call();
    }
    if (!res.ok) throw new Error(`Gemini returned ${res.status}`);
    const data = await res.json();
    const raw = (data.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("");
    const parsed = parseAnswer(raw);
    if (!parsed) throw new Error("Gemini returned an unreadable answer");
    return Response.json(parsed);
  } catch (err) {
    console.error("chat:", err instanceof Error ? err.message : err);
    return Response.json(basicAnswer(question));
  }
}
