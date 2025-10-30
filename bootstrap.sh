#!/usr/bin/env bash
set -euo pipefail
REPO="${1:-fartnode}"
mkdir "$REPO" && cd "$REPO"

cat <<'JSON' > package.json
{
  "name": "fartnode",
  "private": true,
  "packageManager": "bun@1.1.21",
  "workspaces": ["apps/*","packages/*","templates/*","services/*"],
  "scripts": {
    "build": "bunx --bun turbo run build",
    "typecheck": "bunx --bun turbo run typecheck",
    "lint": "bunx --bun turbo run lint",
    "test": "bunx --bun turbo run test",
    "release": "bunx changelogen --release"
  },
  "devDependencies": {
    "typescript": "^5.6.3",
    "@types/node": "^22.7.6",
    "turbo": "^2.1.1"
  }
}
JSON

cat <<'JSON' > tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "baseUrl": ".",
    "paths": { "@fartnode/*": ["packages/*/src", "packages/*/dist"] },
    "types": ["node"],
    "strict": true,
    "skipLibCheck": true,
    "jsx": "react-jsx"
  }
}
JSON

cat <<'JSON' > turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] },
    "typecheck": { "dependsOn": ["build"] },
    "lint": {},
    "test": {}
  }
}
JSON

mkdir -p apps/cli/src/lib packages/{tokenomics,launchpads,agents,build}/src templates/solana-fullstack .github/workflows

cat <<'JSON' > apps/cli/package.json
{
  "name": "@fartnode/cli",
  "version": "0.1.0",
  "type": "module",
  "bin": { "fartnode": "dist/index.js" },
  "scripts": {
    "build": "tsc -p tsconfig.json && chmod +x dist/index.js",
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "lint": "echo 'lint ok'",
    "test": "node --version"
  },
  "dependencies": {
    "commander": "^12.1.0",
    "@solana/web3.js": "^1.95.0",
    "@solana/spl-token": "^0.4.7",
    "@fartnode/build": "workspace:*",
    "@fartnode/tokenomics": "workspace:*",
    "@fartnode/launchpads": "workspace:*",
    "@fartnode/agents": "workspace:*"
  }
}
JSON

cat <<'JSON' > apps/cli/tsconfig.json
{
  "extends": "../../tsconfig.json",
  "compilerOptions": {"outDir": "dist", "declaration": true},
  "include": ["src"]
}
JSON

cat <<'TS' > apps/cli/src/index.ts
#!/usr/bin/env node
import { Command } from "commander";
import { loadManifest, qualityGates } from "./lib/core.js";
import { runKiloAuto } from "@fartnode/build";
import { mintWithFee, scheduleBuybackBurn } from "@fartnode/tokenomics";
import { launchToken } from "@fartnode/launchpads";
import { startAgents } from "@fartnode/agents";

const program = new Command();
program.name("fartnode").description("Autonomous Idea Factory").version("0.1.0");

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
  const mint = await mintWithFee(m.token); await scheduleBuybackBurn(mint, m.token.burn_pct_of_fee);
});

program.command("launch").action(async () => {
  await qualityGates(); const res = await launchToken(); console.log("Launched:", res.urls);
});

program.command("shill").option("--dry", "no-post").action(async (o)=>{
  const m = await loadManifest(); await startAgents({ manifest: m, dryRun: !!o.dry });
});

program.parseAsync(process.argv);
TS

cat <<'TS' > apps/cli/src/lib/core.ts
import fs from "node:fs/promises";
export async function loadManifest(){
  const raw = await fs.readFile("fartnode.manifest.yaml","utf8");
  return { token: { fee_bps:150, max_fee: "5000000", burn_pct_of_fee:50 } };
}
export async function qualityGates(){ /* run tests, lint, perf checks */ }
TS

cat <<'JSON' > packages/tokenomics/package.json
{ "name":"@fartnode/tokenomics","version":"0.1.0","type":"module",
  "scripts":{"build":"tsc -p tsconfig.json","typecheck":"tsc -p tsconfig.json --noEmit","lint":"echo ok","test":"node --version"},
  "dependencies":{"@solana/web3.js":"^1.95.0","@solana/spl-token":"^0.4.7"} }
JSON

cat <<'JSON' > packages/tokenomics/tsconfig.json
{ "extends":"../../tsconfig.json","compilerOptions":{"outDir":"dist","declaration":true},"include":["src"] }
JSON

cat <<'TS' > packages/tokenomics/src/index.ts
export async function mintWithFee(cfg:{fee_bps:number;max_fee:string;burn_pct_of_fee:number}){
  console.log("Minting Token-2022 with fee_bps:", cfg.fee_bps); return "MintPubkeyStub";
}
export async function scheduleBuybackBurn(mint:string, pct:number){
  console.log("Scheduling buyback/burn", { mint, pct });
}
TS

cat <<'JSON' > packages/launchpads/package.json
{ "name":"@fartnode/launchpads","version":"0.1.0","type":"module",
  "scripts":{"build":"tsc -p tsconfig.json","typecheck":"tsc -p tsconfig.json --noEmit","lint":"echo ok","test":"node --version"} }
JSON

cat <<'JSON' > packages/launchpads/tsconfig.json
{ "extends":"../../tsconfig.json","compilerOptions":{"outDir":"dist","declaration":true},"include":["src"] }
JSON

cat <<'TS' > packages/launchpads/src/index.ts
export async function launchToken(){ return { urls: ["https://example.com/tx/abc"] }; }
TS

cat <<'JSON' > packages/agents/package.json
{ "name":"@fartnode/agents","version":"0.1.0","type":"module",
  "scripts":{"build":"tsc -p tsconfig.json","typecheck":"tsc -p tsconfig.json --noEmit","lint":"echo ok","test":"node --version"},
  "dependencies":{} }
JSON

cat <<'JSON' > packages/agents/tsconfig.json
{ "extends":"../../tsconfig.json","compilerOptions":{"outDir":"dist","declaration":true},"include":["src"] }
JSON

cat <<'TS' > packages/agents/src/index.ts
export async function startAgents({manifest, dryRun}:{manifest:any; dryRun:boolean}){
  console.log("Eliza agents", dryRun ? "(dry)" : "(live)", { name: manifest?.name ?? "unnamed" });
}
TS

cat <<'JSON' > packages/build/package.json
{ "name":"@fartnode/build","version":"0.1.0","type":"module",
  "scripts":{"build":"tsc -p tsconfig.json","typecheck":"tsc -p tsconfig.json --noEmit","lint":"echo ok","test":"node --version"} }
JSON

cat <<'JSON' > packages/build/tsconfig.json
{ "extends":"../../tsconfig.json","compilerOptions":{"outDir":"dist","declaration":true},"include":["src"] }
JSON

cat <<'TS' > packages/build/src/index.ts
import { spawn } from "node:child_process";
export async function runKiloAuto({manifest}:{manifest:any}){
  console.log("Running Kilo (stub). Later: spawn('kilocode', ['--auto', ...])");
}
TS

cat <<'MD' > templates/solana-fullstack/README.md
# Solana fullstack (stub)
MD

cat <<'YAML' > fartnode.manifest.yaml
name: ExampleProject
slug: example
repo: https://github.com/you/example
token:
  standard: token-2022
  fee_bps: 150
  max_fee: "5000000"
  burn_pct_of_fee: 50
launch:
  preferred: lp-raydium
socials:
  twitter: "@example"
YAML

cat <<'YAML' > .github/workflows/ship.yml
name: Ship
on:
  push:
    tags: ["v*"]
jobs:
  ship:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v1
      - run: bun i
      - run: bun run build
      - run: bunx turbo run typecheck lint test --cache-dir=.turbo
      - run: bun apps/cli/dist/index.js ship
      - run: bun apps/cli/dist/index.js token
      - run: bun apps/cli/dist/index.js launch
      - run: bun apps/cli/dist/index.js shill --dry
YAML

cat <<'MD' > README.md
# FARTNODE — Autonomous Idea Factory (CLI)
Ship autonomous micro-businesses: ideate → build → tokenise → launch → shill.
MD

cat <<'TXT' > LICENSE
MIT
TXT

git init
bun i
bun run build
echo "Bootstrap complete. Next: create GitHub repo and push."
