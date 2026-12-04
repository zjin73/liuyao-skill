<div align="center">

# `LIUYAO-SKILL` · Classical Six-Yao & Waiying Agentic Engine

**Formalizing Ming-Qing & Modern Chinese Six-Yao Divination into a Zero-Hallucination Python Engine, Isolated Two-Layer Rule Machine, and Open Online Study Library.**

<p>
  <a href="https://zjin73.github.io/liuyao-skill/"><img src="https://img.shields.io/badge/Project%20Page-Paper%20Showcase-1a73e8?style=for-the-badge" alt="Project Page" /></a>
  <a href="https://zjin73.github.io/liuyao-skill/reader.html"><img src="https://img.shields.io/badge/Online%20Reader-4%20PDFs%20%2B%2013%20Docs-12b76a?style=for-the-badge" alt="Online Reader" /></a>
  <a href=".agents/skills/liuyao-prediction/SKILL.md"><img src="https://img.shields.io/badge/Agent%20Skill-Offline%20Ready-0d1016?style=for-the-badge" alt="Agent Skill" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-475467?style=for-the-badge" alt="MIT License" /></a>
</p>

**[English](README.md)** · **[简体中文](README.zh-CN.md)** · **[Interactive Showcase ↗](https://zjin73.github.io/liuyao-skill/)** · **[Online Book Reader ↗](https://zjin73.github.io/liuyao-skill/reader.html)**

</div>

---

## Abstract & Engineering Thesis

Large Language Models fail at classical Chinese **Six-Yao (六爻 / Na-Jia)** divination for two compounding reasons:
1. **Arithmetic & Charting Drift**: LLMs frequently miscompute Bagong house ownership, Shi/Ying positions, Najia earth branches, hidden spirits (Fu-Shen), and Xunkong voids when doing mental calculation.
2. **Theory Layer Contamination**: Classical treatises strictly separate the **Qualitative Outcome Layer (吉凶层)** from the **Detail & Imagery Layer (细节层)**—allowing Six Beasts, Shensha stars, and static transformed lines into outcome determination breaks the causal logic.

**`liuyao-skill`** eliminates both failure modes by distilling four canonical texts into a deterministic, **zero-dependency Python 3 engine (`paipan.py`)** paired with a **strictly isolated IF-THEN Agent Skill** and an **open online paper-style web showcase & book reader**.

---

## System Architecture

```mermaid
flowchart LR
  Input["User Input / Coin Toss<br/>(Optional Situational Omen)"] --> Step0{"Step 0: Mode Router<br/>Pure Liuyao / Synergy / Waiying"}
  Step0 -->|"Mode A / B"| Step1["Step 1: paipan.py<br/>Zero-Error Bagong & Najia Chart"]
  Step1 --> Step2["Step 2: 7 Reality Checks<br/>True Useful Spirit & Intent Line"]
  Step2 --> Step3["Step 3–4: Strict L1 Isolation<br/>Rule 0–3 Moving Line Filtering"]
  Step0 -->|"Mode C / Interrupt"| WY["Waiying 6-Step Protocol<br/>(waiying_synergy.md)"]
  Step3 --> Step5["Step 5: Structured Verdict<br/>Ji-Xiong + Windowed Ying-Qi + Xiang-Yi"]
  WY --> Step5
```

---

## Repository Contents & Distilled Corpus

### 1. Unified Offline Agent Skill (`.agents/skills/liuyao-prediction/`)
- [`SKILL.md`](.agents/skills/liuyao-prediction/SKILL.md) — Entry specification supporting three modes (**Pure Liuyao**, **Liuyao + Waiying Synergy**, and **Pure Waiying Rapid Protocol**).
- [`scripts/paipan.py`](.agents/skills/liuyao-prediction/scripts/paipan.py) — Standalone Python 3 stdlib engine computing Primary & Transformed Hexagrams, Eight-Palace Shi/Ying, Six Relatives, Six Beasts, Hidden Spirits, Xunkong, Month-Broken, Day-Clash (Dark-Move vs Day-Broken), Advancing/Retreating Spirits, Fanyin/Fuyin, Three-Harmony Frames, Disaster Signals, and Intent-Line (Xin-Nian-Yao) candidates.
- `references/` — Concise agent-ready manuals (`pipeline_rules.md`, `classified_divination.md`, `classical_glossary.md`, `waiying_synergy.md`, `waiying_lexicon.md`, `waiying_patterns.md`).

### 2. Distilled Knowledge Bases
- **`六爻知识库/` (6 Chapters)**: Formulaic charting pipeline (`00`–`01`), Month/Day/Moving inference library & Rule 0–3 (`02`), 12 hexagram-intent patterns & 24 Ying-Qi timing formulas (`03`), classical terminology translation (`04`), and 13 modern-aligned divination domains from *Zengshan Buyi* (`05`).
- **`知识库/` (7 Documents)**: Core theory & heuristics (`00`–`01`),万物类象 imagery lexicon (`02`), thematic index & complete step-by-step breakdowns of all **72 empirical cases** (`03`–`06`) from *Waiying Yucexue*.

### 3. Open Books & Online Reader (`book/`, `index.html`, `reader.html`)
All four source PDFs and distilled Markdown chapters are openly readable inline at **[`zjin73.github.io/liuyao-skill/reader.html`](https://zjin73.github.io/liuyao-skill/reader.html)**:
| Source Book | Author / Commentary | Pages | Online Reader |
| :--- | :--- | :---: | :--- |
| 《古筮真诠》上册 (*Gushi Zhenquan Vol.1*) | Zhu Chenbin (朱辰彬) | 906p | [Read Online ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E4%B8%8A%E5%86%8C%3D%E3%80%8A%E5%8F%A4%E7%AD%AE%E7%9C%9F%E8%AF%A0%E3%80%8B%E6%9C%B1%E8%BE%B0%E5%BD%AC.pdf) |
| 《古筮真诠》下册进阶篇 (*Advanced Vol.2*) | Zhu Chenbin (朱辰彬) | 165p | [Read Online ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E4%B8%8B%E5%86%8C%3D%E6%9C%B1%E8%BE%B0%E5%BD%AC%E4%B8%AD%E5%9B%BD%E6%91%87%E9%92%B1%E5%8F%A4%E5%8D%9C%E8%AE%B2%E4%B9%89%E8%BF%9B%E9%98%B6%E7%AF%87%E5%AE%8C%E6%95%B4%E7%89%88-%E5%BE%97%E6%9D%A5%E4%B8%8D%E6%98%93%2C%E8%B0%A8%E6%85%8E%E5%88%86%E5%8F%91.pdf) |
| 《增删卜易》 (*Zengshan Buyi*) | Yehe Elder / Wang Huying | 232p | [Read Online ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E5%A2%9E%20%E5%88%A0%20%E5%8D%9C%20%E6%98%93%EF%BC%88%E7%8E%8B%E8%99%8E%E5%BA%94%EF%BC%89.pdf) |
| 《外应预测学》 (*Waiying · 72 Cases*) | Liu Wenyuan (刘文元) | 229p | [Read Online ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E5%88%98%E6%96%87%E5%85%83%20%E5%A4%96%E5%BA%94%E9%A2%84%E6%B5%8B%E5%AD%A6%20%E5%A4%96%E5%BA%94%E8%AE%B2%E8%AF%BE%E6%95%B4%E7%90%86_72%E4%B8%AA%E6%A1%88%E4%BE%8Bce.pdf) |

---

## Quick Start (Offline CLI & Agent Integration)

### Option 1: Mount as an AI Agent Skill
Clone the repository and point your agent workspace (Antigravity / Claude Code / Codex / Cursor) to `.agents/skills/liuyao-prediction/`:

```bash
git clone https://github.com/zjin73/liuyao-skill.git
cd liuyao-skill
```

Or copy the skill directory into any existing project's `.agents/skills/` folder:

```bash
cp -r .agents/skills/liuyao-prediction /path/to/your/workspace/.agents/skills/
```

### Option 2: Run the Deterministic Charting CLI Offline
Zero external packages required (Python >= 3.8):

```bash
python3 .agents/skills/liuyao-prediction/scripts/paipan.py \
  --yaos 101O0X \
  --month 卯 \
  --day 甲子 \
  --yongshen 妻财
```

Add `--json` to emit machine-readable structured output for downstream pipelines.

### Option 3: Preview the Showcase & Online Library Locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000/index.html or http://localhost:8000/reader.html
```

---

## Citation & License

- **Skill code, web UI, and distilled knowledge notes** are released under the [MIT License](LICENSE).
- Original reference PDFs in `book/` are shared strictly for classical Sinology study and reproducible rule verification.

```bibtex
@misc{liuyao_skill_2026,
  title  = {liuyao-skill: Formalizing Classical Six-Yao Divination and Waiying Synergy as an Agent Skill},
  author = {zjin73},
  year   = {2026},
  url    = {https://github.com/zjin73/liuyao-skill}
}
```
