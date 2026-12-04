<div align="center">

# LIUYAO · 六爻知识工程

### 让古籍中的经验，成为可追溯的推理。

**六十四卦动态演绎 · 纯阅读电子书 · 可解释 Agent Skill**

[![动态演示](https://img.shields.io/badge/Live_Demo-007AFF?style=for-the-badge&logo=safari&logoColor=white)](https://zjin73.github.io/liuyao-skill/)
[![在线阅读](https://img.shields.io/badge/Read_Online-8B5CF6?style=for-the-badge&logo=bookstack&logoColor=white)](https://zjin73.github.io/liuyao-skill/reader.html)
[![源码](https://img.shields.io/badge/Source_GitHub-24292F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/zjin73/liuyao-skill)

**简体中文** · [English / Bilingual](README.md)

</div>

---

将六爻与外应文献整理为可阅读、可检索、可解释、可复用的知识与推理系统。

<div align="center">
  <img src="assets/figures/theory-pipeline.svg" width="900" alt="文献、知识、推理与解释的四层流程图">
</div>

<p align="center"><i>文献 → 知识 → 推理 → 解释，每一步都可以回溯。</i></p>

## 这项工作是什么

LIUYAO 不是把原书逐页搬到网页上的资料站。它更关注文献中真正可复用的部分：理论、术语、判断规则、适用条件与推理顺序，并将这些内容重新组织为：

- 一套接近原生电子书体验的在线阅读器；
- 一套六爻理论知识库；
- 一套外应理论知识库；
- 一个具备明确路由、计算与解释流程的 Agent Skill。

案例只在帮助理解理论时节选出现，不再完整铺陈大量卦例。站点也不嵌入或提供原书 PDF 下载入口。

## 核心特色

| 特色 | 实现 | 带来的体验 |
|:--|:--|:--|
| 六十四卦动态演绎 | 六十四种爻组合环绕六爻核心，风雨雷电、火土水随卦象变化 | 在首页直接感受“变化”的主题 |
| 理论优先 | 六爻与外应分别整理总纲、术语、规则和推演流程 | 从方法入手，不迷失在案例列表里 |
| 纯阅读模式 | 苹方排版 HTML 章节、日白/暖纸/夜间三色主题、高清矢量图解与阅读进度 | 贴近 Apple Books 的专注阅读节奏 |
| 可追溯 Agent | 脚本排盘、规则对轨、结论与依据分层 | 便于复查判断过程和适用边界 |

## 四层知识链

1. **文献**：保留来源、人物与古典语境。
2. **知识**：提取术语、公式与规则，标注不同理论的分歧。
3. **推理**：按输入、排盘、条件判断和规则过滤执行。
4. **解释**：交代结论、依据和不确定的边界。

[**体验动态主页 ↗**](https://zjin73.github.io/liuyao-skill/) · [**进入理论电子书 ↗**](https://zjin73.github.io/liuyao-skill/reader.html) · [**阅读 Skill 协议 ↗**](.agents/skills/liuyao-prediction/SKILL.md)

## 仓库结构

```text
.agents/skills/liuyao-prediction/   Agent Skill、参考规则与排盘脚本
六爻知识库/                          六爻理论章节
知识库/                              外应理论章节
assets/                             展示页与阅读器资源
index.html                          工作展示页
reader.html                         理论电子书阅读器
```

## 阅读设计

在线内容以 HTML 文本呈现，并针对长文阅读设置合适的行宽、字号、留白与章节导航。阅读器支持明暗主题、字号调节、阅读进度和移动端目录。

## 说明

本仓库用于传统文化研究、知识整理与 Agent 推理流程实验，不构成医疗、法律、投资或其他现实决策建议。

代码按仓库许可证发布；由第三方著作整理而来的文字，其相关权利仍归原作者与出版方所有。
