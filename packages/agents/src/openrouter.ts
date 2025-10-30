import { setTimeout as delay } from "node:timers/promises";
type ChatMessage = { role: "system"|"user"|"assistant"; content: string };
type ChatRequest = { model: string; messages: ChatMessage[]; max_tokens?: number; temperature?: number; };
function env(name: string, d?: string) { return process.env[name] ?? d; }
export async function chatOpenRouter(
  messages: ChatMessage[],
  opts?: { model?: string; max_tokens?: number; temperature?: number }
): Promise<string> {
  const base = env("OPENROUTER_BASE","https://openrouter.ai/api/v1");
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("Missing OPENROUTER_API_KEY");
  const model = opts?.model ?? env("OPENROUTER_MODEL","openai/gpt-4o-mini")!;
  const max_tokens = opts?.max_tokens ?? Number(env("OPENROUTER_MAX_TOKENS","512"));
  const temperature = opts?.temperature ?? Number(env("OPENROUTER_TEMPERATURE","0.6"));
  const body: ChatRequest = { model, messages, max_tokens, temperature };
  let lastErr: any;
  for (let attempt=0; attempt<3; attempt++) {
    try {
      const r = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": env("OPENROUTER_HTTP_REFERER","https://github.com/you/fartnode")!,
          "X-Title": env("OPENROUTER_X_TITLE","FARTNODE")!
        },
        body: JSON.stringify(body)
      });
      if (!r.ok) throw new Error(`OpenRouter ${r.status}: ${await r.text()}`);
      const data = await r.json() as any;
      const text: string = data?.choices?.[0]?.message?.content ?? "";
      if (!text) throw new Error("Empty completion");
      return text.trim();
    } catch (e) { lastErr = e; await delay(250 * (attempt + 1)); }
  }
  throw lastErr ?? new Error("OpenRouter request failed");
}
