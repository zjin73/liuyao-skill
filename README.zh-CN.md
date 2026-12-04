<div align="center">

# LIUYAO · 古筮六爻与外应知识工程

### 让古籍中的经验，成为可追溯的推理。

**六十四卦动态演绎 · 苹果书风理论电子书 · 离线可执行 Agent Skill**

[![中文展示页](https://img.shields.io/badge/展示主页-中文版-1a73e8?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/)
[![English Page](https://img.shields.io/badge/Showcase-English-0f1218?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/en.html)
[![在线阅读](https://img.shields.io/badge/在线阅读器-理论电子书-8B5CF6?style=for-the-badge)](https://zjin73.github.io/liuyao-skill/reader.html)
[![Skill](https://img.shields.io/badge/Agent_Skill-完全离线可用-12b76a?style=for-the-badge)](.agents/skills/liuyao-prediction/SKILL.md)

**简体中文** · [English README](README.md) · [English Showcase ↗](https://zjin73.github.io/liuyao-skill/en.html)

</div>

---

## 项目简介

将《增删卜易》《古筮真诠》《外应预测学》中的理论、术语与推演规律整理为：
1. **Apple Books 风格纯阅读理论电子书**（[reader.html](https://zjin73.github.io/liuyao-skill/reader.html)）：苹方排版、白昼/暖纸/夜间三色主题，内嵌清晰重绘的矢量原理图解；
2. **结构化六爻与外应知识库**（`六爻知识库/`、`知识库/`）；
3. **可完全离线运行的统一 Agent Skill**（`.agents/skills/liuyao-prediction/` + 零外部依赖排盘脚本 `paipan.py`）。

<div align="center">
  <img src="assets/figures/theory-pipeline.svg" width="900" alt="文献、知识、推理与解释的四层流程图">
</div>

---

## 一步步使用与调用指南

### 第 1 步：克隆仓库并装载 Skill（纯本地离线）
克隆仓库，或将 `.agents/skills/liuyao-prediction/` 复制到任意工作区或全局技能目录，即可被 **Antigravity、Claude Code、Codex、Cursor** 等直接识别（**仅需 Python ≥ 3.8 标准库，无需联网或第三方包**）：

```bash
git clone https://github.com/zjin73/liuyao-skill.git
cd liuyao-skill

# 如需挂载到你自己的其他工作区：
cp -r .agents/skills/liuyao-prediction /path/to/your/workspace/.agents/skills/
```

### 第 2 步：在对话中向 Agent 发起调用（自动识别三种模式）
装载后用自然语言提问即可，[SKILL.md](.agents/skills/liuyao-prediction/SKILL.md) 会自动完成路由：
- **模式 A（纯六爻，默认）**：只给出摇卦记录与月日干支，按《增删卜易》《古筮真诠》推进 1–5 步。
  > 示例：「卯月甲子日问合作求财，自初爻至上爻为 `101O0X`，请按六爻规范推演。」
- **模式 B（六爻 + 外应协同）**：同时描述摇卦或问测时的现场异动、方位或来电打断，自动接入 [waiying_synergy.md](.agents/skills/liuyao-prediction/references/waiying_synergy.md) 互证定疑。
  > 示例：「卯月甲子日占问同上 `101O0X`，起第四爻时窗外突然打雷，请六爻+外应合断。」
- **模式 C（打断停摇 / 纯外应速断）**：摇卦途中有强外应打断（立即停摇、绝不重摇）或无卦直测时，直接运行外应 6 步速断协议。

### 第 3 步：直接调用确定性排盘脚本（CLI / JSON）
Agent 在推演第 1 步会自动调用 `paipan.py` 避免心算错位；你也可以直接在终端单独调用：

```bash
python3 .agents/skills/liuyao-prediction/scripts/paipan.py \
  --yaos 101O0X \
  --month 卯 \
  --day 甲子 \
  --yongshen 妻财
```

参数说明：
- `--yaos`：自初爻至上爻 6 爻序列，支持 `1/0/O/X`（少阳/少阴/老阳动/老阴动）或逗号分隔 `单,拆,重,单,交,拆`；
- `--month`：月建地支（如 `寅`、`卯`、…、`丑`）；
- `--day`：日柱干支（如 `甲子`、`庚寅`）；
- `--yongshen`（可选）：直接指定用神（`父母` / `官鬼` / `兄弟` / `妻财` / `子孙` / `世爻` / `应爻`）；
- `--json`（可选）：输出完整结构化 JSON（本变卦、八宫世应、六亲、伏神、六神、旬空、月破、日冲暗动/日破、吉凶进退神、反吟、三合局候选、灾卦预警及心念爻 4 步定位）。

### 第 4 步：两层隔离推演与本地网页预览
推演过程严格隔离**吉凶极简层**（月令+日令+主卦+变卦动爻）与**细节象意层**（六神、十二长生、神煞、藏爻、变卦静爻），杜绝混层误判。本地预览展示页与在线电子书可运行：

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/index.html （中文）
# 或 http://localhost:8000/en.html （英文） / http://localhost:8000/reader.html （阅读器）
```

---

## 仓库结构

```text
.agents/skills/liuyao-prediction/   统一 Agent Skill、推理手册与排盘脚本 (paipan.py)
六爻知识库/                          六爻基础与进阶理论知识库 (00–05)
知识库/                              外应核心理论与类象辞典 (00–02)
assets/                             展示页与阅读器样式、脚本及重绘矢量图解
index.html                          中文工作展示页
en.html                             英文工作展示页
reader.html                         Apple Books 风格纯阅读电子书
```

---

## 声明与边界

> 本项目用于**传统文化知识整理与推理方法研究**，不构成医疗、法律、投资或其他现实决策建议。

项目代码按 [MIT License](LICENSE) 开源；相关整理所涉第三方原著权利归原作者与出版方所有。
