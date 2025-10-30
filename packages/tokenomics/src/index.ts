export async function mintWithFee(cfg:{fee_bps?:number;max_fee?:string;burn_pct_of_fee?:number}){
  console.log("Minting (stub) with policy:", cfg);
  return "MintPubkeyStub";
}
export async function scheduleBuybackBurn(mint:string, pct:number){
  console.log("Scheduling buyback/burn", { mint, pct });
}
