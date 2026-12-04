<div align="center">

# LIUYAO

### 让古籍中的经验，成为可追溯的推理。

**A theory-first reading system and an interpretable Agent Skill for Liuyao and Waiying.**

<p><b>中文 · English</b> — 六十四卦动态演绎 × 理论电子书 × 可追溯推理</p>

[![Project](https://img.shields.io/badge/Project-Interactive_Showcase-0f1218?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/)
[![Reader](https://img.shields.io/badge/Reader-Pure_Reading-1a73e8?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/reader.html)
[![Skill](https://img.shields.io/badge/Agent-Traceable_Reasoning-6f42c1?style=for-the-badge)](.agents/skills/liuyao-prediction/SKILL.md)
[![License](https://img.shields.io/badge/Code-MIT-12b76a?style=for-the-badge)](LICENSE)

[![Live Demo](https://img.shields.io/badge/Live_Demo-007AFF?style=for-the-badge&logo=safari&logoColor=white)](https://zjin73.github.io/liuyao-skill/)
[![Read Online](https://img.shields.io/badge/Read_Online-8B5CF6?style=for-the-badge&logo=bookstack&logoColor=white)](https://zjin73.github.io/liuyao-skill/reader.html)
[![Share on X](https://img.shields.io/badge/Share_on_X-000000?style=for-the-badge&logo=x&logoColor=white)](https://twitter.com/intent/tweet?text=LIUYAO%20%E2%80%94%20a%20theory-first%20reading%20system%20and%20Agent%20Skill&url=https%3A%2F%2Fgithub.com%2Fzjin73%2Fliuyao-skill)

<sub>Traditional knowledge · structured for reading, reasoning, and review</sub>

**English / 中文** · [简体中文详细说明](README.zh-CN.md) · [Interactive Showcase ↗](https://zjin73.github.io/liuyao-skill/) · [Pure Reader ↗](https://zjin73.github.io/liuyao-skill/reader.html)

</div>

---

## What is LIUYAO?

LIUYAO 不是原书下载站，也不是把大量卦例机械搬到网页上的资料库。

它是一项小型知识工程实验：从六爻与外应文献中提取**理论、术语、判断条件与推理顺序**，再将它们组织为一套适合人阅读、也适合 Agent 调用的结构。

LIUYAO distills classical source material into readable theory, explicit rules, a deterministic charting script, and a reviewable Agent workflow. Its project page visualizes the 64 hexagrams and the changing elements through a responsive canvas animation.

> The goal is not to produce more mysterious answers.  
> The goal is to make every inference easier to trace, inspect, and question.

## Four layers, one reasoning chain

<div align="center">
  <img src="assets/figures/theory-pipeline.svg" alt="From literature to interpretable output" width="900">
</div>

<p align="center"><i>文献 → 知识 → 推理 → 解释 / Literature → knowledge → reasoning → explanation</i></p>

| Layer | Work | Output |
|:--|:--|:--|
| **Literature** | Preserve sources and historical context | A bounded corpus |
| **Knowledge** | Distill terminology, formulas, and rules | Theory chapters |
| **Reasoning** | Route questions, calculate charts, align rules | A reproducible pipeline |
| **Explanation** | Separate conclusion, evidence, and limits | A reviewable answer |

## Designed for pure reading

The online reader deliberately removes the feeling of browsing repository files:

**在线阅读体验：**章节化排版、苹方优先的界面字体、明暗主题、阅读进度与字号调节。桌面与移动端均有明显的返回主页入口。

- chapter-based HTML reading instead of embedded PDFs;
- Apple Books–inspired typography (`PingFang SC`), controlled line length, and generous spacing;
- crisp vector-regenerated theory diagrams (`assets/figures/*.svg`) paired with Day / Sepia / Night themes;
- no case index, raw-file controls, source downloads, or development code in the reading view.

**[Open the reader →](https://zjin73.github.io/liuyao-skill/reader.html)**

## The Agent Skill

The Skill separates free-form language from deterministic work. Chart calculation is handled by a script; theory routing and explanation follow explicit references.

```text
question
   ↓
mode routing ── pure Liuyao / Liuyao + Waiying / Waiying only
   ↓
charting & reality alignment
   ↓
rule filtering & inference
   ↓
conclusion + evidence + boundary
```

The executable protocol lives in [SKILL.md](.agents/skills/liuyao-prediction/SKILL.md).

## Repository

```text
liuyao-skill/
├── .agents/skills/liuyao-prediction/   # Skill, rules, and charting script
├── 六爻知识库/                          # Liuyao theory
├── 知识库/                              # Waiying theory
├── assets/                             # Showcase and reader interface
├── index.html                          # Interactive project page
└── reader.html                         # Pure-reading entry
```

## Principles

1. **Theory before cases** — cases support rules; they do not replace them.
2. **Calculation before interpretation** — deterministic work should not rely on mental arithmetic.
3. **Outcome apart from imagery** — qualitative judgment and descriptive detail use different evidence.
4. **Trace before confidence** — a conclusion should expose where it came from and where it may fail.

## Responsible use

This project is for traditional-culture research, knowledge organization, and Agent workflow experiments. It does not provide medical, legal, financial, or other professional advice.

Code is released under the repository license. Rights in third-party source material remain with their respective authors and publishers.

---

<div align="center">
  <b>LIUYAO</b><br>
  <sub>理 · 法 · 象 — from literature to traceable reasoning</sub>
</div>
