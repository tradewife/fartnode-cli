# FARTNODE Manifest (v0.2)
```yaml
name: ExampleProject
slug: example
repo: https://github.com/you/example

description: Turns JPEG narratives into live Solana economies.

token:
  standard: pumpfun | heaven | token-2022
  policy:
    model: creator_fee | deflationary | none
    fee_bps: 150
    burn_pct_of_fee: 50

launch:
  adapter: pumpfun | heaven | self-lp
  options:
    bundle_buys: 25        # pumpfun
    heaven_pool_type: "standard"
    dry_run: true

llm:
  provider: openrouter
  model: openai/gpt-4o-mini
  max_tokens: 512
  temperature: 0.6
  system: "You are a concise product announcer."

socials:
  twitter: "@example"

env:
  rpc_url: "https://api.mainnet-beta.solana.com"
  payer_secret: "env:WALLET_PAYER"
```

