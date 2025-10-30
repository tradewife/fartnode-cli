export class SelfLPAdapter {
    name() { return "self-lp"; }
    canCreateToken() { return false; }
    async createAndLaunch(ctx) {
        const dry = !!ctx.dryRun;
        const urls = [dry ? "dry-run://self-lp" : "tx://submitted/self-lp"];
        return { urls, txs: dry ? [] : ["TxSigStub"], mint: "MintStubSelfLP", notes: ["Baseline LP bootstrapping"] };
    }
}
