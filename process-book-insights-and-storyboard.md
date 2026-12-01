# Process Book: Insights, Main Message & Storyboard

**Project topic:** Which AI coding agent gives the best results for the money?
**Audience:** Technical people who use AI tools and agents every day. They care about which model is good at their task and what it costs, more than about the model itself.

## Data used (5 datasets, 15 agent + model pairs)

All from Artificial Analysis (Coding Agent Index v2.1). Values are in [coding-agent-benchmarks.csv](coding-agent-benchmarks.csv).

1. **Coding Agent Index:** the overall score. It's the plain average of the 3 benchmarks below (e.g. Gemini 4 Neon: (43 + 65 + 68) / 3 ≈ 59).
2. **FrontierCode-AA 2.0:** hard, frontier-level coding problems.
3. **Terminal-Bench 4.1:** working in a command-line terminal.
4. **SWE-Atlas-QnA-AA:** answering questions about real codebases.
5. **Cost per task (USD):** average pay-per-token API cost per task. *Values still to be added.*

Caveats: each score is for a model *inside a specific agent tool* at a specific effort setting (e.g. "Claude Code – Claude Sonnet 5.5 (max)"), so the tool and setting affect the score too. The source shows 15 of its 65 models.

| Agent · model (effort) | Index | FrontierCode | Terminal-Bench | SWE-Atlas |
|---|---|---|---|---|
| Antigravity CLI · Gemini 4 Neon (xhigh) | **59** | 43 | 65 | 68 |
| Claude Code · Claude Fable 5.2 (xhigh) | 58 | **49** | 64 | 62 |
| Claude Code · Claude Opus 5.5 (max) | 58 | 44 | 65 | 66 |
| Claude Code · Claude Sonnet 5.5 (max) | 56 | 39 | 66 | 64 |
| Muse Code · Muse Wonder Full (max) | 54 | 35 | 60 | **69** |
| Codex · GPT-6.2 Astra (max) | 53 | 42 | 64 | 55 |
| Antigravity CLI · Gemini 4 Hydrogen (xhigh) | 52 | 37 | 60 | 60 |
| Codex · GPT-6.2 Sol (xhigh) | 50 | 40 | 58 | 51 |
| Kimi Code CLI · Kimi K3.1 Pro | 49 | 22 | **67** | 57 |
| Muse Code · Muse Wonder (max) | 44 | 24 | 47 | 62 |
| Grok Build · Grok 4.7 (xhigh) | 42 | 30 | 32 | 63 |
| Mistral Vibe · Mistral Large 4 (high) | 41 | 20 | 42 | 59 |
| OpenCode · GLM-5.3 (max) | 40 | 21 | 40 | 59 |
| Muse Code · Muse Ember (max) | 40 | 21 | 43 | 55 |
| DeepSeek Harness · DeepSeek V4.1 Flash 1017 (max) | 37 | 21 | 28 | 62 |

---

## 1. Individual exploration

Each team member writes their own 2–3 insights under their own name.

### Shyam Uppal
Tool used: `[fill in: e.g. Excel / Python / our dashboard prototype]`

1. **The top of the leaderboard is nearly a tie.** The top 4 agents score 56–59 on the overall index, only 3 points apart. Claude Sonnet 5.5 (56) is just 2 points behind Claude Opus 5.5 (58), and it beats Opus on Terminal-Bench (66 vs. 65). Below the top 4 the scores spread out, down to 37.
2. **No model wins every benchmark.** Each benchmark has a different #1: Claude Fable 5.2 on FrontierCode (49), Kimi K3.1 Pro on Terminal-Bench (67), and Muse Wonder Full on SWE-Atlas (69). The overall #1, Gemini 4 Neon, wins none of them. It ranks first because it's top 3 on all three (43 / 65 / 68). Being consistent beats being best at one thing.
3. **The overall rank hides specialists.** Kimi K3.1 Pro is #1 on Terminal-Bench (67, beating every flagship) but scores 22 on FrontierCode, which pulls its index down to 49. DeepSeek V4.1 Flash is last overall (37) but ties Claude Fable 5.2 on SWE-Atlas (62). SWE-Atlas barely separates models at all (51–69), while FrontierCode is the hardest benchmark (no model above 49) and is where the top models pull ahead.

### [Teammate 2 name]
1. …
2. …

### [Teammate 3 name]
1. …
2. …

---

## 2. Team discussion: notes

| Insight | Compelling? | Relevant to audience? | Supported by our data? | Keep? |
|---|---|---|---|---|
| Top 4 nearly tied (56–59) | | Yes: answers "do I need the most expensive model?" | Yes (index) | |
| No model wins every benchmark | | Yes: audience cares about category indexes | Yes (3 benchmarks) | |
| Overall rank hides specialists | | Yes: "which model for my task?" | Yes (3 benchmarks) | |
| *(teammates' insights)* | | | | |

---

## 3. Main message ("so what" statement)

> **The best model depends on your task, but across all 3 benchmarks and cost, Gemini 4 Neon is the most cost-effective model for general use.**

Gemini 4 Neon has the highest overall index (59) and is top 3 on every benchmark (#3 FrontierCode, #3 Terminal-Bench, #2 SWE-Atlas). At $6.86 per task it is also the cheapest of the top 4: Claude Sonnet 5.5 costs $11.40, Claude Opus 5.5 $12.61, and Claude Fable 5.2 $15.47 (more than twice as much for a lower score).


Cost = average pay-per-token API cost per task (USD). Muse Wonder Full has no public API, so it has no cost.

**Why we chose it:** Our goal is to use the raw data to answer one practical question for our audience: which model should I actually use? The honest answer depends on what each person uses it for. No single model wins every benchmark: Claude Fable 5.2 leads FrontierCode, Kimi K3.1 Pro leads Terminal-Bench, and Muse Wonder Full leads SWE-Atlas. But the question every user has in common is "which model is highly capable in general *and* cost-effective?"

We answer it by combining all 5 datasets:
- the overall Coding Agent Index,
- the three benchmark scores (FrontierCode-AA 2.0, Terminal-Bench 4.1, SWE-Atlas-QnA-AA),
- cost per task.

The top 4 agents are only 3 points apart on the index (59 vs. 56), so quality alone doesn't pick a winner, and cost per task decides it. The message speaks to our audience's main questions from Q3: is a cheaper model as good as an expensive one, and which model is best for most tasks?

---

## 4. Data storyboard

Built on the team's outline (Hook / Rising insights / Central message / Conclusion) from the process book.

| # | Story element | Frame title | Visualization (dataset) | What the viewer should take away |
|---|---|---|---|---|
| 1 | **Hook** | "What's the most cost-effective model you should use that is capable for most tasks?" | One big number: **3 points** separate the top 4 agents (59 vs. 56). *(Index)* | If the best models are almost tied, price should decide. |
| 2 | **Rising insight 1** | "The top is crowded" | Horizontal bar chart, all 15 agents, top 4 highlighted. *(Index)* | #1 vs. #4 is a small gap. The real drop-off is further down. |
| 3 | **Rising insight 2** | "No model wins everything" | Three small bar charts side by side, one per benchmark, with each leader highlighted: Fable 5.2, Kimi K3.1 Pro, Muse Wonder Full. *(FrontierCode, Terminal-Bench, SWE-Atlas)* | The best model depends on the task. Neon is #1 overall by being consistent. |
| 4 | **Rising insight 3** | "What does each one cost?" | Bar chart of cost per task, same model order as panel 2. *(Cost per task)* | Price differences are much bigger than score differences. |
| 5 | **Central message** | "Best value" | Scatter: cost per task (x) vs. index (y). The high-score, low-cost corner is highlighted and the chosen model is named. *(Index + cost)* | **`[Model X]` is nearly as good as #1 for a fraction of the cost.** |
| 6 | **Conclusion** | "Our top 3 general models, and do users agree?" | Three recommendation cards (best 3 general models), each with score, cost per task, and the compute/effort setting it was tested at (e.g. high / xhigh / max). Ends with the question: do users find it cost-effective for general tasks? | A concrete recommendation, plus how much compute to use for different tasks. |

**Storyboard image:** *(insert screenshot of the single-visual storyboard here)*

### Storyboard explained

**Hook: "What's the most cost-effective model you should use that is capable for most tasks?"**
We open with one surprising fact from the Coding Agent Index: the top 4 coding agents score 56–59, only 3 points apart. If the best models are almost tied on quality, the reader's real question becomes which one costs less. That pulls them into the story.

**Rising insights: agentic indexes and usage**
Three charts build the case step by step:
1. *Agentic index:* a bar chart of all 15 agents shows the crowded top and the drop-off below it (down to 37).
2. *Three benchmarks:* each benchmark has a different winner. Claude Fable 5.2 leads FrontierCode (49), Kimi K3.1 Pro leads Terminal-Bench (67), and Muse Wonder Full leads SWE-Atlas (69). The overall #1, Gemini 4 Neon, wins none of them but is top 3 on all three. So the "best" model depends on the task, and consistency matters.
3. *Cost per task:* bars in the same order as the index chart show how much each agent costs per task. The point is that the price differences are far bigger than the 3-point score difference.

**Central message: based on all this data, `[Model X]` is the best model**
A scatter of index score (up) vs. cost per task (right) puts all of the data in one picture. The top-left corner (high score, low cost) is the best value, and we name the model there. The reader can then confirm the pick on each of the three benchmarks.

**Conclusion: top 3 general models, and do users agree?**
We end with three recommendation cards. Each shows the model's score, cost per task, and the compute/effort setting it was tested at (high / xhigh / max), so readers know how much compute to use for different tasks. We close by asking whether users find the pick cost-effective for general tasks, which we check against user feedback.
