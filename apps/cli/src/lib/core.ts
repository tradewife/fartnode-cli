import fs from "node:fs/promises";
import YAML from "yaml";

export async function loadManifest(){
  const raw = await fs.readFile("fartnode.manifest.yaml","utf8");
  const m = YAML.parse(raw);
  if (!m?.token) throw new Error("Manifest missing 'token' section");
  return m;
}

export async function qualityGates(){
  // v0 stubs: wire tests/perf later
  return true;
}
