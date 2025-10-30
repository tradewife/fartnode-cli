import { spawn } from "node:child_process";
import { chatOpenRouter } from "./openrouter.js";

export async function startAgents({ manifest, dryRun }: { manifest:any; dryRun:boolean }) {
  const fs = await import("node:fs/promises");
  await fs.mkdir(".fartnode", { recursive: true });
  const character = {
    name: `${manifest?.name ?? "Project"} ShillArchitect`,
    bio: ["Announces releases, explains value props, posts tutorials, replies within guardrails."],
    plugins: ["@elizaos/plugin-twitter","@elizaos/plugin-farcaster"],
    settings: { model: "gpt-4o", temperature: 0.6 }
  };
  await fs.writeFile(".fartnode/character.json", JSON.stringify(character, null, 2));

  const system = manifest?.llm?.system ?? "You write concise, factual release announcements. No price talk.";
  const name = manifest?.name ?? "Project";
  const desc = manifest?.description ?? "Autonomous Solana micro-business.";
  const url = manifest?.repo ?? "https://github.com/you/fartnode";
  const sample = await chatOpenRouter([
    { role: "system", content: system },
    { role: "user", content: `Draft a single 240-char launch post for ${name}. Context: ${desc}. Link: ${url}. Include one crisp benefit and a call to action. No emojis.`}
  ], { model: manifest?.llm?.model, max_tokens: manifest?.llm?.max_tokens, temperature: manifest?.llm?.temperature });

  await fs.writeFile(".fartnode/sample_post.txt", sample + "\n");
  console.log(`[agents] sample post -> .fartnode/sample_post.txt`);
  console.log(`[agents] ${dryRun ? "DRY" : "LIVE"} start with .fartnode/character.json`);
  if (!dryRun) {
    const p = spawn("elizaos", ["start", "--character", ".fartnode/character.json"], { stdio: "inherit" });
    await new Promise((res) => p.on("exit", res));
  }
}
