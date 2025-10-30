#!/usr/bin/env node
import { Command } from "commander";
import { loadManifest, qualityGates } from "./lib/core.js";
import { runKiloAuto } from "@fartnode/build";
import { mintWithFee, scheduleBuybackBurn } from "@fartnode/tokenomics";
import { launchToken } from "@fartnode/launchpads";
import { startAgents } from "@fartnode/agents";

const program = new Command();
program.name("fartnode").description("Autonomous Idea Factory").version("0.2.0");

program.command("ideate")
  .option("--n <num>", "number of ideas", "5")
  .action(async (opts) => {
    console.log(`Synthesizing ${opts.n} idea DNAs -> ./ideas/*.md (stub)`);
  });

program.command("ship")
  .option("--approve", "auto-approve gates")
  .action(async () => {
    const m = await loadManifest(); await runKiloAuto({ manifest: m });
  });

program.command("token").action(async () => {
  const m = await loadManifest();
  const policy = m?.token?.policy ?? {};
  const mint = await mintWithFee(policy);
  if (typeof policy.burn_pct_of_fee === "number") {
    await scheduleBuybackBurn(mint, policy.burn_pct_of_fee);
  }
});

program.command("launch")
  .option("--adapter <name>", "pumpfun|heaven|self-lp")
  .option("--dry", "dry-run")
  .action(async (opts) => {
    await qualityGates();
    const m = await loadManifest();
    const ctx = {
      dryRun: !!opts.dry || m?.launch?.options?.dry_run === true,
      token: {
        standard: (m?.token?.standard ?? "token-2022"),
        policy: m?.token?.policy
      },
      options: { ...m?.launch?.options, adapter: (opts.adapter ?? m?.launch?.adapter ?? "self-lp") },
      meta: { name: m?.name, slug: m?.slug }
    };
    const res = await launchToken(ctx as any);
    console.log("Launched via:", (ctx.options as any).adapter);
    console.log("Mint:", res.mint);
    console.log("URLs:", res.urls.join("  "));
    if (res.notes?.length) console.log("Notes:\n- " + res.notes.join("\n- "));
  });

program.command("shill")
  .option("--dry","no-post")
  .option("--model <id>","override LLM model id")
  .option("--temp <n>","override temperature", parseFloat)
  .action(async (o)=>{
    const m = await loadManifest();
    if (!m.llm) m.llm = {};
    if (o.model) m.llm.model = o.model;
    if (typeof o.temp === "number" && !Number.isNaN(o.temp)) m.llm.temperature = o.temp;
    await startAgents({ manifest: m, dryRun: !!o.dry });
  });

program.command("observe").action(async () => {
  console.log("Telemetry stream (stub)");
});

program.parseAsync(process.argv);
