import type { LaunchAdapter, LaunchContext, LaunchResult } from "../types.js";
export declare class HeavenAdapter implements LaunchAdapter {
    name(): "heaven";
    canCreateToken(): boolean;
    createAndLaunch(ctx: LaunchContext): Promise<LaunchResult>;
}
