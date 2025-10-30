# LLM settings (optional, per project)
```yaml
llm:
  provider: openrouter
  model: openai/gpt-4o-mini      # overrides env default
  max_tokens: 512
  temperature: 0.6
  cost_cap_usd: 0.50             # guardrail per run
  system: "You are a concise product announcer..."
```
