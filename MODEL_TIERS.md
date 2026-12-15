# Provisional task tiers

F = frontier candidate, B = balanced, E = economy, X = exclude. Links identify provider evidence. The letters are product judgments, not measured scores. Until verified, use these for exploration only.

| Model | Chat | Classification / extraction | Summary | Code | RAG | Agent |
|---|---|---|---|---|---|---|
| [GPT-6.3 Astra](https://developers.openai.com/api/docs/models) | F | F | F | F | F | F |
| [GPT-6.2 Sol](https://developers.openai.com/api/docs/models) | B | B | B | B | B | B |
| [GPT-6.1 Terra](https://developers.openai.com/api/docs/models) | B | B | B | B | B | E |
| [GPT-6 Luna](https://developers.openai.com/api/docs/models) | E | B | E | E | E | E |
| [Claude Fable 5.2](https://platform.claude.com/docs/en/about-claude/models/overview) | F | F | F | F | F | F |
| [Claude Opus 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | F | F | F | F | F | F |
| [Claude Sonnet 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | B | B | B | B | B | B |
| [Claude Haiku 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | E | B | E | E | E | E |
| [Gemini 4 Carbon](https://ai.google.dev/gemini-api/docs/pricing) | F | F | F | F | F | F |
| [Gemini 4 Neon](https://ai.google.dev/gemini-api/docs/pricing) | B | B | B | F | B | B |
| [Gemini 4 Hydrogen](https://ai.google.dev/gemini-api/docs/pricing) | B | B | B | B | B | B |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | B | B | B | B | B | B |
| [Mistral Small 4](https://docs.mistral.ai/models/mistral-small-4-0-26-03) | B | B | B | E | B | E |
| [Ministral 3 (3B)](https://docs.mistral.ai/models/ministral-3-3b-25-12) | E | E | E | E | E | E |
| [DeepSeek V4 Pro](https://api-docs.deepseek.com/quick_start/pricing) | B | B | B | B | B | B |
| [DeepSeek Flash](https://api-docs.deepseek.com/quick_start/pricing) | E | B | E | E | E | B |
| [GPT OSS 120B](https://console.groq.com/docs/models) | B | B | B | B | B | B |
| [GPT OSS 20B](https://console.groq.com/docs/models) | E | B | E | E | E | E |
| [Qwen3.8 27B (preview)](https://console.groq.com/docs/models) | X | X | X | X | X | X |

## Reasoning and gaps

OpenAI positions Astra for difficult reasoning and Sol for general work. Terra is a writing candidate, with less evidence for long agent runs. Luna is intended for focused tasks, so classification gets a higher rating than code.

Anthropic emphasizes complex agent work for Fable and coding for Opus. Sonnet trades capability against latency. Haiku explicitly targets high-volume extraction. Google describes Carbon as its strongest reasoner, Neon for advanced engineering and Hydrogen for everyday workflows.

Mistral Large combines tools and reasoning. Smaller variants are conservative choices for short transformations. DeepSeek documents structured output and tool use for both models. Flash has [agent improvements](https://api-docs.deepseek.com/), but the Pro ratings remain assumptions. Groq lists model size and availability. Size alone is weak evidence for GPT OSS quality. Preview Qwen is excluded.

Before recommending a switch, run task-specific comparisons on representative prompts. Check exact field matches for extraction, factual coverage for summaries, test pass rate for code, citation fidelity for RAG, completed actions for agents and blinded preference for chat. Require the current model's acceptance threshold.
