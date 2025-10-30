import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";
export declare class PumpfunAdapter implements LaunchAdapter {
    name(): "pumpfun";
    canCreateToken(): boolean;
    createAndLaunch(ctx: LaunchContext): Promise<LaunchResult>;
}
