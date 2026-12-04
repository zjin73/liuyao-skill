/* Online Library & Knowledge Base Reader (PDF + Markdown) */
(function () {
  const CATALOG = [
    {
      groupZh: '原书 PDF 在线阅读（4 册全开放）',
      groupEn: 'Open Source Books (4 PDFs)',
      items: [
        {
          type: 'pdf',
          path: 'book/上册=《古筮真诠》朱辰彬.pdf',
          titleZh: '《古筮真诠》上册 · 朱辰彬',
          titleEn: 'Gushi Zhenquan Vol.1 (Zhu Chenbin)',
          sub: '906p · 14.8 MB · 第1–40章核心理法'
        },
        {
          type: 'pdf',
          path: 'book/下册=朱辰彬中国摇钱古卜讲义进阶篇完整版-得来不易,谨慎分发.pdf',
          titleZh: '《古筮真诠》下册进阶篇 · 朱辰彬',
          titleEn: 'Gushi Zhenquan Vol.2 Advanced',
          sub: '165p · 2.1 MB · 第41–57章卦意进阶'
        },
        {
          type: 'pdf',
          path: 'book/增 删 卜 易（王虎应）.pdf',
          titleZh: '《增删卜易》（清·野鹤 / 王虎应评释）',
          titleEn: 'Zengshan Buyi (Yehe / Wang Huying)',
          sub: '232p · 1.4 MB · 古筮130章分门宝典'
        },
        {
          type: 'pdf',
          path: 'book/刘文元 外应预测学 外应讲课整理_72个案例ce.pdf',
          titleZh: '《外应预测学》（刘文元 · 72案例）',
          titleEn: 'Waiying Yucexue (Liu Wenyuan · 72 Cases)',
          sub: '229p · 2.1 MB · 现场外应协同与72例实占'
        }
      ]
    },
    {
      groupZh: '六爻知识库（蒸馏推演体系）',
      groupEn: 'Liuyao Distilled Knowledge Base',
      items: [
        {
          type: 'doc',
          path: '六爻知识库/00_总纲与古今体系对照.md',
          titleZh: '00 总纲与古今体系对照',
          titleEn: '00 Overview & Classical-Modern Alignment',
          sub: '3书对照 · 吉凶/细节两层分离'
        },
        {
          type: 'doc',
          path: '六爻知识库/01_公式化装卦与推演流水线.md',
          titleZh: '01 公式化装卦与推演流水线',
          titleEn: '01 Formulaic Charting & Inference Pipeline',
          sub: '排盘公式 · 7项对轨 · 用神真假'
        },
        {
          type: 'doc',
          path: '六爻知识库/02_变化规律与推理法则库（上：日月动变与冲合墓绝）.md',
          titleZh: '02 推理法则库（上）：日月动变与冲合墓绝',
          titleEn: '02 Inference Rules I: Month/Day/Move/Tomb',
          sub: 'IF-THEN · Rule 0–3 · 三合三绊'
        },
        {
          type: 'doc',
          path: '六爻知识库/03_变化规律与推理法则库（下：卦意、特殊卦型与进阶算法）.md',
          titleZh: '03 推理法则库（下）：卦意、特殊卦型与进阶',
          titleEn: '03 Inference Rules II: Hexagram Intent & Advanced',
          sub: '卦意12模式 · 24应期公式 · 灾卦'
        },
        {
          type: 'doc',
          path: '六爻知识库/04_古汉语核心术语与规则分类精解.md',
          titleZh: '04 古汉语核心术语与规则分类精解',
          titleEn: '04 Classical Terminology & Rule Translation',
          sub: '独发/静占/伏吟/反吟/游归魂'
        },
        {
          type: 'doc',
          path: '六爻知识库/05_《增删卜易》分门占断与古今转换全解.md',
          titleZh: '05《增删卜易》分门占断与古今转换',
          titleEn: '05 Zengshan Buyi 13 Domain Protocols',
          sub: '13门类实战转换表'
        }
      ]
    },
    {
      groupZh: '外应知识库（理论 + 72 案例）',
      groupEn: 'Waiying Knowledge Base & 72 Cases',
      items: [
        {
          type: 'doc',
          path: '知识库/00_总纲与全书导览.md',
          titleZh: '00 外应总纲与全书导览',
          titleEn: '00 Waiying Overview & Guide',
          sub: '体用逻辑 · 与六爻协同定位'
        },
        {
          type: 'doc',
          path: '知识库/01_核心理论与心法体系.md',
          titleZh: '01 核心理论与心法体系',
          titleEn: '01 Core Theory & Heuristics',
          sub: '理大于象 · 动静触发 · 年命方位'
        },
        {
          type: 'doc',
          path: '知识库/02_万物类象与规则辞典.md',
          titleZh: '02 万物类象与规则辞典',
          titleEn: '02 Imagery Lexicon & Rules',
          sub: '声音/动作/器物/天气/字画'
        },
        {
          type: 'doc',
          path: '知识库/03_72案例索引与主题分类.md',
          titleZh: '03 72 案例索引与主题分类',
          titleEn: '03 Index of 72 Real Cases',
          sub: '全书72例结构化索引'
        },
        {
          type: 'doc',
          path: '知识库/04_72案例详尽拆解_上(01-24).md',
          titleZh: '04 72 案例详尽拆解（上：01–24）',
          titleEn: '04 Cases 01–24 Breakdown',
          sub: 'Case 01–24'
        },
        {
          type: 'doc',
          path: '知识库/05_72案例详尽拆解_中(25-48).md',
          titleZh: '05 72 案例详尽拆解（中：25–48）',
          titleEn: '05 Cases 25–48 Breakdown',
          sub: 'Case 25–48'
        },
        {
          type: 'doc',
          path: '知识库/06_72案例详尽拆解_下(49-72).md',
          titleZh: '06 72 案例详尽拆解（下：49–72）',
          titleEn: '06 Cases 49–72 Breakdown',
          sub: 'Case 49–72'
        }
      ]
    },
    {
      groupZh: 'Agent Skill 规范与参考',
      groupEn: 'Agent Skill Specs & References',
      items: [
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/SKILL.md',
          titleZh: 'SKILL.md（统一入口规范）',
          titleEn: 'SKILL.md (Unified Entry Protocol)',
          sub: '三选一路由 · 0–5 步流水线'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/pipeline_rules.md',
          titleZh: 'pipeline_rules.md',
          titleEn: 'pipeline_rules.md',
          sub: '核心推演规则手册'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/classified_divination.md',
          titleZh: 'classified_divination.md',
          titleEn: 'classified_divination.md',
          sub: '13 门类占断规范'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/classical_glossary.md',
          titleZh: 'classical_glossary.md',
          titleEn: 'classical_glossary.md',
          sub: '古汉语术语对照'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/waiying_synergy.md',
          titleZh: 'waiying_synergy.md',
          titleEn: 'waiying_synergy.md',
          sub: '六爻 + 外应协同协议'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/waiying_lexicon.md',
          titleZh: 'waiying_lexicon.md',
          titleEn: 'waiying_lexicon.md',
          sub: '外应物象辞典'
        },
        {
          type: 'doc',
          path: '.agents/skills/liuyao-prediction/references/waiying_patterns.md',
          titleZh: 'waiying_patterns.md',
          titleEn: 'waiying_patterns.md',
          sub: '外应高阶断法与精选例'
        }
      ]
    }
  ];

  let currentLang = localStorage.getItem('liuyao_lang') || 'zh';
  let activeItem = null;
  let searchTerm = '';

  function findItemByPath(path, typeHint) {
    for (const grp of CATALOG) {
      for (const it of grp.items) {
        if (it.path === path && (!typeHint || it.type === typeHint)) return it;
      }
    }
    return null;
  }

  function renderSidebar() {
    const navEl = document.getElementById('readerCatalog');
    if (!navEl) return;
    const q = searchTerm.trim().toLowerCase();
    navEl.innerHTML = '';

    CATALOG.forEach((grp) => {
      const matched = grp.items.filter((it) => {
        if (!q) return true;
        return (
          it.titleZh.toLowerCase().includes(q) ||
          it.titleEn.toLowerCase().includes(q) ||
          it.path.toLowerCase().includes(q) ||
          it.sub.toLowerCase().includes(q)
        );
      });
      if (!matched.length) return;

      const wrap = document.createElement('div');
      wrap.className = 'reader-group';

      const head = document.createElement('div');
      head.className = 'reader-group-title';
      head.textContent = currentLang === 'en' ? grp.groupEn : grp.groupZh;
      wrap.appendChild(head);

      matched.forEach((it) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'reader-nav-item' + (activeItem && activeItem.path === it.path ? ' active' : '');
        btn.innerHTML = `
          <span class="reader-nav-title">${currentLang === 'en' ? it.titleEn : it.titleZh}</span>
          <span class="reader-nav-sub">${it.type === 'pdf' ? 'PDF · ' : 'MD · '}${it.sub}</span>
        `;
        btn.addEventListener('click', () => openItem(it, true));
        wrap.appendChild(btn);
      });

      navEl.appendChild(wrap);
    });
  }

  async function openItem(item, pushUrl) {
    activeItem = item;
    renderSidebar();

    const crumbEl = document.getElementById('readerCrumb');
    const titleEl = document.getElementById('readerDocTitle');
    const rawLink = document.getElementById('readerRawLink');
    const contentEl = document.getElementById('readerContent');

    const encodedUrl = window.LiuyaoMarkdown.encodeRepoPath(item.path);
    if (crumbEl) crumbEl.textContent = item.path;
    if (titleEl) titleEl.textContent = currentLang === 'en' ? item.titleEn : item.titleZh;
    if (rawLink) {
      rawLink.href = encodedUrl;
      rawLink.textContent =
        item.type === 'pdf'
          ? currentLang === 'en'
            ? 'Open / Download PDF ↗'
            : '新标签页打开 / 下载 PDF ↗'
          : currentLang === 'en'
          ? 'Raw Markdown ↗'
          : '查看原始 Markdown ↗';
    }

    if (pushUrl && window.history && window.history.replaceState) {
      const paramKey = item.type === 'pdf' ? 'pdf' : 'doc';
      const url = new URL(window.location.href);
      url.searchParams.delete('pdf');
      url.searchParams.delete('doc');
      url.searchParams.set(paramKey, item.path);
      window.history.replaceState(null, '', url.toString());
    }

    if (!contentEl) return;

    if (item.type === 'pdf') {
      const tipText =
        currentLang === 'en'
          ? 'Rendered inline via native browser PDF engine. If mobile Safari clips pages, tap "Open / Download PDF" above to view full-screen.'
          : '已通过浏览器原生 PDF 阅读引擎内嵌打开。如在部分移动端浏览器仅显示首页，请点击右上角「新标签页打开 / 下载 PDF」获得完整翻页体验。';
      contentEl.innerHTML = `
        <div class="pdf-viewer-wrap">
          <iframe class="pdf-frame" src="${encodedUrl}#view=FitH" title="${item.titleZh}"></iframe>
        </div>
        <div class="reader-notice">${tipText}</div>
      `;
      return;
    }

    contentEl.innerHTML = `<div class="md-prose"><p>${currentLang === 'en' ? 'Loading chapter...' : '正在加载文档内容...'}</p></div>`;
    try {
      const md = await window.LiuyaoMarkdown.loadDocText(item.path);
      const rendered = window.LiuyaoMarkdown.renderMarkdown(md, item.path);
      contentEl.innerHTML = `<article class="md-prose">${rendered}</article>`;
      contentEl.querySelectorAll('a[data-reader-doc]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const targetPath = a.getAttribute('data-reader-doc');
          const found = findItemByPath(targetPath, 'doc');
          if (found) {
            e.preventDefault();
            openItem(found, true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });
    } catch (err) {
      contentEl.innerHTML = `<div class="md-prose"><p>Failed to load <code>${item.path}</code>: ${err.message}</p></div>`;
    }
  }

  function applyReaderLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem('liuyao_lang', currentLang);
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    const backBtn = document.getElementById('readerBackHome');
    if (backBtn) backBtn.textContent = currentLang === 'en' ? '← Showcase Home' : '← 返回项目主页';
    const searchEl = document.getElementById('readerSearch');
    if (searchEl) searchEl.placeholder = currentLang === 'en' ? 'Filter books or chapters...' : '筛选原书 PDF 或知识库章节...';
    renderSidebar();
    if (activeItem) openItem(activeItem, false);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const searchEl = document.getElementById('readerSearch');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        searchTerm = e.target.value || '';
        renderSidebar();
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyReaderLang(btn.dataset.lang));
    });

    const params = new URLSearchParams(window.location.search);
    const pdfParam = params.get('pdf');
    const docParam = params.get('doc');
    const initial =
      (pdfParam && findItemByPath(pdfParam, 'pdf')) ||
      (docParam && findItemByPath(docParam, 'doc')) ||
      CATALOG[1].items[0];

    activeItem = initial;
    applyReaderLang(currentLang);
  });
})();
