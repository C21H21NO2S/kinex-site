// Multi-page bilingual documentation builder for:
//   - /guide/ (8 chapters under guide/content/*.{zh,en}.md)
//   - /developers/ (3 chapters under developers/content/*.{zh,en}.md)
//
// Run after editing any Markdown file:
//   npm run guide            (node scripts/build-guide.mjs)
//
// Preserves single-file Mermaid diagram caching in guide/diagrams.json, computes proper relative links per nesting
// depth for Vite (`base: './'`), and emits clean bilingual HTML pages.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import MarkdownIt from 'markdown-it';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const guideDir = path.join(root, 'guide');
const require = createRequire(import.meta.url);

// ---------------------------------------------------------------- site manifest
const GUIDE_PAGES = [
  {
    slug: 'index',
    outRel: 'guide/index.html',
    urlPath: 'guide/',
    depth: 1,
    no: '01',
    navZh: '快速入门与总览',
    navEn: 'Quick Start & Overview',
    titleZh: '使用手册 — KineX 跃知',
    titleEn: 'User Guide — KineX',
    descZh: 'KineX 0.1.3 使用手册总览：4 步新建阅读主题与导入摘录、三栏工作区双系统快捷键、手机与平板专属手势，以及完整章节导航。',
    descEn: 'KineX 0.1.3 Quick Start & User Guide: 4-step reading theme & excerpt onboarding, three-pane workspace shortcuts, mobile gestures, and full chapters.',
  },
  {
    slug: 'reading',
    outRel: 'guide/reading/index.html',
    urlPath: 'guide/reading/',
    depth: 2,
    no: '02',
    navZh: '主题、素材与阅读',
    navEn: 'Themes, Materials & Reading',
    titleZh: '主题、素材与阅读 — KineX 使用手册',
    titleEn: 'Themes, Materials & Reading — KineX Guide',
    descZh: '管理阅读主题与多格式素材、大型 PDF 极速阅读与手写批注、固定摘录目标、内置网页阅读窗与 14 平台在线视频封面卡。',
    descEn: 'Manage themes, multi-format materials, fast large-PDF reading & ink, pinned excerpt targets, built-in Web Reader, and 14-platform online video cards.',
  },
  {
    slug: 'whiteboard',
    outRel: 'guide/whiteboard/index.html',
    urlPath: 'guide/whiteboard/',
    depth: 2,
    no: '03',
    navZh: '白板与手写笔迹',
    navEn: 'Whiteboard & Ink',
    titleZh: '白板与手写笔迹 — KineX 使用手册',
    titleEn: 'Whiteboard & Ink — KineX Guide',
    descZh: '无限多白板、结构树智能重排与多级提纲展折、块模式 Markdown 编辑器、快捷连线与代理锚点、压感笔刷与双向可跳转导出。',
    descEn: 'Infinite multi-board canvas, smart structure trees & multi-level outline folding, block Markdown editor, quick connectors & proxy anchors, pressure ink, and clickable exports.',
  },
  {
    slug: 'recall',
    outRel: 'guide/recall/index.html',
    urlPath: 'guide/recall/',
    depth: 2,
    no: '04',
    navZh: '闪卡、渐进阅读与写作',
    navEn: 'Flashcards & Incremental Reading',
    titleZh: '闪卡、渐进阅读与写作 — KineX 使用手册',
    titleEn: 'Flashcards & Incremental Reading — KineX Guide',
    descZh: '基于 FSRS-6 记忆模型的闪卡复习、渐进阅读与独立阅读点、富内容多组挖空、学习统计看板、渐进写作与批量管理。',
    descEn: 'FSRS-6 spaced recall, incremental reading with reading points, rich multi-group cloze cards, study analytics dashboard, incremental writing, and batch management.',
  },
  {
    slug: 'ai',
    outRel: 'guide/ai/index.html',
    urlPath: 'guide/ai/',
    depth: 2,
    no: '05',
    navZh: 'AI 研学、对话与学习路线',
    navEn: 'AI Study, Chat & Learning Path',
    titleZh: 'AI 研学、对话与学习路线 — KineX 使用手册',
    titleEn: 'AI Study, Chat & Learning Path — KineX Guide',
    descZh: 'AI 研学伴读与防剧透自测、三轨联网 AI 对话、可视化学习路线、本机 MCP 服务端、AI 收件箱、局域网中继与用量账单。',
    descEn: 'AI Study companion & anti-spoiler quizzes, 3-track web AI Chat, visual Learning Paths, built-in Local MCP server, AI Inbox, LAN relay, and usage billing.',
  },
  {
    slug: 'media',
    outRel: 'guide/media/index.html',
    urlPath: 'guide/media/',
    depth: 2,
    no: '06',
    navZh: '音视频、朗读、录音与统计',
    navEn: 'Media, Read-Aloud, Recording & Stats',
    titleZh: '音视频、朗读、录音与统计 — KineX 使用手册',
    titleEn: 'Media, Read-Aloud, Recording & Stats — KineX Guide',
    descZh: '音视频与 OpenList 课程学习、画面手写与字幕、多接口朗读与局域网借音、同步录音、全局检索与收藏，以及学习统计与排行榜。',
    descEn: 'Audio/video & OpenList learning, screen ink & subtitles, Read-Aloud & LAN voice relay, synced recording, global search & favorites, plus study stats & leaderboard.',
  },
  {
    slug: 'sync',
    outRel: 'guide/sync/index.html',
    urlPath: 'guide/sync/',
    depth: 2,
    no: '07',
    navZh: '工作空间、同步与备份恢复',
    navEn: 'Workspace, Sync & Backup',
    titleZh: '工作空间、同步与备份恢复 — KineX 使用手册',
    titleEn: 'Workspace, Sync & Backup — KineX Guide',
    descZh: '桌面本地工作空间文件夹、端到端加密云同步（S3 / 腾讯云 COS / 阿里云 OSS / WebDAV）、零配置局域网直连、压缩包备份与 7 级数据历史。',
    descEn: 'Desktop workspace folders, E2EE cloud sync (S3 / Tencent COS / Alibaba OSS / WebDAV), zero-config LAN sync, archive backups, and 7-tier Data History.',
  },
  {
    slug: 'settings',
    outRel: 'guide/settings/index.html',
    urlPath: 'guide/settings/',
    depth: 2,
    no: '08',
    navZh: '账号、设置、快捷键与 FAQ',
    navEn: 'Account, Settings, Shortcuts & FAQ',
    titleZh: '账号、设置、快捷键与常见问题 — KineX 使用手册',
    titleEn: 'Account, Settings, Shortcuts & FAQ — KineX Guide',
    descZh: 'KineX 账号与激活码、反馈看板、关于与自动更新、15 项设置、多色语义诊断控制台、手写笔与触控手势，以及 macOS 与 Windows 全套快捷键与常见问题。',
    descEn: 'Account & activation codes, feedback board, About & updates, 15 settings panes, semantic diagnostic console, stylus & touch gestures, full macOS & Windows shortcuts, and FAQ.',
  },
];

const DEV_PAGES = [
  {
    slug: 'index',
    outRel: 'developers/index.html',
    urlPath: 'developers/',
    depth: 1,
    no: '01',
    navZh: '插件生态与开放能力总览',
    navEn: 'Plugins & Ecosystem Overview',
    titleZh: '插件与开放生态 — KineX 开发者文档',
    titleEn: 'Plugins & Ecosystem — KineX Developers',
    descZh: 'KineX 开放生态架构与能力矩阵：Plugin API v1.3、开放媒体插件规范、8 个可下载扩展与本机 MCP 服务端。',
    descEn: 'KineX open ecosystem overview: Plugin API v1.3, Open Media Plugin spec, 8 downloadable extensions, and local MCP server.',
  },
  {
    slug: 'plugin-api',
    outRel: 'developers/plugin-api/index.html',
    urlPath: 'developers/plugin-api/',
    depth: 2,
    no: '02',
    navZh: 'Plugin API v1.3 接口手册',
    navEn: 'Plugin API v1.3 Reference',
    titleZh: 'Plugin API v1.3 接口手册 — KineX 开发者文档',
    titleEn: 'Plugin API v1.3 Reference — KineX Developers',
    descZh: 'KineX Plugin API v1.3 完整开发规范：manifest.json、8 个可运行扩展域（含开放媒体插件规范）、25 项权限枚举、请求/响应 Schema 与可直接运行的插件模板。',
    descEn: 'Complete KineX Plugin API v1.3 spec: manifest.json, 8 active contribution domains (including Open Media Plugin spec), 25 verified permissions, schemas, and runnable templates.',
  },
  {
    slug: 'mcp',
    outRel: 'developers/mcp/index.html',
    urlPath: 'developers/mcp/',
    depth: 2,
    no: '03',
    navZh: '本机 MCP 与研究工作流',
    navEn: 'Local MCP & Study Workflows',
    titleZh: '本机 MCP 服务端与研究工作流 — KineX 开发者文档',
    titleEn: 'Local MCP Server & Study Workflows — KineX Developers',
    descZh: 'KineX 本机 Streamable HTTP MCP 服务端规范：11 款助手一键配置、TRAE/Zed 通用 HTTP 配置、23 个工具、主题精华导出与调研资料包导入。',
    descEn: 'KineX built-in Streamable HTTP MCP Server: 11 one-click assistants, TRAE/Zed HTTP setup, 23 tools, theme digest export, and study pack import.',
  },
];

const COLLECTIONS = [
  { id: 'guide', srcDir: path.join(root, 'guide', 'content'), pages: GUIDE_PAGES },
  { id: 'developers', srcDir: path.join(root, 'developers', 'content'), pages: DEV_PAGES },
];

const LANGS = [
  {
    id: 'zh',
    ext: 'zh.md',
    lang: 'zh-CN',
    prefix: '',
    toc: '本页目录',
    chaptersLabel: '手册章节',
    devChaptersLabel: '开发者文档',
    filterPh: '筛选章节…',
    kickerGuide: 'KineX · 使用手册',
    kickerDev: 'KineX · 开发者文档',
    signpostLabel: '插件与开放接口',
    signpostText: '扩展 KineX 能力：Plugin API v1.3 与本机 MCP →',
    backGuide: '← 返回用户手册',
    prevLabel: '上一节',
    nextLabel: '下一节',
    mobileToggle: '章节导航',
    drop: /待补图|待补视频/,
  },
  {
    id: 'en',
    ext: 'en.md',
    lang: 'en',
    prefix: 'en-',
    toc: 'On this page',
    chaptersLabel: 'Guide chapters',
    devChaptersLabel: 'Developer docs',
    filterPh: 'Filter chapters…',
    kickerGuide: 'KineX · User Guide',
    kickerDev: 'KineX · Developers',
    signpostLabel: 'Plugins & Open API',
    signpostText: 'Extend KineX: Plugin API v1.3 & Local MCP →',
    backGuide: '← Back to User Guide',
    prevLabel: 'Previous',
    nextLabel: 'Next',
    mobileToggle: 'Chapters',
    drop: /Image to add|Video to add/,
  },
];

const CURVE = '(?:\\.\\./)?assets/(?:en/)?fsrs-forgetting-curve\\.(?:svg|webp)';

// ---------------------------------------------------------------- diagrams
const SENTINEL = {
  '#010203': 'var(--g-node)', '#040506': 'var(--g-node-line)', '#070809': 'var(--g-text)', '#0a0b0c': 'var(--g-line)',
  '#0d0e0f': 'var(--g-node-2)', '#101112': 'var(--g-label)', '#131415': 'var(--g-group)', '#161718': 'var(--g-group-line)',
  '#191a1b': 'var(--g-note)', '#1c1d1e': 'var(--g-accent)', '#1f2021': 'var(--g-text-2)',
};
const THEME_VERSION = 'g3';
const themeVariables = {
  fontFamily: '"Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif', fontSize: '16px',
  background: '#101112', primaryColor: '#010203', primaryBorderColor: '#040506', primaryTextColor: '#070809', lineColor: '#0a0b0c',
  secondaryColor: '#0d0e0f', secondaryBorderColor: '#040506', secondaryTextColor: '#070809',
  tertiaryColor: '#0d0e0f', tertiaryBorderColor: '#040506', tertiaryTextColor: '#070809',
  mainBkg: '#010203', nodeBorder: '#040506', nodeTextColor: '#070809', textColor: '#070809', titleColor: '#070809',
  edgeLabelBackground: '#101112', clusterBkg: '#131415', clusterBorder: '#161718',
  noteBkgColor: '#191a1b', noteBorderColor: '#161718', noteTextColor: '#070809',
  actorBkg: '#010203', actorBorder: '#040506', actorTextColor: '#070809', actorLineColor: '#161718',
  signalColor: '#0a0b0c', signalTextColor: '#070809', labelBoxBkgColor: '#010203', labelBoxBorderColor: '#040506',
  labelTextColor: '#070809', loopTextColor: '#070809', activationBkgColor: '#0d0e0f', activationBorderColor: '#040506', sequenceNumberColor: '#101112',
  labelBackgroundColor: '#101112', stateBkg: '#010203', stateLabelColor: '#070809', transitionColor: '#0a0b0c', transitionLabelColor: '#1f2021',
  specialStateColor: '#1c1d1e', innerEndBackground: '#1c1d1e', compositeBackground: '#131415', compositeTitleBackground: '#131415', altBackground: '#131415',
  stateBorder: '#040506', errorBkgColor: '#010203', errorTextColor: '#070809',
  sectionBkgColor: '#131415', altSectionBkgColor: '#101112', sectionBkgColor2: '#131415', gridColor: '#161718',
  taskBkgColor: '#1c1d1e', taskBorderColor: '#1c1d1e', taskTextColor: '#101112', taskTextLightColor: '#070809', taskTextOutsideColor: '#070809',
  taskTextDarkColor: '#101112', taskTextClickableColor: '#070809', activeTaskBkgColor: '#1c1d1e', activeTaskBorderColor: '#1c1d1e',
  doneTaskBkgColor: '#0d0e0f', doneTaskBorderColor: '#040506', critBkgColor: '#1c1d1e', critBorderColor: '#1c1d1e', todayLineColor: '#1c1d1e',
};
const mermaidConfig = {
  startOnLoad: false, theme: 'base', themeVariables, securityLevel: 'strict', htmlLabels: false,
  flowchart: { htmlLabels: false, wrappingWidth: 260, padding: 16, nodeSpacing: 34, rankSpacing: 40, curve: 'basis', useMaxWidth: true },
  sequence: { useMaxWidth: true, actorMargin: 60, boxMargin: 8, mirrorActors: false },
  state: { useMaxWidth: true }, gantt: { useMaxWidth: true, barHeight: 26, barGap: 8, fontSize: 13, sectionFontSize: 13, leftPadding: 96 },
};
const cacheFile = path.join(guideDir, 'diagrams.json');
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
const keyOf = src => crypto.createHash('sha1').update(THEME_VERSION + '\n' + src).digest('hex').slice(0, 16);

function loadPlaywright() {
  const tries = [process.env.KINEX_PLAYWRIGHT_MODULE, 'playwright'];
  try { tries.push(path.join(execSync('npm root -g', { encoding: 'utf8' }).trim(), '@playwright', 'cli', 'node_modules', 'playwright')); } catch { /* no npm */ }
  for (const t of tries.filter(Boolean)) { try { return require(t); } catch { /* next */ } }
  throw new Error('Drawing new diagrams needs Playwright: set KINEX_PLAYWRIGHT_MODULE to an installed playwright folder.');
}

async function drawDiagrams(sources) {
  const todo = [...new Set(sources)].filter(src => !cache[keyOf(src)]);
  if (!todo.length) return;
  const { chromium } = loadPlaywright();
  const inter = fs.readFileSync(path.join(root, 'public', 'fonts', 'inter.woff2')).toString('base64');
  const page_ = path.join(os.tmpdir(), `kinex-guide-diagrams-${process.pid}.html`);
  fs.writeFileSync(page_, `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:"Inter";src:url(data:font/woff2;base64,${inter}) format("woff2");font-weight:400 800}
    body{margin:0;font-family:${themeVariables.fontFamily}}</style><body><script src="${pathToFileURL(path.join(root, 'node_modules', 'mermaid', 'dist', 'mermaid.min.js'))}"></script></body>`);
  const browser = await chromium.launch({ headless: true, channel: process.env.KINEX_GUIDE_BROWSER || 'chrome' });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(page_).href);
    await page.evaluate(() => document.fonts.load('16px Inter'));
    for (const [i, src] of todo.entries()) {
      const svg = await page.evaluate(async ({ src, config, id }) => {
        mermaid.initialize(config);
        const { svg } = await mermaid.render(id, src);
        return svg;
      }, { src, config: mermaidConfig, id: `dg${keyOf(src)}` });
      cache[keyOf(src)] = svg;
      process.stdout.write(`  drew diagram ${i + 1}/${todo.length}\n`);
    }
  } finally {
    await browser.close();
    fs.rmSync(page_, { force: true });
  }
}

const DERIVED = { '#efeeed': 'var(--g-line)', 'rgba(16, 17, 18, 0.5)': 'var(--g-label)' };
const IGNORED = new Set(['#000', '#000000', '#fff', '#ffffff', '#999', '#666', '#eaeaea', '#edf2ae', '#eeeeee', '#e0e0e0', 'rgba(0,0,0,0.2)', 'rgb(0 0 0 / 0.4)']);
function themed(svg) {
  let out = svg.replace(/#[0-9a-f]{6}\b/gi, hex => SENTINEL[hex.toLowerCase()] ?? DERIVED[hex.toLowerCase()] ?? hex);
  for (const [from, to] of Object.entries(DERIVED)) out = out.split(from).join(to);
  out = out.replace(/\s*style="max-width:\s*([\d.]+)px;?"/, (_, w) => ` style="max-width:${Math.round(+w)}px"`);
  const left = [...new Set(out.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi) || [])].filter(c => !IGNORED.has(c.toLowerCase()));
  if (left.length) console.warn('  diagram colours not mapped:', left.join(' '));
  return out;
}

function diagramHtml(key, lang, pageStyles) {
  let svg = themed(cache[key]);
  const kind = (svg.match(/aria-roledescription="([^"]+)"/) || [, 'diagram'])[1];
  svg = svg.replace(/<style>([\s\S]*?)<\/style>/, (_, css) => {
    pageStyles.set(kind, css.split(`#dg${key}`).join(`.dg svg[data-dg="${kind}"]`));
    return '';
  });
  return svg.replace('<svg ', `<svg data-dg="${kind}" `).replace(/id="dg/g, `id="${lang}-dg`).replace(/#dg([0-9a-f]{16})/g, `#${lang}-dg$1`);
}

// ---------------------------------------------------------------- Markdown → page
function slugify(text, index) {
  const clean = text.replace(/<[^>]+>/g, '').trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '');
  return clean || `sec-${index + 1}`;
}

function renderMd(file) {
  if (!fs.existsSync(file)) return null;
  let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  src = src.replace(/<!-- md-only -->[\s\S]*?<!-- \/md-only -->\n?/g, '');
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
  const diagrams = [];
  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, opts, env, self) => {
    const t = tokens[idx];
    if (t.info.trim() !== 'mermaid') return fence(tokens, idx, opts, env, self);
    diagrams.push(t.content);
    return `<figure class="dg">@@DG${diagrams.length - 1}@@</figure>\n`;
  };
  const html = md.render(src);
  return { html, diagrams };
}

function pageRelHref(fromPage, toPage) {
  if (fromPage.slug === toPage.slug) return './';
  const prefix = fromPage.depth === 2 ? '../' : '';
  return toPage.slug === 'index' ? (fromPage.depth === 2 ? '../' : './') : `${prefix}${toPage.slug}/`;
}

function buildSidebarNav(collection, page, cfg) {
  const rootRel = page.depth === 2 ? '../../' : '../';
  const items = collection.pages.map(item => {
    const title = cfg.id === 'zh' ? item.navZh : item.navEn;
    const href = pageRelHref(page, item);
    const cur = item.slug === page.slug ? ' aria-current="page"' : '';
    return `        <li data-nav-item><a href="${href}"${cur}><i>${item.no}</i><span>${title}</span></a></li>`;
  }).join('\n');

  const label = collection.id === 'guide' ? cfg.chaptersLabel : cfg.devChaptersLabel;
  const crossLink = collection.id === 'guide'
    ? `<a class="gd-side-link" href="${rootRel}developers/"><strong>${cfg.signpostLabel}</strong><span>${cfg.signpostText}</span></a>`
    : `<a class="gd-side-link" href="${rootRel}guide/"><strong>${cfg.backGuide}</strong></a>`;

  return `  <aside class="gd-sidebar" aria-label="${label}">
    <div class="gd-side-inner">
      <div class="gd-filter-wrap">
        <input class="gd-filter" type="search" placeholder="${cfg.filterPh}" aria-label="${cfg.filterPh}" autocomplete="off">
      </div>
      <h2>${label}</h2>
      <ol class="gd-nav">
${items}
      </ol>
      ${crossLink}
    </div>
  </aside>`;
}

function buildMobileNav(collection, page, cfg) {
  const rootRel = page.depth === 2 ? '../../' : '../';
  const items = collection.pages.map(item => {
    const title = cfg.id === 'zh' ? item.navZh : item.navEn;
    const href = pageRelHref(page, item);
    const cur = item.slug === page.slug ? ' aria-current="page"' : '';
    return `      <li><a href="${href}"${cur}><i>${item.no}</i><span>${title}</span></a></li>`;
  }).join('\n');
  const cross = collection.id === 'guide'
    ? `<a class="gd-mob-cross" href="${rootRel}developers/">${cfg.signpostText}</a>`
    : `<a class="gd-mob-cross" href="${rootRel}guide/">${cfg.backGuide}</a>`;
  return `  <details class="gd-mobile-nav">
    <summary>${cfg.mobileToggle} · ${page.no} ${cfg.id === 'zh' ? page.navZh : page.navEn}</summary>
    <ol>
${items}
    </ol>
    ${cross}
  </details>`;
}

function buildPager(collection, page, cfg) {
  const idx = collection.pages.findIndex(p => p.slug === page.slug);
  const prev = idx > 0 ? collection.pages[idx - 1] : null;
  const next = idx < collection.pages.length - 1 ? collection.pages[idx + 1] : null;
  if (!prev && !next) return '';
  const prevHtml = prev
    ? `<a class="gd-pager-card prev" href="${pageRelHref(page, prev)}"><small>${cfg.prevLabel}</small><span><i>${prev.no}</i> ${cfg.id === 'zh' ? prev.navZh : prev.navEn}</span></a>`
    : '<span></span>';
  const nextHtml = next
    ? `<a class="gd-pager-card next" href="${pageRelHref(page, next)}"><small>${cfg.nextLabel}</small><span><i>${next.no}</i> ${cfg.id === 'zh' ? next.navZh : next.navEn}</span></a>`
    : '<span></span>';
  return `    <nav class="gd-pager" aria-label="Pagination">
      ${prevHtml}
      ${nextHtml}
    </nav>`;
}

function mergeLeadingEmptyCells(html) {
  return html.replace(/<tbody>([\s\S]*?)<\/tbody>/g, (_, tbody) => {
    const rowMatches = [...tbody.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/g)];
    if (!rowMatches.length) return `<tbody>${tbody}</tbody>`;
    const rows = rowMatches.map(m => ({ html: m[0], span: 1, mergedOut: false }));
    let anchor = null;
    for (const row of rows) {
      const cell = row.html.match(/^(<tr\b[^>]*>\s*)(<td\b([^>]*)>([\s\S]*?)<\/td>)/);
      if (!cell) {
        anchor = null;
        continue;
      }
      const text = cell[4].replace(/<[^>]+>/g, '').trim();
      if (!text && anchor) {
        anchor.span += 1;
        row.html = cell[1] + row.html.slice(cell[0].length);
        row.mergedOut = true;
      } else {
        anchor = row;
      }
    }
    const rebuilt = rows.map(r => {
      if (r.span <= 1) return r.html;
      return r.html.replace(/^(<tr\b[^>]*>\s*<td\b)([^>]*>)/, `$1 rowspan="${r.span}" class="gd-merged"$2`);
    }).join('\n');
    return `<tbody>\n${rebuilt}\n</tbody>`;
  });
}

function assembleArticle({ collection, page, cfg, rendered, pageStyles }) {
  const p = cfg.prefix;
  const assetPrefix = page.depth === 2 ? '../assets/' : 'assets/';
  let html = rendered.html;

  html = html.replace(/@@DG(\d+)@@/g, (_, i) => diagramHtml(keyOf(rendered.diagrams[+i]), cfg.id, pageStyles));
  html = html.replace(/<blockquote>[\s\S]*?<\/blockquote>\n?/g, q => (cfg.drop.test(q) ? '' : q));
  html = html.replace(new RegExp(`<p><img src="${CURVE}" alt="([^"]*)"\\s*/?></p>`), (_, alt) => `<figure class="curve" role="img" aria-label="${alt}"><svg aria-hidden="true"></svg></figure>`);
  html = html.replace(/<p><em>((?:(?!<\/p>)[\s\S])*?)<\/em><\/p>/g, (all, text) => (text.includes('<em>') ? all : `<p class="gd-cap">${text}</p>`));

  // Rewrite `assets/...` and `../assets/...` cleanly to match nesting depth
  if (page.depth === 2) {
    html = html.replace(/(<(?:img|source|video)\b[^>]*?\b(?:src|poster)=["'])(?:\.\.\/)?(assets\/[^"']+["'])/g, `$1../$2`);
  }
  html = html.replace(/<img (?![^>]*loading=)/g, '<img loading="lazy" decoding="async" ');
  html = mergeLeadingEmptyCells(html);
  html = html.replace(/<table>/g, '<div class="tbl"><table>').replace(/<\/table>/g, '</table></div>');
  html = html.replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" rel="noopener"');

  // Explicit <a id="x"></a> before headings
  html = html.replace(/(?:<p>)?<a id="([^"]+)"><\/a>(?:<\/p>)?\s*<(h[23])>/g, (_, id, h) => `<${h} id="${p}${id}">`);
  if (p) html = html.replace(/href="#([^"]+)"/g, `href="#${p}$1"`);

  const firstH2 = html.indexOf('<h2');
  const pre = firstH2 >= 0 ? html.slice(0, firstH2) : html;
  const body = firstH2 >= 0 ? html.slice(firstH2) : '';

  const titleMatch = pre.match(/<h1>([\s\S]*?)<\/h1>/);
  const title = titleMatch ? titleMatch[1] : (cfg.id === 'zh' ? page.navZh : page.navEn);
  const paras = [...pre.matchAll(/<p>([\s\S]*?)<\/p>/g)].slice(0, 2);
  let intro = pre.replace(/<h1>[\s\S]*?<\/h1>\n?/, '');
  paras.forEach(m => { intro = intro.replace(m[0], ''); });
  intro = intro.replace(/<blockquote>\s*<\/blockquote>\n?/g, '');
  const meta = intro.match(/<p>([^<]*(?:2026|20\d\d)[^<]*)<\/p>\n?/);
  if (meta) intro = intro.replace(meta[0], '');

  const toc = [];
  let secIdx = 0;
  const sections = body
    ? body.split(/(?=<h2(?:\s|>))/).map(part => {
        let m = part.match(/^<h2(?:\s+id="([^"]+)")?>(\d+)\.\s*([\s\S]*?)<\/h2>/);
        let id, no, text, rest;
        if (m) {
          id = m[1] || `${p}${slugify(m[3], secIdx)}`;
          no = m[2].padStart(2, '0');
          text = m[3];
          rest = part.slice(m[0].length).trim();
        } else {
          m = part.match(/^<h2(?:\s+id="([^"]+)")?>([\s\S]*?)<\/h2>/);
          if (!m) return part;
          id = m[1] || `${p}${slugify(m[2], secIdx)}`;
          no = String(secIdx + 1).padStart(2, '0');
          text = m[2];
          rest = part.slice(m[0].length).trim();
        }
        secIdx += 1;
        toc.push(`        <li><a href="#${id}"><i>${no}</i><span>${text}</span></a></li>`);
        return `    <section id="${id}">\n      <h2><span class="no">${no}</span><span class="h2-txt">${text}</span></h2>\n${rest}\n    </section>`;
      })
    : [];

  const kicker = collection.id === 'guide' ? cfg.kickerGuide : cfg.kickerDev;
  const sidebar = buildSidebarNav(collection, page, cfg);
  const mobileNav = buildMobileNav(collection, page, cfg);
  const ontoc = toc.length
    ? `  <nav class="toc gd-ontoc" aria-label="${cfg.toc}">
    <h2>${cfg.toc}</h2>
    <ol>
${toc.join('\n')}
    </ol>
  </nav>`
    : '';
  const pager = buildPager(collection, page, cfg);

  return `<article class="lg-doc gd-doc" lang="${cfg.lang}">
${sidebar}
  <header class="lg-head">
    <p class="kicker"><b></b><span>${kicker} · ${page.no}</span></p>
    <h1>${title}</h1>
    ${paras.map((m, i) => `<p class="lg-lead${i ? '' : ' gd-tag'}">${m[1]}</p>`).join('\n    ')}
    ${meta ? `<p class="lg-meta"><span>${meta[1]}</span></p>` : ''}
  </header>
${mobileNav}
${ontoc}
  <div class="lg-body">
${intro.trim() ? `    <section class="gd-intro">\n${intro.trim()}\n    </section>` : ''}
${sections.join('\n\n')}
${pager}
  </div>
</article>`;
}

// ---------------------------------------------------------------- Run build
const parsedJobs = [];
for (const collection of COLLECTIONS) {
  for (const page of collection.pages) {
    const byLang = [];
    for (const cfg of LANGS) {
      const file = path.join(collection.srcDir, `${page.slug}.${cfg.ext}`);
      const rendered = renderMd(file);
      if (!rendered) throw new Error(`Missing Markdown file: ${path.relative(root, file)}`);
      byLang.push({ cfg, rendered });
    }
    parsedJobs.push({ collection, page, byLang });
  }
}

const allDiagrams = parsedJobs.flatMap(j => j.byLang.flatMap(l => l.rendered.diagrams));
await drawDiagrams(allDiagrams);

const used = new Set(allDiagrams.map(keyOf));
fs.writeFileSync(cacheFile, JSON.stringify(Object.fromEntries(Object.keys(cache).filter(k => used.has(k)).sort().map(k => [k, cache[k]])), null, 0) + '\n');

const template = fs.readFileSync(path.join(guideDir, 'template.html'), 'utf8');

for (const { collection, page, byLang } of parsedJobs) {
  const pageStyles = new Map();
  const articles = byLang
    .map(({ cfg, rendered }) =>
      `<!-- ======================================================================== ${cfg.id === 'zh' ? '中文' : 'English'} (${collection.id}/content/${page.slug}.${cfg.ext}) -->\n` +
      assembleArticle({ collection, page, cfg, rendered, pageStyles })
    )
    .join('\n\n');

  const styles = [...pageStyles]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([kind, css]) => `/* ${kind} */ ${css}`)
    .join('\n');

  const rootRel = page.depth === 2 ? '../../' : '../';
  const canonical = `https://kinexnote.com/${page.urlPath}`;
  const guideCurrent = collection.id === 'guide' ? ' aria-current="page"' : '';

  const outHtml = template
    .replaceAll('{{ROOT}}', rootRel)
    .replaceAll('{{CANONICAL}}', canonical)
    .replaceAll('{{TITLE_ZH}}', page.titleZh)
    .replaceAll('{{TITLE_EN}}', page.titleEn)
    .replaceAll('{{DESC_ZH}}', page.descZh)
    .replaceAll('{{DESC_EN}}', page.descEn)
    .replaceAll('{{GUIDE_CURRENT}}', guideCurrent)
    .replace('<!-- @@ARTICLES@@ -->', `${styles ? `<style>/* diagrams, as Mermaid draws them (colours: guide.css) */\n${styles}\n</style>\n` : ''}${articles}`);

  const outPath = path.join(root, page.outRel);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outHtml);
  const dCount = byLang.reduce((n, l) => n + l.rendered.diagrams.length, 0);
  console.log(`${page.outRel}: ${dCount} diagrams, ${(outHtml.length / 1024).toFixed(0)} KiB`);
}
