import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";
export declare class SelfLPAdapter implements LaunchAdapter {
    name(): "self-lp";
    canCreateToken(): boolean;
    createAndLaunch(ctx: LaunchContext): Promise<LaunchResult>;
}
