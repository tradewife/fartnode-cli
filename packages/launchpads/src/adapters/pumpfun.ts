import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";

export class PumpfunAdapter implements LaunchAdapter {
  name() { return "pumpfun" as const; }
  canCreateToken() { return true; }
  async createAndLaunch(ctx: LaunchContext): Promise<LaunchResult> {
    const dry = !!ctx.dryRun;
    const bundle = Number(ctx.options?.bundle_buys ?? 0) || undefined;
    const notes = [
      `policy=${ctx.token.policy?.model ?? "none"} fee_bps=${ctx.token.policy?.fee_bps ?? "n/a"} burn%=${ctx.token.policy?.burn_pct_of_fee ?? "n/a"}`,
      bundle ? `bundled_buys=${bundle}` : "no_bundle",
      dry ? "DRY-RUN: no on-chain tx submitted" : "LIVE: submitting tx"
    ];
    const mint = "MintStubPumpFunXXXXXXXXXXXX";
    const urls = ["https://pump.fun", dry ? "dry-run://pumpfun/create" : "tx://submitted/pumpfun"];
    return { urls, txs: dry ? [] : ["TxSigStub"], mint, notes };
  }
}
