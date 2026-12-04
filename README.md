<div align="center">

# LIUYAO · Classical Knowledge & Structured Reasoning

### Turn Classical Experience into Traceable Reasoning.

**A theory-first reading system and an offline-ready Agent Skill for Liuyao & Waiying.**

<p><b>English · 中文</b> — 64-Hexagram Dynamic Showcase × Theory Reader × Deterministic Agent Skill</p>

[![Showcase EN](https://img.shields.io/badge/Showcase-English-0f1218?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/en.html)
[![Showcase ZH](https://img.shields.io/badge/展示主页-中文版-1a73e8?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/)
[![Reader](https://img.shields.io/badge/Online_Reader-Theory_E--Book-8B5CF6?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/reader.html)
[![Skill](https://img.shields.io/badge/Agent_Skill-Offline_Ready-12b76a?style=for-the-badge)](.agents/skills/liuyao-prediction/SKILL.md)
[![License](https://img.shields.io/badge/Code-MIT-475467?style=for-the-badge)](LICENSE)

**[English Showcase ↗](https://zjin73.github.io/liuyao-skill/en.html)** · **[中文展示页 ↗](https://zjin73.github.io/liuyao-skill/)** · **[简体中文 README](README.zh-CN.md)** · **[Theory Reader ↗](https://zjin73.github.io/liuyao-skill/reader.html)**

</div>

---

## Overview

LIUYAO distills classical Six-Yao (*Zengshan Buyi*, *Gushi Zhenquan*) and Waiying (*Waiying Yucexue*) treatises into:
1. **An Apple Books–inspired theory reader** (`reader.html`) featuring PingFang typography, Day / Sepia / Night themes, and vector-regenerated diagrams;
2. **Two structured theoretical knowledge bases** (`六爻知识库/` and `知识库/`);
3. **A unified offline Agent Skill** (`.agents/skills/liuyao-prediction/`) backed by a deterministic zero-dependency Python 3 charting engine (`paipan.py`).

<div align="center">
  <img src="assets/figures/theory-pipeline-en.svg" alt="From literature to traceable explanation" width="900">
</div>

---

## Step-by-Step Usage & Invocation Guide

### Step 1 — Clone & Mount the Agent Skill (Offline Ready)
Clone this repository, or copy `.agents/skills/liuyao-prediction/` into your workspace or global skills folder (works out of the box with **Antigravity**, **Claude Code**, **Codex**, and **Cursor** — zero external APIs or pip dependencies required):

```bash
git clone https://github.com/zjin73/liuyao-skill.git
cd liuyao-skill

# Optional: copy the skill folder into any existing workspace
cp -r .agents/skills/liuyao-prediction /path/to/your/workspace/.agents/skills/
```

### Step 2 — Invoke Naturally in Your Agent (Automatic 3-Mode Routing)
Once mounted, send your query in natural language. [SKILL.md](.agents/skills/liuyao-prediction/SKILL.md) routes automatically among three modes:
- **Mode A (Pure Liuyao — Default)**: Provide bottom-to-top coin lines + month/day Gan-Zhi → executes full Liuyao pipeline (Steps 1–5).
  > *Example prompt*: `"Mao month, Jiazi day, inquiring about business partnership. Lines bottom-to-top: 101O0X. Analyze with liuyao-prediction."`
- **Mode B (Liuyao + Waiying Synergy)**: Include both coin tosses and situational omens observed during casting → cross-checks via [waiying_synergy.md](.agents/skills/liuyao-prediction/references/waiying_synergy.md).
  > *Example prompt*: `"Same chart 101O0X in Mao month, Jiazi day, plus sudden thunder outside when tossing the 4th line."`
- **Mode C (Waiying Rapid Protocol)**: If casting is strongly interrupted (e.g., broken cup, urgent call — never recast!) or no hexagram is thrown → routes directly to Waiying 6-step protocol.

### Step 3 — Run the Deterministic Charting CLI Directly (`paipan.py`)
The Agent runs `paipan.py` automatically in Step 1 so arithmetic and Najia placement never hallucinate. You can also invoke it directly from your terminal (`Python >= 3.8`):

```bash
python3 .agents/skills/liuyao-prediction/scripts/paipan.py \
  --yaos 101O0X \
  --month 卯 \
  --day 甲子 \
  --yongshen 妻财
```

- `--yaos`: Six lines **bottom-to-top** using either `1/0/O/X` (`1`=Young Yang, `0`=Young Yin, `O`=Moving Yang, `X`=Moving Yin) or comma-separated `单,拆,重,单,交,拆`.
- `--month`: Month Earth Branch (e.g. `寅`, `卯`, …, `丑`).
- `--day`: Day Stem-Branch (e.g. `甲子`, `庚寅`).
- `--yongshen` *(optional)*: Specify useful spirit (`父母`, `官鬼`, `兄弟`, `妻财`, `子孙`, `世爻`, `应爻`).
- `--json` *(optional)*: Emit full structured JSON (Primary & Transformed Hexagrams, Shi/Ying, Fu-Shen, Xunkong, Month-Broken, Day-Clash Dark-Move/Day-Broken, Three-Harmony Frames, Disaster Signals, and Intent-Line candidates).

### Step 4 — Trace Reasoning Layers & Read Theory Locally or Online
Following [pipeline_rules.md](.agents/skills/liuyao-prediction/references/pipeline_rules.md), the qualitative outcome check strictly isolates **Layer 1 (`Month + Day + Ben-Gua + Moving Bian-Yao`)** from **Layer 2 (`Six Beasts + Changsheng + Shensha + Static Transformed Lines`)** before converging on 2–3 timing windows.

To preview the showcase (`index.html` / `en.html`) and Apple Books–style reader (`reader.html`) locally:

```bash
python3 -m http.server 8000
# Open http://localhost:8000/en.html or http://localhost:8000/reader.html
```

---

## Repository Structure

```text
liuyao-skill/
├── .agents/skills/liuyao-prediction/   # Unified Skill spec, rules, & Python 3 paipan.py
├── 六爻知识库/                          # Structured Liuyao theory & IF-THEN rules (00–05)
├── 知识库/                              # Waiying core theory & lexicon (00–02)
├── assets/                             # Showcase scripts, Apple Books reader styles, & SVG figures
├── index.html                          # Chinese interactive project showcase
├── en.html                             # English interactive project showcase
└── reader.html                         # Online theory e-book reader (Day / Sepia / Night)
```

---

## Responsible Use & Disclaimer

> This project is intended for **traditional cultural knowledge organization and structured reasoning methodology research**. It does **not** constitute medical, legal, investment, or other real-world decision-making advice.

Code is released under the [MIT License](LICENSE). Rights in third-party classical source materials remain with their respective authors and publishers.
