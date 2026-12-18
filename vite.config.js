import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// The page's entry is boot.js (small); it imports main.js, and main.js the 3D scene, only once the opening sketch is
// on screen. Announce those chunks in the HTML so they download alongside the entry instead of after it.
const preloadLater = () => ({
  name: 'kinex-preload-later',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      if (ctx.path !== '/index.html') return html; // the terms and privacy pages have no 3D scene
      const chunks = Object.values(ctx.bundle || {}).filter(c => c.type === 'chunk'), byName = new Map(chunks.map(c => [c.fileName, c]));
      const files = new Set(), add = f => { const c = byName.get(f); if (!c || c.isEntry || files.has(f)) return; files.add(f); c.imports.forEach(add); };
      chunks.filter(c => /(^|\/)(main|scene|three)-[^/]+\.js$/.test(c.fileName)).forEach(c => add(c.fileName));
      return { html, tags: [...files].map(f => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: './' + f }, injectTo: 'head' })) };
    },
  },
});

// A683: the changelog is drawn by updates.js from api.kinexnote.com, so the page itself had no text in it: KineX's web
// import (which runs no page scripts) and search engines found nothing. The build writes the versions into the page as
// plain HTML (Chinese, the page's own language); updates.js replaces them with the live list once it has it. When the
// API cannot be reached the page is built as before. KINEX_RELEASES_FILE reads a saved /v1/releases answer instead.
const RELEASES_API = 'https://api.kinexnote.com/v1/releases';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const readReleases = async () => {
  if (process.env.KINEX_RELEASES_FILE) return JSON.parse(readFileSync(process.env.KINEX_RELEASES_FILE, 'utf8')).releases;
  const response = await fetch(RELEASES_API, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()).releases;
};
const releaseInline = value => {
  const tokens = [];
  const stash = html => `\uE000KXT${tokens.push(html) - 1}\uE001`;
  let working = String(value ?? '').replace(/[\uE000\uE001]/g, '');
  working = working.replace(/`([^`\r\n]+)`/g, (_m, code) => stash(`<code>${esc(code)}</code>`));
  working = working.replace(/\[([^\]\r\n]+)\]\((https:\/\/[A-Za-z0-9.\-_/#?=&%+:~]+)\)/g, (_m, label, url) =>
    stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`));
  const formatted = esc(working)
    .replace(/\*\*([^\r\n*](?:[^\r\n]*?[^\r\n*])?)\*\*/g, '<strong>$1</strong>')
    .replace(/~~([^\r\n~](?:[^\r\n]*?[^\r\n~])?)~~/g, '<del>$1</del>')
    .replace(/\*([^\s*\r\n](?:[^\r\n]*?[^\s*\r\n])?)\*/g, '<em>$1</em>');
  return formatted.replace(/\uE000KXT(\d+)\uE001/g, (_m, idx) => tokens[Number(idx)] || '');
};
const splitRelTableCells = rawLine => {
  const trimmed = rawLine.trim();
  if (!trimmed.includes('|')) return null;
  const cells = [];
  let cur = '', inCode = false;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && trimmed[i + 1] === '|') { cur += '|'; i++; continue; }
    if (ch === '`') { inCode = !inCode; cur += ch; continue; }
    if (ch === '|' && !inCode) { cells.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  cells.push(cur.trim());
  if (trimmed.startsWith('|')) cells.shift();
  if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) cells.pop();
  return cells.length >= 2 ? cells : null;
};
const parseRelTableAlign = (rawLine, cols) => {
  const cells = splitRelTableCells(rawLine);
  if (!cells || cells.length !== cols) return null;
  const aligns = [];
  for (const c of cells) {
    if (!/^:?-{2,}:?$/.test(c)) return null;
    aligns.push(c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : 'left');
  }
  return aligns;
};
const REL_BLOCK_RE = /^(?: {0,3}(?:#{1,4}\s+|>\s?|```|\|.+\||[-*+]\s+|\d+\.\s+|(?:-\s*){3,}$))/;
const releaseText = (value, depth = 0) => {
  const text = String(value ?? '').replace(/\r\n?/g, '\n').trim();
  if (!text) return '';
  if (!text.includes('\n') && !REL_BLOCK_RE.test(text)) return releaseInline(text);
  const lines = text.split('\n');
  const out = [], listStack = [];
  let inFence = false, fenceLines = [], quote = [], para = [];
  const flushPara = () => { if (para.length) { out.push(`<p>${para.map(releaseInline).join('<br>')}</p>`); para = []; } };
  const flushQuote = () => {
    if (!quote.length) return;
    const inner = quote.join('\n');
    out.push(`<blockquote class="rel-quote">${depth < 3 ? releaseText(inner, depth + 1) : releaseInline(inner)}</blockquote>`);
    quote = [];
  };
  const closeTopList = () => { const top = listStack.pop(); if (!top) return; if (top.liOpen) out.push('</li>'); out.push(`</${top.tag}>`); };
  const closeDeeperLists = indent => { while (listStack.length && listStack[listStack.length - 1].indent > indent) closeTopList(); };
  const closeAllLists = () => { while (listStack.length) closeTopList(); };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i], trimmedRight = raw.replace(/\s+$/, '');
    if (/^ {0,3}```/.test(trimmedRight)) {
      flushPara(); flushQuote(); closeAllLists();
      if (!inFence) { inFence = true; fenceLines = []; }
      else { out.push(`<pre class="rel-pre"><code>${esc(fenceLines.join('\n'))}</code></pre>`); inFence = false; fenceLines = []; }
      continue;
    }
    if (inFence) { fenceLines.push(raw); continue; }
    if (!trimmedRight.trim()) { flushPara(); flushQuote(); closeAllLists(); continue; }
    if (/^ {0,3}(?:-\s*){3,}$/.test(trimmedRight)) { flushPara(); flushQuote(); closeAllLists(); out.push('<hr class="rel-hr">'); continue; }
    const h = /^ {0,3}(#{1,4})\s+(.+?)\s*#*$/.exec(trimmedRight);
    if (h) { flushPara(); flushQuote(); closeAllLists(); out.push(`<h4 class="rel-subh">${releaseInline(h[2])}</h4>`); continue; }
    const q = /^ {0,3}>\s?(.*)$/.exec(trimmedRight);
    if (q) { flushPara(); closeAllLists(); quote.push(q[1]); continue; }
    flushQuote();
    if (i + 1 < lines.length && trimmedRight.includes('|')) {
      const headers = splitRelTableCells(trimmedRight);
      const aligns = headers ? parseRelTableAlign(lines[i + 1], headers.length) : null;
      if (headers && aligns) {
        flushPara(); closeAllLists();
        const rows = [];
        i += 2;
        while (i < lines.length) {
          const rl = lines[i].replace(/\s+$/, '');
          if (!rl.trim() || /^ {0,3}(?:>|```|#{1,4}\s+|[-*+]\s+|\d+\.\s+)/.test(rl)) { i--; break; }
          const cells = splitRelTableCells(rl);
          if (!cells) { i--; break; }
          rows.push(cells);
          i++;
        }
        const attr = idx => aligns[idx] && aligns[idx] !== 'left' ? ` style="text-align:${aligns[idx]}"` : '';
        out.push(`<div class="rel-table-wrap"><table class="rel-table"><thead><tr>${headers.map((c, idx) => `<th${attr(idx)}>${releaseInline(c)}</th>`).join('')}</tr></thead>${rows.length ? `<tbody>${rows.map(r => `<tr>${headers.map((_h, idx) => `<td${attr(idx)}>${releaseInline(r[idx] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody>` : ''}</table></div>`);
        continue;
      }
    }
    const lm = /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(trimmedRight);
    if (lm) {
      flushPara();
      const indent = lm[1].replace(/\t/g, '  ').length;
      const tag = /\d+\./.test(lm[2]) ? 'ol' : 'ul';
      const body = releaseInline(lm[3]);
      closeDeeperLists(indent);
      const cur = listStack[listStack.length - 1];
      if (!cur || indent > cur.indent) { out.push(`<${tag} class="rel-list"><li>${body}`); listStack.push({ tag, indent, liOpen: true }); }
      else if (cur.tag !== tag) { closeTopList(); out.push(`<${tag} class="rel-list"><li>${body}`); listStack.push({ tag, indent, liOpen: true }); }
      else { if (cur.liOpen) out.push('</li>'); out.push(`<li>${body}`); cur.liOpen = true; }
      continue;
    }
    if (listStack.length && /^\s{2,}\S/.test(raw)) { out.push(`<br>${releaseInline(trimmedRight.trim())}`); continue; }
    closeAllLists();
    para.push(trimmedRight.trim());
  }
  if (inFence) out.push(`<pre class="rel-pre"><code>${esc(fenceLines.join('\n'))}</code></pre>`);
  flushPara(); flushQuote(); closeAllLists();
  return out.join('');
};
const staticChangelog = releases => {
  const day = ms => new Date(ms + 8 * 3_600_000).toISOString().slice(0, 10);
  const groups = notes => [['新功能', notes?.added], ['改进', notes?.improved], ['修复', notes?.fixed]].filter(([, items]) => items?.length)
    .map(([name, items]) => `<div class="grp"><h4>${name}</h4><ul>${items.map(item => `<li>${releaseText(item)}</li>`).join('')}</ul></div>`).join('');
  const body = releases.map(r => `<article class="rel" id="v-${esc(r.version.replace(/[^0-9A-Za-z]+/g, '-'))}"><div class="rel-h"><span class="v">${esc(r.version)}</span> <span class="d">${day(r.releasedAt)}</span></div><h3>${esc(r.title)}</h3>${groups(r.notes)}</article>`).join('');
  return `<div class="log-body static-log"><h2 class="sr-only">更新日志</h2>${body}</div>`;
};
const prerenderChangelog = () => ({
  name: 'kinex-prerender-changelog',
  apply: 'build',
  transformIndexHtml: {
    order: 'pre',
    async handler(html, ctx) {
      if (ctx.path !== '/updates/index.html') return html;
      const empty = '<section class="view" id="view-changelog" hidden></section>';
      if (!html.includes(empty)) return html;
      let releases;
      try { releases = await readReleases(); } catch (error) { console.warn(`[prerender] changelog left to updates.js: ${error.message}`); return html; }
      if (!Array.isArray(releases) || !releases.length) return html;
      return html.replace(empty, `<section class="view" id="view-changelog" data-static>${staticChangelog(releases)}</section>`);
    },
  },
});

// GitHub Pages serves the site from /<repo>/ (or a custom domain), so all asset URLs are relative.
export default defineConfig({
  base: './',
  plugins: [preloadLater(), prerenderChangelog()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      // A644: terms & privacy; A660: updates & download; Multi-page guide (guide/*) & developer docs (developers/*)
      input: {
        main: 'index.html',
        terms: 'terms/index.html',
        privacy: 'privacy/index.html',
        updates: 'updates/index.html',
        download: 'download/index.html',
        guide: 'guide/index.html',
        guideReading: 'guide/reading/index.html',
        guideWhiteboard: 'guide/whiteboard/index.html',
        guideRecall: 'guide/recall/index.html',
        guideAi: 'guide/ai/index.html',
        guideMedia: 'guide/media/index.html',
        guideSync: 'guide/sync/index.html',
        guideSettings: 'guide/settings/index.html',
        developers: 'developers/index.html',
        developersPluginApi: 'developers/plugin-api/index.html',
        developersMcp: 'developers/mcp/index.html',
      },
      output: { manualChunks: id => (id.includes('node_modules/three') ? 'three' : undefined) },
    },
  },
  optimizeDeps: {
    entries: ['index.html'],
  },
  server: {
    host: '127.0.0.1',
    watch: {
      ignored: [
        '**/.codex_tmp/**',
        '**/proposals/**',
        '**/site-qa/**',
        '**/docs/**',
        '**/beta-notice/**',
        '**/scripts/**',
        '**/tests/**',
      ],
    },
  },
});
