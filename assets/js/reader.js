(function () {
  const CHAPTERS = [
    {
      group: '六爻理论',
      items: [
        { path: '六爻知识库/00_总纲与古今体系对照.md', title: '总纲与古今体系对照', sub: '阅读坐标与体系边界', summary: '从古典术语到现代规则结构，建立全书的阅读坐标。' },
        { path: '六爻知识库/01_公式化装卦与推演流水线.md', title: '公式化装卦与推演流水线', sub: '输入、排盘与七项对轨', summary: '把装卦和推演拆成可以逐项核验的工作流程。' },
        { path: '六爻知识库/02_变化规律与推理法则库（上：日月动变与冲合墓绝）.md', title: '变化规律与推理法则 · 上', sub: '日月动变、冲合墓绝', summary: '理解月日、动爻与变爻如何共同形成判断条件。' },
        { path: '六爻知识库/03_变化规律与推理法则库（下：卦意、特殊卦型与进阶算法）.md', title: '变化规律与推理法则 · 下', sub: '卦意与特殊卦型', summary: '在基础规则之上处理卦意、特殊结构与进阶算法。' },
        { path: '六爻知识库/04_古汉语核心术语与规则分类精解.md', title: '古汉语核心术语精解', sub: '术语、语境与规则分类', summary: '减少古今表达差异造成的规则误读。' },
        { path: '六爻知识库/05_《增删卜易》分门占断与古今转换全解.md', title: '《增删卜易》分门占断', sub: '分类方法与现代转换', summary: '按问题类型整理古籍中的判断框架，而非罗列全部卦例。' }
      ]
    },
    {
      group: '外应理论',
      items: [
        { path: '知识库/00_总纲与全书导览.md', title: '外应总纲与全书导览', sub: '体用逻辑与阅读路径', summary: '建立外应体系的基本概念、适用范围与阅读顺序。' },
        { path: '知识库/01_核心理论与心法体系.md', title: '核心理论与心法体系', sub: '理、象、动静与年命', summary: '把零散经验收束为稳定的理论原则和观察方法。' },
        { path: '知识库/02_万物类象与规则辞典.md', title: '万物类象与规则辞典', sub: '类象关系与组合规则', summary: '以辞典方式查阅常见类象，并理解组合关系。' }
      ]
    }
  ];

  const allItems = CHAPTERS.flatMap((group) => group.items.map((item) => ({ ...item, group: group.group })));
  let activeIndex = 0;
  let searchTerm = '';

  const el = (id) => document.getElementById(id);

  function encodePath(path) {
    return path.split('/').map(encodeURIComponent).join('/');
  }

  function renderCatalog() {
    const catalog = el('readerCatalog');
    const q = searchTerm.trim().toLowerCase();
    catalog.innerHTML = '';

    CHAPTERS.forEach((section) => {
      const visible = section.items.filter((item) => `${item.title} ${item.sub}`.toLowerCase().includes(q));
      if (!visible.length) return;

      const group = document.createElement('section');
      group.className = 'reader-group';
      group.innerHTML = `<h2 class="reader-group-title">${section.group}</h2>`;
      visible.forEach((item) => {
        const index = allItems.findIndex((candidate) => candidate.path === item.path);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `reader-nav-item${index === activeIndex ? ' active' : ''}`;
        button.innerHTML = `<span class="reader-nav-title">${item.title}</span><span class="reader-nav-sub">${item.sub}</span>`;
        button.addEventListener('click', () => openChapter(index, true));
        group.appendChild(button);
      });
      catalog.appendChild(group);
    });
  }

  function stripCaseHeavySections(markdown, item) {
    if (!item.excerpt) return markdown;
    const lines = markdown.split('\n');
    const kept = [];
    let caseCount = 0;
    for (const line of lines) {
      const looksLikeCaseHeading = /^#{2,4}\s+.*(?:案例|第\s*\d+\s*[例集])/.test(line);
      if (looksLikeCaseHeading) caseCount += 1;
      if (caseCount > 6) break;
      kept.push(line);
    }
    kept.push('', '---', '', '> 本章仅展示用于理解理论分类的少量索引。完整案例不作为本电子书的主要内容。');
    return kept.join('\n');
  }

  function prepareReadingMarkdown(markdown, item) {
    let text = stripCaseHeavySections(markdown, item)
      .replace(/<!--([\s\S]*?)-->/g, '')
      .replace(/<a\s+[^>]*><\/a>/gi, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/`([^`]+)`/g, '$1');

    const lines = text.split('\n');
    const result = [];
    let skipTechnicalAppendix = false;
    for (const line of lines) {
      if (/^#{2,3}\s+.*(?:文件结构导航|仓库结构|脚本调用|代码示例|开发说明)/.test(line)) {
        skipTechnicalAppendix = true;
        continue;
      }
      if (skipTechnicalAppendix && /^#{1,2}\s+/.test(line)) skipTechnicalAppendix = false;
      if (!skipTechnicalAppendix) result.push(line);
    }
    return result.join('\n').replace(/\n{3,}/g, '\n\n');
  }

  async function openChapter(index, updateUrl) {
    if (index < 0 || index >= allItems.length) return;
    activeIndex = index;
    const item = allItems[index];
    renderCatalog();
    closeCatalog();

    el('readerDocTitle').textContent = item.title;
    const chapterMeta = el('readerChapterNum');
    if (chapterMeta) chapterMeta.textContent = `${item.group} · 第 ${index + 1} / ${allItems.length} 章`;
    el('readerSummary').textContent = item.summary;
    document.title = `${item.title} · LIUYAO`;

    const content = el('readerContent');
    content.innerHTML = '<p class="loading-copy">正在展开章节……</p>';
    try {
      const rawMarkdown = await window.LiuyaoMarkdown.loadDocText(item.path);
      const markdown = prepareReadingMarkdown(rawMarkdown, item);
      content.innerHTML = window.LiuyaoMarkdown.renderMarkdown(markdown, item.path);
      content.querySelectorAll('a[data-reader-doc]').forEach((link) => {
        const target = link.getAttribute('data-reader-doc');
        const targetIndex = allItems.findIndex((candidate) => candidate.path === target);
        if (targetIndex >= 0) link.addEventListener('click', (event) => { event.preventDefault(); openChapter(targetIndex, true); });
      });
    } catch (error) {
      content.innerHTML = '<p class="loading-copy">本章暂时无法载入，请稍后刷新页面。</p>';
      console.error(error);
    }

    updateChapterNav();
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.search = '';
      url.searchParams.set('doc', item.path);
      history.replaceState(null, '', url);
    }
    window.scrollTo({ top: 0, behavior: updateUrl ? 'smooth' : 'auto' });
  }

  function updateChapterNav() {
    const previous = el('prevChapter');
    const next = el('nextChapter');
    const previousItem = allItems[activeIndex - 1];
    const nextItem = allItems[activeIndex + 1];
    previous.disabled = !previousItem;
    next.disabled = !nextItem;
    previous.querySelector('strong').textContent = previousItem ? previousItem.title : '';
    next.querySelector('strong').textContent = nextItem ? nextItem.title : '';
  }

  function openCatalog() {
    el('readerSidebar').classList.add('open');
    el('sidebarBackdrop').classList.add('open');
    el('catalogToggle').setAttribute('aria-expanded', 'true');
  }

  function closeCatalog() {
    el('readerSidebar').classList.remove('open');
    el('sidebarBackdrop').classList.remove('open');
    el('catalogToggle').setAttribute('aria-expanded', 'false');
  }

  function applyFontSize(size) {
    const clamped = Math.min(23, Math.max(16, size));
    document.documentElement.style.setProperty('--reader-size', `${clamped}px`);
    localStorage.setItem('liuyao-reader-size', String(clamped));
  }

  const THEMES = ['light', 'sepia', 'dark'];
  const THEME_LABELS = { light: '☀', sepia: '◔', dark: '☾' };

  function applyTheme(theme) {
    const valid = THEMES.includes(theme) ? theme : 'light';
    document.body.dataset.theme = valid;
    const toggle = el('themeToggle');
    if (toggle) toggle.textContent = THEME_LABELS[valid] || '◐';
    localStorage.setItem('liuyao-reader-theme', valid);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const storedSize = Number(localStorage.getItem('liuyao-reader-size')) || 19;
    const storedTheme = localStorage.getItem('liuyao-reader-theme') || 'sepia';
    applyFontSize(storedSize);
    applyTheme(storedTheme);

    el('readerSearch').addEventListener('input', (event) => { searchTerm = event.target.value; renderCatalog(); });
    el('catalogToggle').addEventListener('click', openCatalog);
    el('catalogClose').addEventListener('click', closeCatalog);
    el('sidebarBackdrop').addEventListener('click', closeCatalog);
    el('fontDecrease').addEventListener('click', () => applyFontSize((Number(localStorage.getItem('liuyao-reader-size')) || 19) - 1));
    el('fontIncrease').addEventListener('click', () => applyFontSize((Number(localStorage.getItem('liuyao-reader-size')) || 19) + 1));
    el('themeToggle').addEventListener('click', () => {
      const idx = THEMES.indexOf(document.body.dataset.theme);
      applyTheme(THEMES[(idx + 1) % THEMES.length]);
    });
    el('prevChapter').addEventListener('click', () => openChapter(activeIndex - 1, true));
    el('nextChapter').addEventListener('click', () => openChapter(activeIndex + 1, true));
    window.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeCatalog(); });
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el('readingProgress').style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    }, { passive: true });

    const path = new URLSearchParams(window.location.search).get('doc');
    const requestedIndex = allItems.findIndex((item) => item.path === path);
    openChapter(requestedIndex >= 0 ? requestedIndex : 0, false);
  });
})();
