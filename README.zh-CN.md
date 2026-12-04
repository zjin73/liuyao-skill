<div align="center">

# `LIUYAO-SKILL` · 古筮六爻与外应协同公式化开源技能

**整合《增删卜易》《古筮真诠》《外应预测学》构建的零误差 Python 排盘引擎、两层隔离规则状态机与开源原书在线阅读库。**

<p>
  <a href="https://zjin73.github.io/liuyao-skill/"><img src="https://img.shields.io/badge/项目展示页-论文风格网页-1a73e8?style=for-the-badge" alt="Project Showcase" /></a>
  <a href="https://zjin73.github.io/liuyao-skill/reader.html"><img src="https://img.shields.io/badge/在线图书馆-4本PDF%20%2B%2013篇知识库-12b76a?style=for-the-badge" alt="Online Reader" /></a>
  <a href=".agents/skills/liuyao-prediction/SKILL.md"><img src="https://img.shields.io/badge/Agent%20Skill-完全离线可用-0d1016?style=for-the-badge" alt="Agent Skill" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/开源协议-MIT-475467?style=for-the-badge" alt="MIT License" /></a>
</p>

**[English](README.md)** · **[简体中文](README.zh-CN.md)** · **[论文展示主页 ↗](https://zjin73.github.io/liuyao-skill/)** · **[在线阅读原书与知识库 ↗](https://zjin73.github.io/liuyao-skill/reader.html)**

</div>

---

## 核心工程思想与去幻觉设计

无论普通用户手工推演，还是直接让大语言模型“徒手算卦”，长期存在两大结构性瓶颈：
1. **排盘心算幻觉**：徒手推演八宫归属、世应定位、浑天甲子纳支、飞伏神与旬空极易错行，导致后续推演全盘失准。
2. **理论层面串层**：把“仅用于细节象意的要素”（如六神、神煞、十二长生细节、变卦静爻、月墓）直接混入“吉凶定性层”，违背现代古筮体系公理。

**`liuyao-skill`** 通过**“脚本确定性计算 + 严格两层隔离 + 古今语境映射 + 外应协同路由”**解决以上问题，并将四部经典原著完整蒸馏为结构化知识库与可在线精读的开源图书馆。

---

## 四层推演架构

```mermaid
flowchart LR
  Input["摇卦输入 / 时空干支<br/>(可选现场外应)"] --> Step0{"第 0 步：运行模式路由<br/>纯六爻 / 六爻+外应 / 纯外应"}
  Step0 -->|"模式 A / B"| Step1["第 1 步：paipan.py<br/>零误差八宫纳甲与边界计算"]
  Step1 --> Step2["第 2 步：7 项现状对轨<br/>真假用神与心念爻定位"]
  Step2 --> Step3["第 3–4 步：两层严格隔离<br/>Rule 0–3 动变过滤与定性"]
  Step0 -->|"模式 C / 摇卦打断"| WY["外应 6 步速断协议<br/>(waiying_synergy.md)"]
  Step3 --> Step5["第 5 步：结构化断语<br/>吉凶定性 + 应期时段面 + 象意化解"]
  WY --> Step5
```

---

## 仓库目录与蒸馏语料清单

### 1. 统一可执行 Agent Skill (`.agents/skills/liuyao-prediction/`)
- [`SKILL.md`](.agents/skills/liuyao-prediction/SKILL.md) — 统一入口协议：默认执行 **模式 A（纯六爻）**；遇现场外应自动切换 **模式 B（六爻 + 外应双轨互证）**；遇强外应打断摇卦或无卦问测切入 **模式 C（纯外应速断）**。
- [`scripts/paipan.py`](.agents/skills/liuyao-prediction/scripts/paipan.py) — 仅依赖 Python 3 标准库的排盘与边界预警脚本，自动输出本变卦、世应、六亲、伏神、六神、旬空、月破、日冲（暗动/日破）、吉凶进退神、卦反吟、三合局缺一与灾卦信号。
- `references/` — 按需加载的 6 份精简推理手册（流水线法则、13门类占断、古汉语对照、外应协同协议、外应物象辞典、高阶案例断法）。

### 2. 蒸馏知识库
- **`六爻知识库/`（6 篇系统核心）**：总纲与古今体系对照（`00`）、公式化装卦与 7 项对轨流水线（`01`）、日月动变与冲合墓绝 Rule 0–3（`02`）、卦意 12 模式与 24 条应期公式（`03`）、古汉语核心术语分类精解（`04`）、《增删卜易》13 门类现代转换全解（`05`）。
- **`知识库/`（7 篇外应全集）**：总纲导览（`00`）、核心心法（`01`）、万物类象辞典（`02`）、72 个实占案例索引及上/中/下完整拆解（`03`–`06`）。

### 3. 四部原书 PDF 全本开放与在线阅读 (`book/`)
支持在网站 **[在线阅读器 (`reader.html`)](https://zjin73.github.io/liuyao-skill/reader.html)** 中直接内嵌精读以下原书与全部 Markdown 蒸馏章节：

| 开放书目 | 作者 / 评注 | 规模 | 在线阅读入口 |
| :--- | :--- | :---: | :--- |
| 《古筮真诠》上册 | 朱辰彬 | 906 页 | [在线阅读 PDF ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E4%B8%8A%E5%86%8C%3D%E3%80%8A%E5%8F%A4%E7%AD%AE%E7%9C%9F%E8%AF%A0%E3%80%8B%E6%9C%B1%E8%BE%B0%E5%BD%AC.pdf) |
| 《古筮真诠》下册进阶篇 | 朱辰彬 | 165 页 | [在线阅读 PDF ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E4%B8%8B%E5%86%8C%3D%E6%9C%B1%E8%BE%B0%E5%BD%AC%E4%B8%AD%E5%9B%BD%E6%91%87%E9%92%B1%E5%8F%A4%E5%8D%9C%E8%AE%B2%E4%B9%89%E8%BF%9B%E9%98%B6%E7%AF%87%E5%AE%8C%E6%95%B4%E7%89%88-%E5%BE%97%E6%9D%A5%E4%B8%8D%E6%98%93%2C%E8%B0%A8%E6%85%8E%E5%88%86%E5%8F%91.pdf) |
| 《增删卜易》（王虎应评释） | 清·野鹤 / 王虎应 | 232 页 | [在线阅读 PDF ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E5%A2%9E%20%E5%88%A0%20%E5%8D%9C%20%E6%98%93%EF%BC%88%E7%8E%8B%E8%99%8E%E5%BA%94%EF%BC%89.pdf) |
| 《外应预测学》（72案例） | 刘文元 | 229 页 | [在线阅读 PDF ↗](https://zjin73.github.io/liuyao-skill/reader.html?pdf=book%2F%E5%88%98%E6%96%87%E5%85%83%20%E5%A4%96%E5%BA%94%E9%A2%84%E6%B5%8B%E5%AD%A6%20%E5%A4%96%E5%BA%94%E8%AE%B2%E8%AF%BE%E6%95%B4%E7%90%86_72%E4%B8%AA%E6%A1%88%E4%BE%8Bce.pdf) |

---

## 快速使用（完全离线可执行）

### 方式一：挂载到 Antigravity / Claude Code / Codex / Cursor
克隆本仓库后，直接以本目录为工作区，或将 `.agents/skills/liuyao-prediction/` 复制到任意工作区的 `.agents/skills/` 中即可自动识别技能：

```bash
git clone https://github.com/zjin73/liuyao-skill.git
cd liuyao-skill
```

### 方式二：终端直接调用 `paipan.py` 脚本排盘

```bash
python3 .agents/skills/liuyao-prediction/scripts/paipan.py \
  --yaos 101O0X \
  --month 卯 \
  --day 甲子 \
  --yongshen 妻财
```

添加 `--json` 可直接输出结构化 JSON 供脚本或评估流程消费。

### 方式三：本地启动论文展示页与在线图书馆

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/index.html 或 http://localhost:8000/reader.html
```

---

## 部署说明（独立于 `zjin73.github.io`）

本仓库作为独立项目仓库 `zjin73/liuyao-skill` 开启 GitHub Pages，发布路径为 `https://zjin73.github.io/liuyao-skill/`，全站采用纯相对路径与 `.nojekyll` 静态托管，**不会对已有个人主页仓库 `zjin73.github.io` 产生任何影响**。
