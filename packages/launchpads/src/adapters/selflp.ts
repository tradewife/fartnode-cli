import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";
export class SelfLPAdapter implements LaunchAdapter {
  name() { return "self-lp" as const; }
  canCreateToken() { return false; }
  async createAndLaunch(ctx: LaunchContext): Promise<LaunchResult> {
    const dry = !!ctx.dryRun;
    const urls = [dry ? "dry-run://self-lp" : "tx://submitted/self-lp"];
    return { urls, txs: dry ? [] : ["TxSigStub"], mint: "MintStubSelfLP", notes: ["Baseline LP bootstrapping"] };
  }
}
