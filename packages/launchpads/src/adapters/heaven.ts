import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";

export class HeavenAdapter implements LaunchAdapter {
  name() { return "heaven" as const; }
  canCreateToken() { return true; }
  async createAndLaunch(ctx: LaunchContext): Promise<LaunchResult> {
    const dry = !!ctx.dryRun;
    const poolType = String(ctx.options?.heaven_pool_type ?? "standard");
    const notes = [
      `policy=${ctx.token.policy?.model ?? "none"} fee_bps=${ctx.token.policy?.fee_bps ?? "n/a"} burn%=${ctx.token.policy?.burn_pct_of_fee ?? "n/a"}`,
      `poolType=${poolType}`,
      dry ? "DRY-RUN: no on-chain tx submitted" : "LIVE: submitting tx"
    ];
    const mint = "MintStubHeavenYYYYYYYYYYYY";
    const urls = ["https://heaven.xyz", dry ? "dry-run://heaven/create" : "tx://submitted/heaven"];
    return { urls, txs: dry ? [] : ["TxSigStub"], mint, notes };
  }
}
