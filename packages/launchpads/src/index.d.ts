import type { LaunchContext, LaunchResult } from "./types.js";
export type { LaunchContext, LaunchResult, LaunchAdapter } from "./types.js";
export declare function launchToken(ctx?: Partial<LaunchContext>): Promise<LaunchResult>;
