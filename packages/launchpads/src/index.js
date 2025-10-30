import { PumpfunAdapter } from "./adapters/pumpfun.js";
import { HeavenAdapter } from "./adapters/heaven.js";
import { SelfLPAdapter } from "./adapters/selflp.js";
function pickAdapter(name) {
    switch ((name ?? "").toLowerCase()) {
        case "pumpfun": return new PumpfunAdapter();
        case "heaven": return new HeavenAdapter();
        default: return new SelfLPAdapter();
    }
}
export async function launchToken(ctx) {
    const adapterName = ctx?.options?.adapter ?? ctx?.adapter ?? "self-lp";
    const adapter = pickAdapter(adapterName);
    const merged = {
        dryRun: ctx?.dryRun,
        rpcUrl: ctx?.rpcUrl,
        payerSecret: ctx?.payerSecret,
        token: ctx?.token ?? { standard: "token-2022" },
        options: ctx?.options,
        meta: ctx?.meta
    };
    return adapter.createAndLaunch(merged);
}
