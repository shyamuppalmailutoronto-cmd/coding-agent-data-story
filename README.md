# What’s the most cost-effective model you should use for most tasks?

A data story comparing 15 AI coding agents on 3 benchmarks and their cost per task (data: Artificial Analysis Coding Agent Index v2.1).

**Main message:** The best model depends on your task, but across all 3 benchmarks and cost, Gemini 4 Neon is the most cost-effective model for general use.

## What's here

| Path | What it is |
|---|---|
| `index.html`, `main.js`, `style.css` | The webpage, with two D3 charts that load the data |
| `coding-agent-benchmarks.csv` | Cleaned data used by the page |
| `data/raw/` | Raw text copied from the Artificial Analysis leaderboards |
| `scripts/clean_data.py` | Cleans `data/raw/` into the CSV |
| `datasets.md` | The 4 datasets written out as tables |
| `storyboard.png` / `.svg` | The storyboard (Hook → Rising Insights → Main Message → Solution) |
| `process-book-insights-and-storyboard.md` | Process book notes |

## Run locally

```bash
python3 scripts/clean_data.py      # rebuild the CSV from data/raw/
python3 -m http.server 8000        # then open http://localhost:8000
```
