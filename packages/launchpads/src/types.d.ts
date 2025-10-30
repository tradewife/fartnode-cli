export type LaunchContext = {
    dryRun?: boolean;
    rpcUrl?: string;
    payerSecret?: string;
    token: {
        standard: "pumpfun" | "heaven" | "token-2022";
        policy?: {
            model?: string;
            fee_bps?: number;
            burn_pct_of_fee?: number;
        };
    };
    options?: Record<string, unknown>;
    meta?: {
        name?: string;
        slug?: string;
    };
};
export type LaunchResult = {
    urls: string[];
    txs?: string[];
    mint?: string;
    notes?: string[];
};
export interface LaunchAdapter {
    name(): "pumpfun" | "heaven" | "self-lp";
    canCreateToken(): boolean;
    createAndLaunch(ctx: LaunchContext): Promise<LaunchResult>;
}
