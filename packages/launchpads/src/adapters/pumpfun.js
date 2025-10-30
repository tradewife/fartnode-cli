export class PumpfunAdapter {
    name() { return "pumpfun"; }
    canCreateToken() { return true; }
    async createAndLaunch(ctx) {
        const dry = !!ctx.dryRun;
        const bundle = Number(ctx.options?.bundle_buys ?? 0) || undefined;
        // TODO: real creation flow using pump.fun program/API.
        // Context: cicere/pumpfun-bundler shows "create + N bundled buys".
        // Docs: pumpportal.fun/creation for API examples.
        const notes = [
            `policy=${ctx.token.policy?.model ?? "none"} fee_bps=${ctx.token.policy?.fee_bps ?? "n/a"} burn%=${ctx.token.policy?.burn_pct_of_fee ?? "n/a"}`,
            bundle ? `bundled_buys=${bundle}` : "no_bundle",
            dry ? "DRY-RUN: no on-chain tx submitted" : "LIVE: submitting tx"
        ];
        // Simulated results
        const mint = "MintStubPumpFunXXXXXXXXXXXX";
        const urls = [
            "https://pump.fun",
            dry ? "dry-run://pumpfun/create" : "tx://submitted/pumpfun"
        ];
        return { urls, txs: dry ? [] : ["TxSigStub"], mint, notes };
    }
}
