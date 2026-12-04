# Design System & Webpage Generation Guide (`design.md`)

> 提炼自 `henauto.github.io` 的 **Daylight Engineering Editorial（纯白工程刊物风）+ Obsidian Interactive Stage（黑曜石交互演示台）** 零构建静态网页规范。
> 本文件用于指导人工或 AI Agent 在 `liuyao` 根目录下快速填充内容并生成视觉一致的静态网页。

---

## 1. 核心文件清单

| 文件路径 | 职责 | 说明 |
| --- | --- | --- |
| `design.md` | 设计规范与填充手册 | 本文档：定义色彩、排版、模块结构、交互机制与内容替换规范 |
| `index.html` | 单页骨架模板 | 预置 10 类核心页面区块、弹窗与灯箱结构，可直接按注释槽位填充内容 |
| `assets/css/tokens.css` | 设计令牌（Design Tokens） | 所有颜色、字体、圆角、容器宽度与导航高度变量 |
| `assets/css/style.css` | 样式表核心 | 完整包含基础排版、玻璃态顶栏、Hero、Obsidian 舞台、粘性分栏、Tab 舞台、表格、FAQ、弹窗与巨型页脚 |
| `assets/js/core.js` | 核心交互脚本（零依赖） | 顶部进度条、Scroll-Spy、粒子矢量场、分段滚动点亮、Obsidian 切换/演示、Tab 切换、Scrolly 联动、双语切换 hooks、Modal/Lightbox、Toast |

> **零构建原则**：纯原生 HTML5 + CSS3 + Vanilla JS（非 ES Module 强依赖，既支持 `python3 -m http.server 8000`，也兼容本地直接打开 `index.html`）。

---

## 2. 视觉哲学（Design Philosophy）

1. **高对比纯白工程底色（Daylight Canvas）**
   - 主背景为纯白 `#ffffff`，辅以极浅冷灰 `#f6f7f9` 做交替区块，通过 `1px solid #eaecf0` 细线建立精密的工程秩序感，不使用厚重阴影堆砌卡片。
2. **克制的单主色 + 状态语义色**
   - 仅使用 Google 工程蓝 `#1a73e8` 作为强调与焦点引导色；深碳黑 `#0f1218` 承担主标题与高对比主按钮；Obsidian 深色舞台 `#0d1016` 用于承载核心交互区（模拟器、工作台、排盘器、可视化画布等），形成强烈的「白纸黑墨 + 深空仪器台」视觉锚点。
3. **无衬线与等宽字体的节奏分工**
   - 正文/标题使用 `Inter / PingFang SC / Noto Sans SC`，追求 `letter-spacing: -0.02em ~ -0.06em` 的紧凑现代感；
   - 编号、Kicker 标签、指标参数、状态徽章、按钮开关统一使用等宽字体（`JetBrains Mono / SFMono-Regular`），强化精密仪器与知识库索引感。
4. **胶囊（Pill）与大圆角容器的层级对比**
   - 按钮、导航激活态、筛选器、徽章统一使用全圆角胶囊 `999px`；
   - 大型展示舞台与双轨卡片使用 `24px ~ 32px` 大圆角，小面板与内嵌框使用 `16px`。

---

## 3. Design Tokens（`assets/css/tokens.css`）

```css
:root {
  /* Surfaces */
  --bg: #ffffff;            /* 主画布纯白 */
  --bg-soft: #f6f7f9;       /* 交替区块/卡片底色 */
  --bg-obsidian: #0d1016;   /* 深色交互舞台背景 */
  --bg-obsidian-2: #151a23; /* 深色舞台顶栏/底栏 */

  /* Borders */
  --line: #eaecf0;          /* 默认 1px 细分割线 */
  --line-strong: #d0d5dd;   /* 按钮/输入框强化边框 */

  /* Typography Ink */
  --ink: #0f1218;           /* 主文字与主标题 */
  --ink-2: #475467;         /* 次级正文与说明 */
  --ink-3: #8c95a6;         /* 弱提示、Label、页脚元信息 */
  --ink-dim: #d0d5dd;       /* Scroll-Lit 未点亮文字色 */

  /* Accents */
  --blue: #1a73e8;          /* 核心强调色 */
  --blue-2: #1557b0;        /* Hover 深蓝 */
  --blue-soft: #eef4ff;     /* 浅蓝底（徽章、引用块） */
  --green: #12b76a;         /* 运行中 / Active */
  --amber: #f79009;         /* 警示 / 待定 / 次级高亮 */
  --cyan: #06aed4;          /* 辅助数据色 */

  /* Fonts */
  --sans: "Inter", "Google Sans", -apple-system, BlinkMacSystemFont, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
  --mono: "JetBrains Mono", "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* Geometry */
  --pill: 999px;
  --r-md: 16px;
  --r-lg: 24px;
  --r-xl: 32px;
  --max: 1200px;
  --nav-h: 64px;
}
```

---

## 4. 排版层级（Typography Scale）

| 元素 | 类名 | 字号与字重 | 行高 / 字距 |
| --- | --- | --- | --- |
| Hero 主标题 | `.hero-title` | `clamp(2rem, 4.3vw, 3.65rem)`, `700` | `1.18` / `-0.03em` |
| 区块主标题 | `.sec-title` | `clamp(1.65rem, 2.9vw, 2.45rem)`, `700` | `1.20` / `-0.03em` |
| 滚动点亮宣言 | `.scroll-lit-text` | `clamp(1.4rem, 2.4vw, 2.2rem)`, `600` | `1.52` / `-0.02em` |
| 区块导语 | `.sec-lead` | `1rem`, `400`, `--ink-2` | `1.68` / `normal` |
| 等宽 Kicker | `.kicker` | `0.74rem`, `700`, `--mono`, 全大写 | `letter-spacing: 0.08em`, `--blue` |
| 巨型页脚标志 | `.monumental-mark` | `clamp(3.2rem, 11vw, 9.2rem)`, `800` | `0.88` / `-0.06em` |

---

## 5. 标准页面区块架构（Section Blueprint）

`index.html` 按自上而下的叙事节奏组织，可根据具体页面需要删减或复制区块：

1. **顶部进度条 + 玻璃态导航（`.scroll-progress` + `.site-header`）**
   - 高度 `64px`，`rgba(255,255,255,0.84)` + `backdrop-filter: blur(20px)`。
   - 左侧 Brand Logo + 名称；中间锚点导航（自动 Scroll-Spy 高亮）；右侧语言/模式胶囊切换 + 主 CTA 按钮。
2. **Daylight Hero + 粒子场 + Obsidian 交互舞台（`.hero-section`）**
   - 背景 `<canvas id="heroFieldCanvas">` 渲染轻量化弹簧点阵粒子，鼠标靠近时产生蓝色微弱排斥偏移。
   - 顶部公告胶囊 `.announce-pill` -> 双行主标题（第二行 `.hero-line-accent` 用 `--blue`）-> 副标题 -> 3 个胶囊 CTA（黑底/白底描边/幽灵按钮）。
   - 核心视觉焦点 `.obsidian-stage`：深色窗口顶栏（红黄绿三点 + 模式切换 Tabs + 操作按钮）+ 中央交互画布/工作区 `.stage-canvas-wrap` + 底部四格等宽遥测读数栏 `.obs-telemetry`。
3. **滚动分段点亮宣言区（`.manifesto-section`）**
   - 一段由多个 `<span class="lit-seg">` 组成的长句，随页面滚动从 `--ink-dim` 逐句点亮为 `--ink`。
4. **粘性双栏渐进展示区（`.scrolly-section`）**
   - 顶部带分类过滤胶囊 `.filter-pills` 与圆角搜索框 `.search-pill`。
   - 左侧 `.scrolly-steps` 放置章节卡片（`01`、`02`...），包含代码徽章、标题、描述、双栏参数行 `.step-specs` 与操作按钮；
   - 右侧 `.scrolly-stage-col` 使用 `position: sticky` 固定展示当前激活章节的图表、预览或结构图，支持点击打开灯箱或详情弹窗。
5. **架构/流程阶段区（`.section.section-soft` + `.arch-stage`）**
   - 上半部放全宽 SVG 拓扑图/流程图（`.arch-svg-wrap`）；
   - 下半部用 `.comm-grid`（3 列）展示三阶段演进/使用步骤。
6. **交互式多领域切换舞台（`.industry-tabs` + `.industry-stage`）**
   - 顶部分段胶囊 Tab 切换；下方左栏为论点与要点列表（蓝色圆点 `.ind-points`），右栏为 `.ind-spec-card` 参数规格卡。
7. **极简细线对比表（`.cmp-wrap` + `.cmp-table`）**
   - 仅保留水平 `1px` 分割线，突出最后一列 `.ha-col`（本方案/核心引擎列）。
8. **双轨行动卡片 + 折叠 FAQ + 联系方式（`.dual-grid` + `.faq-list` + `.contact-row`）**
   - `.dual-grid` 采用一浅（`--bg-soft`）一深（`.dual-card.dark`）强对比；
   - `.faq-list` 使用原生 `<details class="faq-item"><summary>...</summary></details>`，右侧自动渲染 `+` / `−`。
9. **巨型 Wordmark 页脚（`.site-footer` + `.monumental-mark`）**
   - 3 列链接区 + 居中超大字号品牌词（`clamp(3.2rem, 11vw, 9.2rem)`）+ 底部版权与等宽标语。
10. **全局弹窗、图表灯箱与 Toast（`#detailModal`、`#chartLightbox`、`#toast`）**
    - 统一复用白底细线弹窗、Tab 切换内容区与底部胶囊 Toast 提示。

---

## 6. 在 `liuyao` 中直接调用与填充内容的方法

### 方式 A：直接编辑 `index.html`
1. 搜索文档中的 `<!-- [SLOT: ...] -->` 注释定位各区块。
2. 替换品牌名（顶栏 `.brand-name`、页脚 `.monumental-mark`）、Hero 文案、Obsidian 演示台内部内容（`.stage-canvas-wrap` 可替换为六爻排盘结果区、SVG 卦象图或交互面板）以及各 Section 数据。
3. 如不需要双语切换或某个区块，直接删除对应 DOM 节点即可，样式与脚本会自动降级兼容（无报错）。

### 方式 B：配合 AI Agent 生成具体页面
向 AI 发送如下指令即可基于本模板生成页面：
> 「请严格遵循根目录下的 `design.md` 设计规范与 `assets/css/tokens.css`、`assets/css/style.css`、`assets/js/core.js`，以 `index.html` 为骨架，将【你的内容/数据/知识库目录】填充进去，生成最终页面。」

### 本地预览命令
在 `/Users/zjin73/Documents/antigravity/liuyao` 目录下运行：
```bash
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```
