/* Lightweight Zero-Dependency Markdown Renderer for Knowledge Base & Modal Preview */
(function (global) {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function encodeRepoPath(relPath) {
    return relPath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  }

  function resolveRelativePath(baseDocPath, href) {
    if (!href || /^(https?:|mailto:|#)/.test(href)) return href;
    const cleanHref = href.split('#')[0];
    if (!baseDocPath) return cleanHref.replace(/^\.\//, '');
    const parts = baseDocPath.split('/').slice(0, -1);
    for (const seg of cleanHref.split('/')) {
      if (!seg || seg === '.') continue;
      if (seg === '..') parts.pop();
      else parts.push(seg);
    }
    return parts.join('/');
  }

  function formatInline(text, baseDocPath) {
    let out = escapeHtml(text);
    // Clean inline LaTeX arrows / symbols used in skill docs
    out = out
      .replace(/\$\\rightarrow\$/g, '→')
      .replace(/\$\\leftrightarrow\$/g, '↔')
      .replace(/\$\\times\$/g, '×');

    const codeSpans = [];
    out = out.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeSpans.length;
      codeSpans.push(`<code>${code}</code>`);
      return `@@CODE_${idx}@@`;
    });

    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, rawSrc) => {
      const resolved = resolveRelativePath(baseDocPath, rawSrc.trim());
      const srcUrl = /^(https?:)/.test(rawSrc.trim()) ? rawSrc.trim() : encodeRepoPath(resolved);
      const safeAlt = alt || '';
      return `<img class="ebook-inline-img" src="${srcUrl}" alt="${safeAlt}" loading="lazy">`;
    });

    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawHref) => {
      const href = rawHref.trim();
      if (/^(https?:|mailto:)/.test(href)) {
        return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
      }
      if (href.startsWith('#')) {
        return `<a href="${href}">${label}</a>`;
      }
      const resolved = resolveRelativePath(baseDocPath, href);
      if (/\.pdf$/i.test(resolved)) {
        return `<span class="source-title">${label}</span>`;
      }
      if (/\.md$/i.test(resolved)) {
        return `<a href="reader.html?doc=${encodeURIComponent(resolved)}" data-reader-doc="${escapeHtml(resolved)}">${label}</a>`;
      }
      return `<a href="${encodeRepoPath(resolved)}" target="_blank" rel="noopener">${label}</a>`;
    });

    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');

    out = out.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeSpans[Number(idx)] || '');
    return out;
  }

  function parseTableRow(line) {
    let s = line.trim();
    if (s.startsWith('|')) s = s.slice(1);
    if (s.endsWith('|')) s = s.slice(0, -1);
    return s.split('|').map((c) => c.trim());
  }

  function isTableSep(line) {
    const trimmed = line.trim();
    return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(trimmed);
  }

  function renderMarkdown(mdText, baseDocPath) {
    const src = String(mdText || '').replace(/\r\n/g, '\n');
    const lines = src.split('\n');
    const html = [];
    let i = 0;

    // Strip optional YAML frontmatter in SKILL.md
    if (lines[0] && lines[0].trim() === '---') {
      let endIdx = -1;
      for (let k = 1; k < Math.min(lines.length, 25); k++) {
        if (lines[k].trim() === '---') {
          endIdx = k;
          break;
        }
      }
      if (endIdx > 0) {
        const metaLines = lines.slice(1, endIdx).join('\n');
        html.push(`<pre><code>${escapeHtml(metaLines)}</code></pre>`);
        i = endIdx + 1;
      }
    }

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Fenced code block
      if (trimmed.startsWith('```')) {
        const lang = trimmed.slice(3).trim();
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        const langAttr = lang ? ` data-lang="${escapeHtml(lang)}"` : '';
        html.push(`<pre${langAttr}><code>${escapeHtml(buf.join('\n'))}</code></pre>`);
        continue;
      }

      // Horizontal rule
      if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
        html.push('<hr>');
        i++;
        continue;
      }

      // Standalone figure image: ![alt](src)
      const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        const altText = imgMatch[1].trim();
        const rawSrc = imgMatch[2].trim();
        const resolved = resolveRelativePath(baseDocPath, rawSrc);
        const srcUrl = /^(https?:)/.test(rawSrc) ? rawSrc : encodeRepoPath(resolved);
        const caption = altText ? `<figcaption>${escapeHtml(altText)}</figcaption>` : '';
        html.push(`<figure class="ebook-figure"><div class="ebook-figure-canvas"><img src="${srcUrl}" alt="${escapeHtml(altText)}" loading="lazy"></div>${caption}</figure>`);
        i++;
        continue;
      }

      // Headings
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const lvl = hMatch[1].length;
        const text = hMatch[2].replace(/\s*\{#[^}]+\}\s*$/, '');
        html.push(`<h${lvl}>${formatInline(text, baseDocPath)}</h${lvl}>`);
        i++;
        continue;
      }

      // Table
      if (trimmed.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const headers = parseTableRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes('|') && !lines[i].trim().startsWith('>')) {
          rows.push(parseTableRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th>${formatInline(h, baseDocPath)}</th>`).join('')}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${headers.map((_, idx) => `<td>${formatInline(r[idx] || '', baseDocPath)}</td>`).join('')}</tr>`)
          .join('')}</tbody>`;
        html.push(`<div style="overflow-x:auto"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const bqLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          bqLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        html.push(`<blockquote>${bqLines.map((l) => formatInline(l, baseDocPath)).join('<br>')}</blockquote>`);
        continue;
      }

      // Lists (unordered or ordered)
      if (/^(\s*[-*+]|\s*\d+\.)\s+/.test(line)) {
        const isOrdered = /^\s*\d+\.\s+/.test(line);
        const tag = isOrdered ? 'ol' : 'ul';
        const items = [];
        while (i < lines.length && /^(\s*[-*+]|\s*\d+\.)\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^(\s*[-*+]|\s*\d+\.)\s+/, ''));
          i++;
        }
        html.push(`<${tag}>${items.map((it) => `<li>${formatInline(it, baseDocPath)}</li>`).join('')}</${tag}>`);
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith('#') &&
        !lines[i].trim().startsWith('```') &&
        !lines[i].trim().startsWith('>') &&
        !/^(-{3,}|\*{3,})$/.test(lines[i].trim()) &&
        !/^(\s*[-*+]|\s*\d+\.)\s+/.test(lines[i]) &&
        !(lines[i].trim().includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1]))
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      html.push(`<p>${formatInline(pLines.join(' '), baseDocPath)}</p>`);
    }

    return html.join('\n');
  }

  async function loadDocText(relPath) {
    try {
      const resp = await fetch(encodeRepoPath(relPath));
      if (resp.ok) {
        return await resp.text();
      }
    } catch (_) {
      // Fallback for file:// or offline environments
    }
    if (global.LIUYAO_KB_FILES && global.LIUYAO_KB_FILES[relPath]) {
      return global.LIUYAO_KB_FILES[relPath];
    }
    throw new Error('Unable to load document: ' + relPath);
  }

  global.LiuyaoMarkdown = {
    renderMarkdown,
    encodeRepoPath,
    loadDocText,
  };
})(window);
