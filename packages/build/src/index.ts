import { spawn } from "node:child_process";
export async function runKiloAuto({ manifest }: { manifest:any }) {
  const args = ["--auto", "Scaffold Solana app, tests, docs per manifest"];
  console.log("[build] invoking kilo:", ["kilocode", ...args].join(" "));
  const p = spawn("kilocode", args, { stdio: "inherit" });
  await new Promise((res) => p.on("exit", res));
}
