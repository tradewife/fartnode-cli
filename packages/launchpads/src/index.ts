import { PumpfunAdapter } from "./adapters/pumpfun.js";
import { HeavenAdapter } from "./adapters/heaven.js";
import { SelfLPAdapter } from "./adapters/selflp.js";
import type { LaunchContext, LaunchResult } from "./types.js";

function pickAdapter(name?: string) {
  switch ((name ?? "").toLowerCase()) {
    case "pumpfun": return new PumpfunAdapter();
    case "heaven": return new HeavenAdapter();
    default: return new SelfLPAdapter();
  }
}

export async function launchToken(ctx?: Partial<LaunchContext>): Promise<LaunchResult> {
  const adapterName = (ctx?.options as any)?.adapter ?? (ctx as any)?.adapter ?? "self-lp";
  const adapter = pickAdapter(adapterName);
  const merged: LaunchContext = {
    dryRun: ctx?.dryRun,
    rpcUrl: ctx?.rpcUrl,
    payerSecret: ctx?.payerSecret,
    token: ctx?.token ?? { standard: "token-2022" },
    options: ctx?.options,
    meta: ctx?.meta
  };
  return adapter.createAndLaunch(merged);
}
