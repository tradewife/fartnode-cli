export declare function mintWithFee(cfg: {
    fee_bps?: number;
    max_fee?: string;
    burn_pct_of_fee?: number;
}): Promise<string>;
export declare function scheduleBuybackBurn(mint: string, pct: number): Promise<void>;
