"""Clean the raw Artificial Analysis copies in data/raw/ into one tidy CSV.

Each raw file is text copied from one leaderboard chart: a title line, the
agent names in ranked order (often as markdown links), then the values in
the same order. This script:
  1. strips links and finds the name lines and value lines,
  2. pairs each name with its value (same position in the list),
  3. splits "Agent - Model (effort) (Org)" into agent / model / effort,
  4. converts values to numbers ("$6.86" -> 6.86),
  5. merges all files on (agent, model, effort) and checks the result,
  6. writes coding-agent-benchmarks.csv.

Run from the project folder:  python3 scripts/clean_data.py
"""
import csv
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "coding-agent-benchmarks.csv"

# raw file -> output column
FILES = {
    "coding_agent_index.txt": "coding_agent_index",
    "frontiercode.txt": "frontiercode_aa_2_0",
    "terminal_bench.txt": "terminal_bench_4_1",
    "swe_atlas.txt": "swe_atlas_qna_aa",
    "cost_per_task.txt": "cost_per_task_usd",
}
EFFORTS = {"low", "medium", "high", "xhigh", "max"}
LINK = re.compile(r"^\[(.+)\]\(.+\)$")
VALUE = re.compile(r"^\$?\d+(\.\d+)?$")


def parse_name(raw):
    """'Codex - GPT-6.2 Sol (xhigh) (OpenAI)' -> ('Codex', 'GPT-6.2 Sol', 'xhigh')."""
    agent, rest = [p.strip() for p in raw.split(" - ", 1)]
    effort = ""
    # Peel off trailing "(...)" groups: an effort level, or an org/provider tag (dropped).
    while (m := re.search(r"\s*\(([^()]+)\)$", rest)):
        tag = m.group(1).strip()
        if tag.lower() in EFFORTS:
            effort = tag.lower()
        rest = rest[: m.start()].strip()
    return agent, rest, effort


def parse_file(path):
    names, values = [], []
    for line in path.read_text().splitlines():
        line = line.strip()
        if not line:
            continue
        if m := LINK.match(line):
            line = m.group(1)
        if VALUE.match(line):
            values.append(float(line.lstrip("$")))
        elif " - " in line and not line[0].isdigit():
            names.append(parse_name(line))
    if len(names) != len(values):
        raise ValueError(f"{path.name}: {len(names)} names but {len(values)} values")
    return dict(zip(names, values))


def main():
    rows = {}
    for fname, col in FILES.items():
        for key, val in parse_file(RAW / fname).items():
            rows.setdefault(key, {})[col] = val

    # Checks: every agent has the 3 benchmarks + index, and the index is their average
    # (within 1 point, because the site rounds each benchmark score before showing it).
    for (agent, model, effort), r in rows.items():
        for col in ("coding_agent_index", "frontiercode_aa_2_0", "terminal_bench_4_1", "swe_atlas_qna_aa"):
            assert col in r, f"{model}: missing {col}"
        avg = (r["frontiercode_aa_2_0"] + r["terminal_bench_4_1"] + r["swe_atlas_qna_aa"]) / 3
        assert abs(avg - r["coding_agent_index"]) <= 1.0, f"{model}: index {r['coding_agent_index']} != avg {avg:.1f}"

    header = ["agent", "model", "effort", "coding_agent_index", "frontiercode_aa_2_0",
              "terminal_bench_4_1", "swe_atlas_qna_aa", "cost_per_task_usd"]
    ordered = sorted(rows.items(), key=lambda kv: -kv[1]["coding_agent_index"])
    with OUT.open("w", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(header)
        for (agent, model, effort), r in ordered:
            cost = r.get("cost_per_task_usd")
            w.writerow([agent, model, effort,
                        *(int(r[c]) for c in header[3:7]),
                        f"{cost:.2f}" if cost is not None else ""])

    missing = [k[1] for k, r in rows.items() if "cost_per_task_usd" not in r]
    print(f"Wrote {OUT.name}: {len(rows)} agents. No cost data for: {', '.join(missing) or 'none'}")


if __name__ == "__main__":
    main()
