# Datasets

Source: Artificial Analysis, Coding Agent Index v2.1. 15 coding agents (a model running inside an agent tool at a given effort setting).

We use **3 benchmarks + usage** as our data. The **overall index** is just the average of the 3 benchmarks, so we use it only as a summary visual.

## 1. FrontierCode-AA 2.0 (higher is better)
Hard, frontier-level coding problems.

| Rank | Agent · model (effort) | Score |
|---|---|---|
| 1 | Claude Code · Claude Fable 5.2 (xhigh) | 49 |
| 2 | Claude Code · Claude Opus 5.5 (max) | 44 |
| 3 | Antigravity CLI · Gemini 4 Neon (xhigh) | 43 |
| 4 | Codex · GPT-6.2 Astra (max) | 42 |
| 5 | Codex · GPT-6.2 Sol (xhigh) | 40 |
| 6 | Claude Code · Claude Sonnet 5.5 (max) | 39 |
| 7 | Antigravity CLI · Gemini 4 Hydrogen (xhigh) | 37 |
| 8 | Muse Code · Muse Wonder Full (max) | 35 |
| 9 | Grok Build · Grok 4.7 (xhigh) | 30 |
| 10 | Muse Code · Muse Wonder (max) | 24 |
| 11 | Kimi Code CLI · Kimi K3.1 Pro | 22 |
| 12 | OpenCode · GLM-5.3 (max) | 21 |
| 12 | Muse Code · Muse Ember (max) | 21 |
| 12 | DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | 21 |
| 15 | Mistral Vibe · Mistral Large 4 (high) | 20 |

## 2. Terminal-Bench 4.1 (higher is better)
Working in a command-line terminal.

| Rank | Agent · model (effort) | Score |
|---|---|---|
| 1 | Kimi Code CLI · Kimi K3.1 Pro | 67 |
| 2 | Claude Code · Claude Sonnet 5.5 (max) | 66 |
| 3 | Antigravity CLI · Gemini 4 Neon (xhigh) | 65 |
| 3 | Claude Code · Claude Opus 5.5 (max) | 65 |
| 5 | Claude Code · Claude Fable 5.2 (xhigh) | 64 |
| 5 | Codex · GPT-6.2 Astra (max) | 64 |
| 7 | Antigravity CLI · Gemini 4 Hydrogen (xhigh) | 60 |
| 7 | Muse Code · Muse Wonder Full (max) | 60 |
| 9 | Codex · GPT-6.2 Sol (xhigh) | 58 |
| 10 | Muse Code · Muse Wonder (max) | 47 |
| 11 | Muse Code · Muse Ember (max) | 43 |
| 12 | Mistral Vibe · Mistral Large 4 (high) | 42 |
| 13 | OpenCode · GLM-5.3 (max) | 40 |
| 14 | Grok Build · Grok 4.7 (xhigh) | 32 |
| 15 | DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | 28 |

## 3. SWE-Atlas-QnA-AA (higher is better)
Answering questions about real codebases.

| Rank | Agent · model (effort) | Score |
|---|---|---|
| 1 | Muse Code · Muse Wonder Full (max) | 69 |
| 2 | Antigravity CLI · Gemini 4 Neon (xhigh) | 68 |
| 3 | Claude Code · Claude Opus 5.5 (max) | 66 |
| 4 | Claude Code · Claude Sonnet 5.5 (max) | 64 |
| 5 | Grok Build · Grok 4.7 (xhigh) | 63 |
| 6 | Claude Code · Claude Fable 5.2 (xhigh) | 62 |
| 6 | DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | 62 |
| 6 | Muse Code · Muse Wonder (max) | 62 |
| 9 | Antigravity CLI · Gemini 4 Hydrogen (xhigh) | 60 |
| 10 | Mistral Vibe · Mistral Large 4 (high) | 59 |
| 10 | OpenCode · GLM-5.3 (max) | 59 |
| 12 | Kimi Code CLI · Kimi K3.1 Pro | 57 |
| 13 | Codex · GPT-6.2 Astra (max) | 55 |
| 13 | Muse Code · Muse Ember (max) | 55 |
| 15 | Codex · GPT-6.2 Sol (xhigh) | 51 |

## 4. Usage: cost per task (lower is better)
Average pay-per-token API cost to complete one task (USD). It reflects both the token price and how many tokens the agent uses.

| Rank | Agent · model (effort) | Cost per task |
|---|---|---|
| 1 | Muse Code · Muse Ember (max) | $0.22 |
| 2 | DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | $0.32 |
| 3 | Codex · GPT-6.2 Sol (xhigh) | $0.90 |
| 4 | Mistral Vibe · Mistral Large 4 (high) | $1.34 |
| 5 | Kimi Code CLI · Kimi K3.1 Pro | $2.94 |
| 6 | Antigravity CLI · Gemini 4 Hydrogen (xhigh) | $4.45 |
| 7 | Codex · GPT-6.2 Astra (max) | $5.12 |
| 8 | OpenCode · GLM-5.3 (max) | $5.41 |
| 9 | Antigravity CLI · Gemini 4 Neon (xhigh) | $6.86 |
| 10 | Muse Code · Muse Wonder (max) | $7.59 |
| 11 | Claude Code · Claude Sonnet 5.5 (max) | $11.40 |
| 12 | Claude Code · Claude Opus 5.5 (max) | $12.61 |
| 13 | Grok Build · Grok 4.7 (xhigh) | $15.35 |
| 14 | Claude Code · Claude Fable 5.2 (xhigh) | $15.47 |
| – | Muse Code · Muse Wonder Full (max) | no public API |

## Summary: overall index (average of the 3 benchmarks)

| Agent · model (effort) | FrontierCode | Terminal-Bench | SWE-Atlas | **Overall index** | Cost per task |
|---|---|---|---|---|---|
| Antigravity CLI · Gemini 4 Neon (xhigh) | 43 | 65 | 68 | **59** | $6.86 |
| Claude Code · Claude Fable 5.2 (xhigh) | 49 | 64 | 62 | **58** | $15.47 |
| Claude Code · Claude Opus 5.5 (max) | 44 | 65 | 66 | **58** | $12.61 |
| Claude Code · Claude Sonnet 5.5 (max) | 39 | 66 | 64 | **56** | $11.40 |
| Muse Code · Muse Wonder Full (max) | 35 | 60 | 69 | **54** | – |
| Codex · GPT-6.2 Astra (max) | 42 | 64 | 55 | **53** | $5.12 |
| Antigravity CLI · Gemini 4 Hydrogen (xhigh) | 37 | 60 | 60 | **52** | $4.45 |
| Codex · GPT-6.2 Sol (xhigh) | 40 | 58 | 51 | **50** | $0.90 |
| Kimi Code CLI · Kimi K3.1 Pro | 22 | 67 | 57 | **49** | $2.94 |
| Muse Code · Muse Wonder (max) | 24 | 47 | 62 | **44** | $7.59 |
| Grok Build · Grok 4.7 (xhigh) | 30 | 32 | 63 | **42** | $15.35 |
| Mistral Vibe · Mistral Large 4 (high) | 20 | 42 | 59 | **41** | $1.34 |
| OpenCode · GLM-5.3 (max) | 21 | 40 | 59 | **40** | $5.41 |
| Muse Code · Muse Ember (max) | 21 | 43 | 55 | **40** | $0.22 |
| DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | 21 | 28 | 62 | **37** | $0.32 |

The same data, machine-readable, is in [coding-agent-benchmarks.csv](coding-agent-benchmarks.csv).
