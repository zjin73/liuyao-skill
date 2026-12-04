/* Core Interactive Behaviors — LIUYAO-SKILL Paper Showcase & Obsidian Najia Engine */
(function () {
  /* =========================================================
   * 1. Deterministic Bagong + Najia Engine (mirrors paipan.py)
   * ========================================================= */
  const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const ZHI_WX = {
    子: '水', 亥: '水', 寅: '木', 卯: '木', 巳: '火', 午: '火',
    申: '金', 酉: '金', 丑: '土', 辰: '土', 未: '土', 戌: '土'
  };
  const WX_SHENG = { 金: '水', 水: '木', 木: '火', 火: '土', 土: '金' };
  const WX_KE = { 金: '木', 木: '土', 土: '水', 水: '火', 火: '金' };
  const CHONG = { 子: '午', 午: '子', 丑: '未', 未: '丑', 寅: '申', 申: '寅', 卯: '酉', 酉: '卯', 辰: '戌', 戌: '辰', 巳: '亥', 亥: '巳' };
  const HE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const TRIGRAMS = {
    '111': ['乾', '金'], '000': ['坤', '土'], '010': ['坎', '水'], '101': ['离', '火'],
    '011': ['巽', '木'], '100': ['震', '木'], '001': ['艮', '土'], '110': ['兑', '金']
  };
  const NAJIA = {
    乾: [['子', '寅', '辰'], ['午', '申', '戌']],
    坤: [['未', '巳', '卯'], ['丑', '亥', '酉']],
    震: [['子', '寅', '辰'], ['午', '申', '戌']],
    巽: [['丑', '亥', '酉'], ['未', '巳', '卯']],
    坎: [['寅', '辰', '午'], ['申', '戌', '子']],
    离: [['卯', '丑', '亥'], ['酉', '未', '巳']],
    艮: [['辰', '午', '申'], ['戌', '子', '寅']],
    兑: [['巳', '卯', '丑'], ['亥', '酉', '未']]
  };
  const BAGONG = {
    乾: ['金', [['乾为天', '乾', '乾', 6], ['天风姤', '乾', '巽', 1], ['天山遁', '乾', '艮', 2], ['天地否', '乾', '坤', 3], ['风地观', '巽', '坤', 4], ['山地剥', '艮', '坤', 5], ['火地晋', '离', '坤', 4], ['火天大有', '离', '乾', 3]]],
    坤: ['土', [['坤为地', '坤', '坤', 6], ['地雷复', '坤', '震', 1], ['地泽临', '坤', '兑', 2], ['地天泰', '坤', '乾', 3], ['雷天大壮', '震', '乾', 4], ['泽天夬', '兑', '乾', 5], ['水天需', '坎', '乾', 4], ['水地比', '坎', '坤', 3]]],
    震: ['木', [['震为雷', '震', '震', 6], ['雷地豫', '震', '坤', 1], ['雷水解', '震', '坎', 2], ['雷风恒', '震', '巽', 3], ['地风升', '坤', '巽', 4], ['水风井', '坎', '巽', 5], ['泽风大过', '兑', '巽', 4], ['泽雷随', '兑', '震', 3]]],
    巽: ['木', [['巽为风', '巽', '巽', 6], ['风天小畜', '巽', '乾', 1], ['风火家人', '巽', '离', 2], ['风雷益', '巽', '震', 3], ['天雷无妄', '乾', '震', 4], ['火雷噬嗑', '离', '震', 5], ['山雷颐', '艮', '震', 4], ['山风蛊', '艮', '巽', 3]]],
    坎: ['水', [['坎为水', '坎', '坎', 6], ['水泽节', '坎', '兑', 1], ['水雷屯', '坎', '震', 2], ['水火既济', '坎', '离', 3], ['泽火革', '兑', '离', 4], ['雷火丰', '震', '离', 5], ['地火明夷', '坤', '离', 4], ['地水师', '坤', '坎', 3]]],
    离: ['火', [['离为火', '离', '离', 6], ['火山旅', '离', '艮', 1], ['火风鼎', '离', '巽', 2], ['火水未济', '离', '坎', 3], ['山水蒙', '艮', '坎', 4], ['风水涣', '巽', '坎', 5], ['天水讼', '乾', '坎', 4], ['天火同人', '乾', '离', 3]]],
    艮: ['土', [['艮为山', '艮', '艮', 6], ['山火贲', '艮', '离', 1], ['山天大畜', '艮', '乾', 2], ['山泽损', '艮', '兑', 3], ['火泽睽', '离', '兑', 4], ['天泽履', '乾', '兑', 5], ['风泽中孚', '巽', '兑', 4], ['风山渐', '巽', '艮', 3]]],
    兑: ['金', [['兑为泽', '兑', '兑', 6], ['泽水困', '兑', '坎', 1], ['泽地萃', '兑', '坤', 2], ['泽山咸', '兑', '艮', 3], ['水山蹇', '坎', '艮', 4], ['地山谦', '坤', '艮', 5], ['雷山小过', '震', '艮', 4], ['雷泽归妹', '震', '兑', 3]]]
  };
  const GUA_LOOKUP = {};
  Object.keys(BAGONG).forEach((gong) => {
    const [wx, arr] = BAGONG[gong];
    arr.forEach(([name, up, down, shi], idx) => {
      const ying = ((shi + 2) % 6) + 1;
      const tag = idx === 0 ? '六冲' : idx === 6 ? '游魂' : idx === 7 ? '归魂' : `${idx}世`;
      GUA_LOOKUP[`${up}|${down}`] = { name, gong, gongWx: wx, up, down, shi, ying, tag };
    });
  });

  const LIUSHEN = ['青龙', '朱雀', '勾陈', '螣蛇', '白虎', '玄武'];
  const LIUSHEN_START = { 甲: 0, 乙: 0, 丙: 1, 丁: 1, 戊: 2, 己: 3, 庚: 4, 辛: 4, 壬: 5, 癸: 5 };

  function getLiuqin(gongWx, yaoWx) {
    if (gongWx === yaoWx) return '兄弟';
    if (WX_SHENG[yaoWx] === gongWx) return '父母';
    if (WX_SHENG[gongWx] === yaoWx) return '子孙';
    if (WX_KE[yaoWx] === gongWx) return '官鬼';
    return '妻财';
  }

  function getXunkong(dayGz) {
    const gi = TIANGAN.indexOf(dayGz[0]);
    const zi = DIZHI.indexOf(dayGz[1]);
    const head = (zi - gi + 12) % 12;
    return [DIZHI[(head + 10) % 12], DIZHI[(head + 11) % 12]];
  }

  function computeChart(yaosSpec, monthZhi, dayGz) {
    const chars = yaosSpec.split('');
    const benBits = chars.map((c) => (c === '1' || c === 'O' ? 1 : 0));
    const moves = chars.map((c) => c === 'O' || c === 'X');
    const bianBits = chars.map((c, idx) => (moves[idx] ? 1 - benBits[idx] : benBits[idx]));

    const [benDown] = TRIGRAMS[benBits.slice(0, 3).join('')];
    const [benUp] = TRIGRAMS[benBits.slice(3, 6).join('')];
    const benInfo = GUA_LOOKUP[`${benUp}|${benDown}`];

    const [bianDown] = TRIGRAMS[bianBits.slice(0, 3).join('')];
    const [bianUp] = TRIGRAMS[bianBits.slice(3, 6).join('')];
    const bianInfo = GUA_LOOKUP[`${bianUp}|${bianDown}`];

    const benZhi = [...NAJIA[benInfo.down][0], ...NAJIA[benInfo.up][1]];
    const bianZhi = [...NAJIA[bianInfo.down][0], ...NAJIA[bianInfo.up][1]];
    const xunkong = getXunkong(dayGz);
    const lsStart = LIUSHEN_START[dayGz[0]] || 0;
    const hasMove = moves.some(Boolean);

    const rows = [];
    for (let i = 0; i < 6; i++) {
      const bz = benZhi[i];
      const bwx = ZHI_WX[bz];
      const bLq = getLiuqin(benInfo.gongWx, bwx);
      const cz = bianZhi[i];
      const cwx = ZHI_WX[cz];
      const cLq = getLiuqin(benInfo.gongWx, cwx);
      const isMove = moves[i];
      const isMonthBroken = CHONG[monthZhi] === bz;
      const isDayChong = CHONG[dayGz[1]] === bz;
      const isKong = xunkong.includes(bz);

      let note = '';
      if (isMove) {
        if (WX_KE[cwx] === bwx) note = '回头克(无用)';
        else if (WX_SHENG[cwx] === bwx) note = '回头生(吉利)';
        else if ((bz === '寅' && cz === '卯') || (bz === '申' && cz === '酉') || (bz === '丑' && cz === '辰') || (bz === '未' && cz === '戌')) note = '化进神';
        else if ((bz === '卯' && cz === '寅') || (bz === '酉' && cz === '申') || (bz === '辰' && cz === '丑') || (bz === '戌' && cz === '未')) note = '化退神';
        else if (CHONG[bz] === cz) note = '化反吟';
        else if (HE[bz] === cz) note = '动化合';
      } else if (isDayChong) {
        note = isMonthBroken ? '月破日冲' : '日冲暗动';
      } else if (isMonthBroken) {
        note = '月破';
      } else if (isKong) {
        note = '旬空';
      }

      rows.push({
        idx: i + 1,
        benBit: benBits[i],
        bianBit: bianBits[i],
        isMove,
        mark: chars[i],
        liushen: LIUSHEN[(lsStart + i) % 6],
        benZhi: bz,
        benWx: bwx,
        benLq: bLq,
        bianZhi: cz,
        bianWx: cwx,
        bianLq: cLq,
        isShi: benInfo.shi === i + 1,
        isYing: benInfo.ying === i + 1,
        note
      });
    }

    return { yaosSpec, monthZhi, dayGz, xunkong, benInfo, bianInfo, hasMove, rows };
  }

  /* =========================================================
   * 2. Bilingual Dictionary (ZH / EN)
   * ========================================================= */
  const I18N = {
    zh: {
      'nav.stage': '交互排盘',
      'nav.manifesto': '核心思想',
      'nav.modules': '六爻与外应库',
      'nav.arch': '推演架构',
      'nav.books': '原书与在线阅读',
      'nav.faq': '常见问题',
      'nav.install': '安装与引用',
      'nav.reader': '在线阅读器 ↗',
      'hero.badge': 'OPEN-SOURCE PAPER & SKILL · AGENTIC DIVINATION',
      'hero.title1': '让传统六爻公式化、规则化：',
      'hero.title2': '从《增删卜易》《古筮真诠》到零误差 AI Skill',
      'hero.sub': '整合清·野鹤《增删卜易（王虎应评释）》、朱辰彬《古筮真诠》上下册 57 章与刘文元《外应预测学》72 案例，将摇钱古筮蒸馏为“脚本确定性排盘 + 两层理论隔离 + 外应协同校验”的开源知识库与离线可执行技能。',
      'hero.btn.repo': 'GitHub 开源仓库 ↗',
      'hero.btn.reader': '在线阅读全部原书与知识库',
      'hero.btn.stage': '体验实时排盘引擎 ↓',
      'stage.btn.cast': '随机起卦 Cast',
      'stage.btn.reset': '复位示例',
      'stage.mode.l1': '吉凶层 · 极简集合',
      'stage.mode.l2': '细节层 · 全量象意',
      'stage.leg.1': '月日 / 用神真脉',
      'stage.leg.2': '动变生旺 / 进神',
      'stage.leg.3': '克损 / 反吟 / 外应提示',
      'stage.tele.md': '月建 / 日辰',
      'stage.tele.ben': '本卦 (世/应)',
      'stage.tele.bian': '变卦 / 状态',
      'stage.tele.layer': '当前视图',
      'man.kicker': 'CORE FORMALIZATION THESIS',
      'man.seg1': '传统人工解卦与大语言模型直接算卦最大的盲区，在于既容易心算排错纳甲世应，又常把“吉凶定性规则”与“细节象意符号”混为一谈。',
      'man.seg2': '本仓库首次将《增删卜易》130 章、《古筮真诠》57 章与《外应预测学》72 个实占案例系统蒸馏为可计算的 IF-THEN 状态机：',
      'man.seg3': '由零依赖 Python 脚本负责零误差排盘与旺衰边界计算，由严格隔离的两层法则负责吉凶定性与应期面收敛，',
      'man.seg4': '并在必要时以现场外应进行双轨仲裁，既可单独运行纯六爻，也可一键完成古今结合的协同断卦。',
      'mod.kicker': 'DISTILLED KNOWLEDGE BASE · 六爻知识库 & 知识库',
      'mod.title': '逐章蒸馏的知识库与公式化法则',
      'mod.lead': '覆盖公式化装卦流水线、日月动变与冲合墓绝 Rule 0–3、卦意 12 模式与 24 条应期公式、古汉语术语对照、13 门类分门转换，以及外应 72 案例协同辞典。点击任意模块可直接弹出预览或在阅读器中打开全文。',
      'arch.kicker': 'ARCHITECTURE & CLASSIFICATION',
      'arch.title': '从摇卦输入到结构化断语的四层推演流水线',
      'arch.lead': '严格执行“第 0 步模式路由 → 第 1 步脚本排盘 → 第 2 步现实对轨 → 第 3–5 步两层隔离推演与应期面锁定”，杜绝直觉跳跃与用神混淆。',
      'books.kicker': 'OPEN BOOKS & ONLINE READING',
      'books.title': '四部核心原书全本开放与双重在线阅读',
      'books.lead': '本项目开放《古筮真诠》（上下册）、《增删卜易（王虎应）》与《外应预测学（72案例）》原书 PDF 及全部 Markdown 蒸馏章节。支持点击即开浏览器内嵌在线阅读，无需下载专用工具。',
      'faq.kicker': 'FREQUENTLY ASKED QUESTIONS',
      'faq.title': '关于规则形式化、外应协同与部署的常见疑问'
    },
    en: {
      'nav.stage': 'Live Engine',
      'nav.manifesto': 'Thesis',
      'nav.modules': 'Knowledge Base',
      'nav.arch': 'Architecture',
      'nav.books': 'Open Books',
      'nav.faq': 'FAQ',
      'nav.install': 'Install & Cite',
      'nav.reader': 'Online Reader ↗',
      'hero.badge': 'OPEN-SOURCE PAPER & SKILL · AGENTIC DIVINATION',
      'hero.title1': 'Formalizing Classical Six-Yao Divination:',
      'hero.title2': 'From Ming-Qing Treatises to a Deterministic Agent Skill',
      'hero.sub': 'Distilling Zengshan Buyi (130 ch.), Gushi Zhenquan (Vol. 1–2, 57 ch.), and Waiying Yucexue (72 empirical cases) into a zero-dependency Najia charting engine, strict two-layer IF-THEN reasoning pipeline, and interactive online library.',
      'hero.btn.repo': 'GitHub Repository ↗',
      'hero.btn.reader': 'Read Books & Knowledge Base Online',
      'hero.btn.stage': 'Interactive Paipan Stage ↓',
      'stage.btn.cast': 'Cast Random Coins',
      'stage.btn.reset': 'Reset Preset',
      'stage.mode.l1': 'L1 · Ji-Xiong Minimal',
      'stage.mode.l2': 'L2 · Full Imagery',
      'stage.leg.1': 'Month / Day / Useful Spirit',
      'stage.leg.2': 'Moving Support / Advancing',
      'stage.leg.3': 'Clash / Fanyin / Waiying',
      'stage.tele.md': 'Month / Day',
      'stage.tele.ben': 'Primary (Shi/Ying)',
      'stage.tele.bian': 'Transformed / State',
      'stage.tele.layer': 'Active Layer',
      'man.kicker': 'CORE FORMALIZATION THESIS',
      'man.seg1': 'LLMs fail at classical Chinese divination for two structural reasons: arithmetic errors in Najia earth-branch placement, and conflating qualitative outcome rules with symbolic detail imagery.',
      'man.seg2': 'liuyao-skill systematically distills 130 chapters of Zengshan Buyi, 57 chapters of Gushi Zhenquan, and 72 empirical Waiying cases into a deterministic state machine:',
      'man.seg3': 'A zero-dependency Python engine guarantees exact Bagong charting and boundary detection, while strict Layer-1 vs Layer-2 isolation drives IF-THEN inference and windowed Ying-Qi convergence,',
      'man.seg4': 'optionally fused with synchronous situational omens (Waiying) for physical-logic arbitration — usable standalone as Pure Liuyao or in dual-track synergy.',
      'mod.kicker': 'DISTILLED KNOWLEDGE BASE',
      'mod.title': 'Structured Formulaic Rules & Classical Lexicon',
      'mod.lead': 'Covers deterministic Najia charting, Rule 0–3 moving-line filtering, 12 hexagram-intent patterns, 24 Ying-Qi timing formulas, classical glossary translation, 13 divination domains, and 72 Waiying cases.',
      'arch.kicker': 'ARCHITECTURE & CLASSIFICATION',
      'arch.title': 'Four-Layer Inference Pipeline from Coin Toss to Structured Verdict',
      'arch.lead': 'Enforces strict Step 0 routing, Step 1 deterministic Python charting, Step 2 reality calibration, and Steps 3–5 two-layer isolated reasoning.',
      'books.kicker': 'OPEN BOOKS & ONLINE READING',
      'books.title': 'Open Source Classical PDFs & Inline Online Reader',
      'books.lead': 'All four foundational PDF books and every distilled Markdown document in 六爻知识库/ and 知识库/ are openly accessible for immediate online reading directly in your browser.',
      'faq.kicker': 'FREQUENTLY ASKED QUESTIONS',
      'faq.title': 'Frequently Asked Questions'
    }
  };

  let currentLang = localStorage.getItem('liuyao_lang') || 'zh';

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    localStorage.setItem('liuyao_lang', currentLang);
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link[href^="#"]'));
    const progressBar = document.getElementById('scrollProgress');
    if (!navLinks.length && !progressBar) return;

    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        return section ? { id, link, section } : null;
      })
      .filter(Boolean);

    const updateOnScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) + '%';
      }
      if (!sections.length) return;
      const anchorY = scrollTop + 150;
      let currentId = sections[0].id;
      for (const item of sections) {
        if (item.section.offsetTop <= anchorY) currentId = item.id;
      }
      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24) {
        currentId = sections[sections.length - 1].id;
      }
      sections.forEach(({ id, link }) => {
        const active = id === currentId;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    updateOnScroll();
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('siteNav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
  }

  function initHeroField() {
    const canvas = document.getElementById('heroFieldCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let h = 0;
    const mouse = { x: -9999, y: -9999 };
    const dots = [];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots.length = 0;
      const gap = 46;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    }

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    window.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });
    window.addEventListener('resize', resize);
    resize();

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const radius = 140;
        if (dist < radius && dist > 0.01) {
          const force = (1 - dist / radius) * 2.2;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }
        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
        const alpha = Math.min(0.42, 0.11 + disp * 0.018);
        ctx.fillStyle = disp > 2 ? `rgba(26, 115, 232, ${alpha})` : `rgba(118, 124, 135, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, disp > 2 ? 2.1 : 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initScrollLitManifesto() {
    const container = document.getElementById('scrollLitManifesto');
    if (!container) return;
    const segs = Array.from(container.querySelectorAll('.lit-seg'));
    if (!segs.length) return;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / (rect.height + vh * 0.35)));
      const activeCount = Math.max(1, Math.ceil(progress * segs.length));
      segs.forEach((seg, idx) => seg.classList.toggle('active', idx < activeCount));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initIndustryTabs() {
    const tabs = Array.from(document.querySelectorAll('.industry-tab'));
    const panels = Array.from(document.querySelectorAll('.industry-panel'));
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.industry;
        tabs.forEach((t) => t.classList.toggle('active', t === tab));
        panels.forEach((p) => p.classList.toggle('active', p.dataset.industry === target));
      });
    });
  }

  function initScrollytelling() {
    const steps = Array.from(document.querySelectorAll('.scrolly-step'));
    if (!steps.length) return;

    const stageTitle = document.getElementById('pinnedStageTitle');
    const stageLayer = document.getElementById('pinnedStageLayer');
    const stageVisual = document.getElementById('pinnedStageVisual');
    const stageReaderBtn = document.getElementById('pinnedReaderBtn');
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('moduleSearch');

    let currentCategory = 'all';
    let currentQuery = '';

    function activateStep(step) {
      if (!step || step.classList.contains('is-hidden')) return;
      steps.forEach((s) => s.classList.toggle('is-active', s === step));
      const title = step.dataset.stageTitle || '';
      const layer = step.dataset.stageLayer || '';
      const code = step.dataset.stageCode || 'MODULE';
      const desc = step.dataset.stageDesc || '';
      const docPath = step.dataset.docPath || '';
      const r1Label = step.dataset.r1Label || 'SOURCE';
      const r1Val = step.dataset.r1Val || 'Canonical Corpus';
      const r2Label = step.dataset.r2Label || 'OUTPUT';
      const r2Val = step.dataset.r2Val || 'Formulaic Rules';

      if (stageTitle) stageTitle.textContent = title;
      if (stageLayer) stageLayer.textContent = layer;
      if (stageReaderBtn && docPath) {
        stageReaderBtn.href = `reader.html?doc=${encodeURIComponent(docPath)}`;
      }
      if (stageVisual) {
        stageVisual.innerHTML = `
          <div class="pinned-visual-card">
            <div class="pinned-visual-top">
              <span class="pinned-visual-badge">${code}</span>
              <span class="pinned-visual-path">${docPath}</span>
            </div>
            <h4>${title}</h4>
            <p>${desc}</p>
            <div class="pinned-rule-grid">
              <div class="pinned-rule-cell">
                <span>${r1Label}</span>
                <strong>${r1Val}</strong>
              </div>
              <div class="pinned-rule-cell">
                <span>${r2Label}</span>
                <strong>${r2Val}</strong>
              </div>
            </div>
          </div>
        `;
      }
    }

    function applyFilter() {
      let firstVisible = null;
      steps.forEach((step) => {
        const catOk = currentCategory === 'all' || step.dataset.category === currentCategory;
        const text = (step.textContent || '').toLowerCase();
        const queryOk = !currentQuery || text.includes(currentQuery);
        const visible = catOk && queryOk;
        step.classList.toggle('is-hidden', !visible);
        if (visible && !firstVisible) firstVisible = step;
      });
      if (firstVisible) activateStep(firstVisible);
    }

    steps.forEach((step) => {
      step.addEventListener('click', () => activateStep(step));
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.dataset.category || 'all';
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentQuery = (e.target.value || '').trim().toLowerCase();
        applyFilter();
      });
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.classList.contains('is-hidden')) {
              activateStep(entry.target);
            }
          });
        },
        { rootMargin: '-30% 0px -48% 0px', threshold: 0.01 }
      );
      steps.forEach((s) => obs.observe(s));
    }
    activateStep(steps[0]);
  }

  function initObsidianStage() {
    const canvas = document.getElementById('stageCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const domainTabs = Array.from(document.querySelectorAll('.domain-tab'));
    const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
    const castBtn = document.getElementById('stageActionBtn');
    const resetBtn = document.getElementById('stageResetBtn');
    const promptStrip = document.getElementById('stagePromptText');
    const promptCmd = document.getElementById('stagePromptCmd');

    const PRESETS = {
      primary: {
        yaos: '101O0X',
        month: '卯',
        day: '甲子',
        query: '模式A · 纯六爻求财：世爻妻财化进/化生校验，严格隔离吉凶极简层与细节全量层'
      },
      secondary: {
        yaos: 'OO1001',
        month: '寅',
        day: '庚申',
        query: '模式A · 特殊卦型检测：初/二爻动化反吟 + 日冲暗动，自动触发灾卦与退退过滤'
      },
      tertiary: {
        yaos: '011X10',
        month: '辰',
        day: '丙午',
        query: '模式B · 六爻+外应协同：摇卦时北方来电打断 + 坐坎宫，年命与方位合参收窄应期面'
      }
    };

    let activeDomain = 'primary';
    let activeLayer = 'mode-a'; // mode-a = 吉凶层(L1), mode-b = 细节层(L2)
    let chart = computeChart(PRESETS.primary.yaos, PRESETS.primary.month, PRESETS.primary.day);
    let currentDesc = PRESETS.primary.query;
    let pulseTick = 0;

    function syncTelemetry() {
      const mdEl = document.getElementById('teleMd');
      const benEl = document.getElementById('teleBen');
      const bianEl = document.getElementById('teleBian');
      const modeEl = document.getElementById('teleMode');
      if (mdEl) mdEl.textContent = `${chart.monthZhi}月 ${chart.dayGz}日 (空${chart.xunkong.join('')})`;
      if (benEl) benEl.textContent = `${chart.benInfo.name} (${chart.benInfo.shi}世/${chart.benInfo.ying}应)`;
      if (bianEl) bianEl.textContent = chart.hasMove ? `变 ${chart.bianInfo.name}` : `静卦 (${chart.benInfo.tag})`;
      if (modeEl) modeEl.textContent = activeLayer === 'mode-b' ? 'L2 细节全量象意' : 'L1 吉凶极简定性';
      if (promptStrip) promptStrip.textContent = currentDesc;
      if (promptCmd) promptCmd.textContent = `python3 paipan.py --yaos ${chart.yaosSpec} --month ${chart.monthZhi} --day ${chart.dayGz}`;
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();
    syncTelemetry();

    domainTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDomain = btn.dataset.domain || 'primary';
        domainTabs.forEach((b) => b.classList.toggle('active', b === btn));
        const p = PRESETS[activeDomain] || PRESETS.primary;
        chart = computeChart(p.yaos, p.month, p.day);
        currentDesc = p.query;
        pulseTick = 1.0;
        syncTelemetry();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLayer = btn.dataset.mode || 'mode-a';
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        pulseTick = 0.8;
        syncTelemetry();
      });
    });

    if (castBtn) {
      castBtn.addEventListener('click', () => {
        // Authentic 3-coin probability distribution: 1/8 X, 3/8 1, 3/8 0, 1/8 O
        const chars = [];
        for (let i = 0; i < 6; i++) {
          const r = Math.random();
          if (r < 0.125) chars.push('X');
          else if (r < 0.5) chars.push('1');
          else if (r < 0.875) chars.push('0');
          else chars.push('O');
        }
        const months = ['寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
        const m = months[Math.floor(Math.random() * months.length)];
        const idx60 = Math.floor(Math.random() * 60);
        const dayGz = TIANGAN[idx60 % 10] + DIZHI[idx60 % 12];
        chart = computeChart(chars.join(''), m, dayGz);
        currentDesc = `实时三币随机起卦：输入 ${chart.yaosSpec} → ${chart.benInfo.name} [${chart.benInfo.gong}宫·${chart.benInfo.gongWx}]`;
        pulseTick = 1.0;
        syncTelemetry();
        showToast(`已排盘：${chart.benInfo.name}${chart.hasMove ? ' → ' + chart.bianInfo.name : '（静卦）'}`);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const p = PRESETS[activeDomain] || PRESETS.primary;
        chart = computeChart(p.yaos, p.month, p.day);
        currentDesc = p.query;
        pulseTick = 0.6;
        syncTelemetry();
      });
    }

    function drawYaoBar(x, y, barW, isYang, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      const h = 7;
      if (isYang) {
        ctx.beginPath();
        ctx.roundRect(x, y - h / 2, barW, h, 3);
        ctx.fill();
      } else {
        const seg = (barW - 14) / 2;
        ctx.beginPath();
        ctx.roundRect(x, y - h / 2, seg, h, 3);
        ctx.roundRect(x + seg + 14, y - h / 2, seg, h, 3);
        ctx.fill();
      }
      ctx.restore();
    }

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle engineering grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      const compact = w < 640;
      const topPad = 42;
      const rowStep = (h - 68) / 6;

      // Column headers
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#767c87';
      const lsX = compact ? 16 : 36;
      const relX = compact ? 58 : 108;
      const barX = compact ? 132 : Math.round(w * 0.25);
      const barW = compact ? 68 : Math.min(132, Math.round(w * 0.16));
      const syX = barX + barW + (compact ? 10 : 18);
      const bianBarX = compact ? syX + 34 : Math.round(w * 0.56);
      const bianInfoX = bianBarX + barW + (compact ? 10 : 18);

      ctx.fillText(activeLayer === 'mode-b' ? '六神(L2)' : '层过滤', lsX, 24);
      ctx.fillText(`本卦 · ${chart.benInfo.name}`, relX, 24);
      ctx.fillText(chart.hasMove ? `变卦 · ${chart.bianInfo.name}` : '静卦 / 应期提示', bianBarX, 24);

      // Draw rows from top (6th yao) to bottom (1st yao)
      for (let drawIdx = 0; drawIdx < 6; drawIdx++) {
        const row = chart.rows[5 - drawIdx];
        const cy = topPad + drawIdx * rowStep + rowStep * 0.45;
        const isL1Active = row.isMove || row.isShi || row.isYing || row.note.includes('暗动') || row.note.includes('月破');
        const rowAlpha = activeLayer === 'mode-a' ? (isL1Active ? 1.0 : 0.48) : 0.96;

        // Subtle row highlight for Shi or Moving yao
        if (row.isMove || row.isShi) {
          ctx.fillStyle = row.isMove ? 'rgba(18, 183, 106, 0.08)' : 'rgba(26, 115, 232, 0.08)';
          ctx.fillRect(10, cy - rowStep * 0.42, w - 20, rowStep * 0.84);
        }

        // 1. Six Beasts (bright in L2, dimmed in L1 because banned in Ji-Xiong layer!)
        ctx.font = '500 12px "JetBrains Mono", "PingFang SC", sans-serif';
        ctx.fillStyle = activeLayer === 'mode-b' ? '#f79009' : 'rgba(138, 145, 158, 0.35)';
        ctx.fillText(activeLayer === 'mode-b' ? row.liushen : '—', lsX, cy + 4);

        // 2. Ben-Gua Liuqin + Zhi + Wuxing
        ctx.fillStyle = isL1Active ? '#ffffff' : `rgba(216, 220, 228, ${rowAlpha})`;
        ctx.fillText(`${row.benLq} ${row.benZhi}${row.benWx}`, relX, cy + 4);

        // 3. Ben-Gua Bar
        const barColor = row.isMove ? '#12b76a' : row.isShi ? '#4f9cf9' : '#d0d5dd';
        drawYaoBar(barX, cy, barW, row.benBit === 1, barColor, rowAlpha);

        // 4. Shi/Ying + O/X marker
        ctx.font = '700 11px "JetBrains Mono", sans-serif';
        let marker = '';
        if (row.isShi) marker += '世';
        else if (row.isYing) marker += '应';
        if (row.isMove) marker += (marker ? '·' : '') + (row.mark === 'O' ? '○' : '✕');
        ctx.fillStyle = row.isMove ? '#12b76a' : row.isShi ? '#4f9cf9' : '#9aa0a6';
        ctx.fillText(marker || `${row.idx}爻`, syX, cy + 4);

        // 5. Animated arrow from moving Ben-Yao to Bian-Yao
        if (row.isMove) {
          const arrowStartX = syX + 34;
          const arrowEndX = bianBarX - 10;
          if (arrowEndX > arrowStartX + 12) {
            ctx.strokeStyle = 'rgba(18, 183, 106, 0.72)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(arrowStartX, cy);
            ctx.lineTo(arrowEndX, cy);
            ctx.stroke();

            const dotPos = arrowStartX + ((Date.now() * 0.06 + drawIdx * 24) % (arrowEndX - arrowStartX));
            ctx.fillStyle = '#12b76a';
            ctx.beginPath();
            ctx.arc(dotPos, cy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 6. Bian-Gua Bar & Note
        const bianAlpha = row.isMove ? 1.0 : activeLayer === 'mode-b' ? 0.82 : 0.25;
        const bianColor = row.isMove ? (row.note.includes('克') ? '#f79009' : '#12b76a') : '#667085';
        drawYaoBar(bianBarX, cy, barW, row.bianBit === 1, bianColor, bianAlpha);

        ctx.font = '500 12px "JetBrains Mono", "PingFang SC", sans-serif';
        if (row.isMove || activeLayer === 'mode-b') {
          ctx.fillStyle = row.note.includes('克') || row.note.includes('反吟') ? '#f79009' : row.isMove ? '#e8eaed' : '#9aa0a6';
          const textStr = `${row.bianLq} ${row.bianZhi}${row.bianWx}` + (row.note ? ` · ${row.note}` : '');
          ctx.fillText(textStr, bianInfoX, cy + 4);
        } else {
          ctx.fillStyle = 'rgba(140, 149, 166, 0.45)';
          ctx.fillText(row.note || '静爻(L1仅作背景)', bianInfoX, cy + 4);
        }
      }

      if (pulseTick > 0) {
        ctx.fillStyle = `rgba(26, 115, 232, ${pulseTick * 0.08})`;
        ctx.fillRect(0, 0, w, h);
        pulseTick = Math.max(0, pulseTick - 0.03);
      }

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initModalsAndCopy() {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCode = document.getElementById('modalCode');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalCloseBtn');
    const modalOpenReader = document.getElementById('modalOpenReaderBtn');

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (!modal) return;
        const step = btn.closest('.scrolly-step');
        const code = step ? step.dataset.stageCode || 'DETAIL' : 'DETAIL';
        const title = step ? step.dataset.stageTitle || '文档预览' : '文档预览';
        const desc = step ? step.dataset.stageDesc || '' : '';
        const docPath = step ? step.dataset.docPath || '' : '';

        if (modalCode) modalCode.textContent = code;
        if (modalTitle) modalTitle.textContent = title;
        if (modalOpenReader && docPath) {
          modalOpenReader.href = `reader.html?doc=${encodeURIComponent(docPath)}`;
          modalOpenReader.style.display = 'inline-flex';
        } else if (modalOpenReader) {
          modalOpenReader.style.display = 'none';
        }

        if (modalBody) {
          modalBody.innerHTML = `<div class="md-prose"><p>正在加载 <code>${docPath || title}</code>...</p></div>`;
        }
        modal.classList.add('open');

        if (docPath && window.LiuyaoMarkdown && modalBody) {
          try {
            const mdText = await window.LiuyaoMarkdown.loadDocText(docPath);
            modalBody.innerHTML = `<div class="md-prose">${window.LiuyaoMarkdown.renderMarkdown(mdText, docPath)}</div>`;
          } catch (_) {
            modalBody.innerHTML = `<div class="md-prose"><h3>${title}</h3><p>${desc}</p></div>`;
          }
        }
      });
    });

    if (modal && modalClose) {
      modalClose.addEventListener('click', () => modal.classList.remove('open'));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    }

    document.querySelectorAll('[data-copy-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copyValue || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast((currentLang === 'en' ? 'Copied: ' : '已复制：') + val);
      });
    });

    const copyContact = document.getElementById('copyContactBtn');
    if (copyContact) {
      copyContact.addEventListener('click', () => {
        const val = copyContact.dataset.copyValue || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast((currentLang === 'en' ? 'Copied: ' : '已复制：') + val);
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.dataset.lang);
        showToast(btn.dataset.lang === 'en' ? 'Switched to English' : '已切换为中文界面');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLang(currentLang);
    initScrollSpy();
    initMobileMenu();
    initHeroField();
    initScrollLitManifesto();
    initIndustryTabs();
    initScrollytelling();
    initObsidianStage();
    initModalsAndCopy();
  });
})();
