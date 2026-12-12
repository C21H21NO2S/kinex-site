// A660 (A648 §15.7): kinexnote.com/download/ — the newest published version for Windows and Android from
// api.kinexnote.com (installers on dl.kinexnote.com), the mirror for mainland China and the SHA-256 of each file.
(function () {
  const root = document.documentElement;
  const API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://127.0.0.1:8787' : 'https://api.kinexnote.com';
  const en = () => root.dataset.lang === 'en';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const size = bytes => (bytes ? `${(bytes / 1048576).toFixed(1)} MB` : '');
  const date = ms => new Date(ms + 8 * 3_600_000).toISOString().slice(0, 10);
  let data = null, failed = false;

  function render() {
    const box = document.getElementById('downloads');
    if (failed) { box.innerHTML = `<p class="offline">${en() ? 'Can’t connect right now — please try again later.' : '暂时连不上，稍后再看。'}</p>`; return; }
    if (!data) return;
    const latest = data.releases[0];
    const files = latest?.downloads;
    if (!latest || !files || (!files.windows && !files.android && !files.macos)) {
      box.innerHTML = `<p class="dl-note">${en() ? 'The beta installers are being prepared and will appear here once published. What is being worked on: <a class="inline-link" href="../updates/">Updates</a>.' : '内测安装包正在准备，发布后就在这里下载。正在做什么，可以在<a class="inline-link" href="../updates/">动态</a>里看。'}</p>`;
      return;
    }
    const sharedMirrors = new Set([...document.querySelectorAll('[data-download-mirror]')].map(link => link.href));
    const card = (name, file, kind, needs) => `<article class="dl-card">
      <h2>${name}</h2>
      <div class="meta"><span>KineX ${esc(latest.version)}</span><span class="dot"></span><span>${date(latest.releasedAt)}</span><span class="dot"></span><span>${size(file.size)}</span></div>
      <p class="fine">${needs}</p>
      <div class="row-b"><a class="btn" href="${esc(file.url)}">${en() ? `Download ${kind}` : `下载${kind}`}</a>${files.mirror && !sharedMirrors.has(files.mirror) ? `<a class="btn ghost" href="${esc(files.mirror)}" rel="noopener">${en() ? 'Mirror (China)' : '国内备用'}</a>` : ''}</div>
      <div class="hash"><span>SHA-256</span><code>${esc(file.sha256)}</code></div>
    </article>`;
    box.innerHTML = `<div class="dl-grid">
      ${files.windows ? card('Windows', files.windows, en() ? 'installer (.exe)' : '安装包（.exe）', en() ? 'Windows 10 or 11 (64-bit) with in-app one-click updates.' : 'Windows 10 / 11（64 位），安装后支持应用内一键更新。') : ''}
      ${files.macos ? card('macOS', files.macos, en() ? 'installer (.dmg)' : '安装包（.dmg）', en() ? 'macOS 13+ (Apple Silicon). See the first-launch note below.' : 'macOS 13 及以上（Apple Silicon），首次打开见下方提示。') : ''}
      ${files.android ? card('Android', files.android, en() ? 'APK' : '安装包（.apk）', en() ? 'Android 7.0+ (ARM64). Allow browser installs on first install.' : 'Android 7.0 及以上（ARM64），首次安装需允许浏览器安装。') : ''}
    </div>
    <p class="dl-note">${en() ? `What’s new in ${esc(latest.version)}: <a class="inline-link" href="../updates/#changelog">the changelog</a>. The checksum lets you confirm the file is the one we published.` : `${esc(latest.version)} 更新了什么：见<a class="inline-link" href="../updates/#changelog">更新日志</a>。校验值可以用来确认下载的文件和我们发布的一致。`}</p>`;
  }

  fetch(`${API}/v1/releases`).then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then(body => { data = body; render(); }).catch(() => { failed = true; render(); });
  new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['data-lang'] });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy-cmd]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy-cmd') || '';
    if (!text) return;
    const ok = await copyText(text);
    if (!ok) return;
    btn.dataset.copied = 'true';
    btn.title = en() ? 'Copied' : '已复制';
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      delete btn.dataset.copied;
      btn.title = en() ? 'Copy command' : '复制命令';
    }, 1800);
  });
})();
