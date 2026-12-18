# Plugin API v1.3 Complete Specification

Complete reference for plugin authors and AI coding agents: `manifest.json` rules, all 8 active runnable contribution domains (including the **v1.3 Open Media Plugin spec**), reserved manifest fields, `stdio` / `local-http` wire framing, `configSchema`, all 25 exact permission keys, and a minimal copy-pasteable plugin template.

> Applies to **Plugin API `1.3`** (backward-compatible with `1.0`, `1.1`, & `1.2` · **KineX 0.1.3+** · Package: `.kxplugin` ZIP)
> Single-file machine-dense spec for AI Coding Agents: [`/developers/llms.txt`](../llms.txt).

<a id="manifest"></a>
## 1. Manifest Structure (`manifest.json`)

Every `.kxplugin` archive must place `manifest.json` (`<= 256 KiB`) at the root. Extracted archives cap at **128 files / 32 MiB** with symlinks and `..` path traversal strictly rejected.

```json
{
  "manifestVersion": 1,
  "apiVersion": "1.3",
  "id": "com.example.my-kinex-plugin",
  "name": "My KineX Extension",
  "version": "1.0.0",
  "description": "One-sentence summary of what this plugin does",
  "author": "Developer Name",
  "license": "MIT",
  "minKinexVersion": "0.1.3",
  "platforms": ["windows", "macos"],
  "runtime": {
    "kind": "stdio",
    "command": "node",
    "args": ["${pluginDir}/adapter.mjs"],
    "timeoutMs": 15000
  },
  "contributes": {},
  "permissions": ["network.loopback", "secrets.own"],
  "allowedHosts": ["127.0.0.1", "localhost"],
  "configSchema": { "type": "object", "properties": {} }
}
```

### Strict Validation Rules

| Field | Rule |
| :--- | :--- |
| **`id`** | Regex `/^[a-z0-9][a-z0-9.-]{2,78}[a-z0-9]$/` (4–80 chars, lowercase alphanumeric, dots, hyphens) |
| **`runtime.kind`** | `"declarative"`, `"local-http"`, or `"stdio"` (`timeoutMs` clamped to `1000..25000`) |
| **Shell Prohibition** | `stdio` forbids `cmd`, `cmd.exe`, `powershell`, `pwsh`, `sh`, `bash`, `zsh`, `fish`, `wscript`, `cscript` |
| **`allowedHosts`** | Forbids `*` / `*.*`; supports exact hostnames and single-level wildcards `*.example.com` |
| **iOS Guardrail** | Plugins requesting `reader.webview.partition` or `reader.webview.bridge` must omit `"ios"` from `platforms` |

<a id="transport"></a>
## 2. Wire Framing & Config Schema (`stdio` / `local-http` / `configSchema`)

### `stdio` & `local-http` Wire Framing

1. **Request / Response**: KineX writes one JSON object to `stdin` and closes the stream (EOF), then reads `stdout`. For `local-http`, KineX sends HTTP `POST` with `Content-Type: application/json` and `X-KineX-Plugin-Api: 1.3`.
2. **Formatting & Logs**: `stdout` accepts both single-line compact JSON and pretty-printed multi-line JSON. Write debug logs to `stderr` (only surfaced on non-zero exit).
3. **Response Byte Caps**: `readAloudProviders` up to **12 MiB**, `contentImporters` & `contentExporters` up to **8 MiB**, `mediaSubtitles` up to **4 MiB**, and all other JSON queries (`searchProviders`, `lookupProviders`, `mediaSources`) up to **512 KiB**.
4. **Windows `stdin` Warning**: Child process pipes on Windows are non-blocking. **NEVER call `fs.readFileSync(0, 'utf8')`** in Node.js adapters (it fails with `EAGAIN`). Always read asynchronously:

```js
function readStdin() {
  return new Promise((resolve) => {
    let raw = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { raw += chunk; });
    process.stdin.on('end', () => resolve(raw.trim()));
  });
}
```

### `configSchema` Settings & Keychain Secrets

KineX renders a native settings form from `configSchema.properties` under **Settings → Plugins & Extensions → Configure**. Saved fields pass into every request via `req.config`, while `"format": "secret"` fields are stored in OS Keychain (`kinex.secret.plugin.<pluginId>.*`) and delivered cleanly inside `req.secrets`:

```json
{
  "type": "object",
  "properties": {
    "endpointUrl": {
      "type": "string",
      "title": "Local Endpoint URL",
      "description": "HTTP address for your local helper daemon",
      "default": "http://127.0.0.1:8765/lookup",
      "placeholder": "http://127.0.0.1:8765/lookup",
      "format": "url",
      "section": "Connection",
      "advanced": false
    },
    "outputFormat": {
      "type": "string",
      "title": "Default Format",
      "enum": ["obsidian", "anki"],
      "enumLabels": { "obsidian": "Obsidian Markdown", "anki": "Anki TSV" },
      "default": "obsidian"
    },
    "apiToken": {
      "type": "string",
      "title": "API Token",
      "format": "secret",
      "description": "Encrypted in your OS Keychain"
    }
  }
}
```

<a id="contributions"></a>
## 3. Eight Active Contribution Domains & Reserved Fields

| Field | API | Required Permission | Where It Appears in KineX UI |
| :--- | :---: | :--- | :--- |
| `themes` | v1.0 / **v1.2** | `ui.theme` | Top-bar **ThemeQuickMenu** & **Settings → Appearance** |
| `readAloudProviders` | **v1.2** | `readaloud.provider.register` | Reader top-bar **Read-Aloud Engine** & voice selector |
| `contentExporters` | **v1.2** | `content.export` | Sidebar **Notes** tab **Export** button & **Flashcard Management** toolbar **Export** button |
| `contentImporters` | v1.0 / **v1.2** | `content.import` | Material Sidebar **`+` Import** menu |
| `lookupProviders` | **v1.2** | `reader.lookup.register` | Reader selection popup **Look Up** action (inline card with provider switcher + Web Dictionary button) |
| `searchProviders` | v1.1 | `ai.search.register` | **AI Chat** multi-track web search |
| `mediaSources` | v1.1 / **v1.3** | `media.source.register` | Open/private media URL resolver, cover art, isolated auth session, quality & entitlement negotiation, companion playback |
| `mediaSubtitles` | v1.1 / **v1.3** | `media.subtitles.register` | Media Player Companion Sidebar (**Subtitles**) one-click external subtitle lookup & local transcription |

> **Other & Reserved Manifest Fields**:
> - `oauth` (`auth.oauth`): Configures standard OAuth 2.0 + PKCE browser login returning to `kinex://plugin-auth/<pluginId>`.
> - `pricingSources` (`ai.pricing.register`), `relayEndpoints` (`ai.relay.register`), and `studyPresets` (`ai.study.preset`) are **reserved manifest fields** (validated and stored in registry; no host UI integration in this release).

<a id="v12-schemas"></a>
## 4. Complete Schemas for All 8 Active Domains

### A. Dual-Mode Declarative Themes (`themes` · v1.2)

> CSS variables must match `--[a-z0-9-]+`; values reject `[;{}`<>]`, `url(...)`, `expression(...)`, and `@import`.

`lightCssVars` compiles onto `html body.light-theme, html body .light-theme, html[data-kinex-light] body.light-theme, html[data-kinex-light] .kinex-app-engine.light-theme` and `darkCssVars` onto matching `.dark-theme` selectors, while `--kinex-paper-bg` drives the default reader background tint:

```json
{
  "manifestVersion": 1,
  "apiVersion": "1.2",
  "id": "com.kinex.example.warm-paper-theme",
  "name": "Warm Study Paper Theme",
  "version": "1.2.0",
  "platforms": ["windows", "macos", "android", "ios"],
  "runtime": { "kind": "declarative" },
  "permissions": ["ui.theme"],
  "contributes": {
    "themes": [
      {
        "id": "warm-study-paper",
        "title": "Warm Study Paper",
        "appearance": "both",
        "previewSwatches": ["#efe5cf", "#9a5b25", "#241e18", "#e0a458"],
        "cssVars": { "--color-accent": "#9a5b25" },
        "lightCssVars": { "--bg-main": "#efe5cf", "--bg-panel": "#f7f0df", "--text-main": "#33271a", "--kinex-paper-bg": "#f5edd9" },
        "darkCssVars": { "--bg-main": "#241e18", "--bg-panel": "#2d251e", "--text-main": "#f3e8d8", "--kinex-paper-bg": "#2a221b" }
      }
    ]
  }
}
```

### B. Read-Aloud / TTS Provider (`readAloudProviders` · v1.2)

- `openai-speech-http`: Host directly `POST`s `{ model, input, voice, speed, response_format: "mp3" }` to `endpointUrl`.
- `stdio-json` / `local-http-json`: Handles `kinex.read-aloud-request.v1` (`action: "listVoices" | "synthesize"`) and returns `kinex.read-aloud-response.v1` (`<= 12 MiB`):

```json
// Request
{
  "schemaVersion": "kinex.read-aloud-request.v1",
  "requestId": "tts_m1abc",
  "providerId": "local-tts",
  "action": "synthesize",
  "text": "KineX pairs deep reading with spaced repetition.",
  "voice": "af_heart",
  "rate": 1.0,
  "pitch": 1.0,
  "format": "wav",
  "privacyLockEnabled": false,
  "config": { "defaultVoice": "af_heart" },
  "secrets": {}
}

// Response
{
  "schemaVersion": "kinex.read-aloud-response.v1",
  "ok": true,
  "voices": [{ "id": "af_heart", "name": "Heart (Natural)", "locale": "en-US", "offline": true }],
  "audioBase64": "<RIFF WAVE / MP3 base64>",
  "mimeType": "audio/wav",
  "durationMs": 920
}
```

### C. Note & Flashcard Exporters (`contentExporters` · v1.2)

```json
// Request
{
  "schemaVersion": "kinex.content-exporter-request.v1",
  "requestId": "exp_123",
  "exporterId": "obsidian-callout",
  "scope": "notes",
  "themeTitle": "Cognitive Science",
  "materialTitle": "Thinking Fast",
  "items": [{ "id": "n1", "title": "System 1", "text": "Fast automatic heuristics", "note": "Compare with System 2", "anchorLabel": "p.24", "tags": ["highlight"] }],
  "config": {}
}

// Response (<= 8 MiB; returns contentText or contentBase64)
{
  "schemaVersion": "kinex.content-exporter-response.v1",
  "ok": true,
  "fileName": "Thinking-Fast-obsidian.md",
  "mimeType": "text/markdown; charset=utf-8",
  "contentText": "---\ntitle: \"Thinking Fast\"\n---\n\n> [!quote] (p.24)\n> Fast automatic heuristics\n",
  "itemCount": 1
}
```

### D. Structured Content Importers (`contentImporters` · v1.2)

```json
// Request (inputKind: "url" | "file" | "text")
{ "schemaVersion": "kinex.content-importer-request.v1", "requestId": "imp_1", "importerId": "podcast-shownotes", "inputKind": "url", "source": "https://feeds.transistor.fm/show", "privacyLockEnabled": false, "config": {}, "secrets": {} }

// Response (<= 8 MiB, max 50 items)
{
  "schemaVersion": "kinex.content-importer-response.v1",
  "ok": true,
  "items": [{ "title": "Episode 1", "format": "markdown", "content": "# Notes...", "canonicalUrl": "https://feeds.transistor.fm/ep1", "folderPath": ["Podcasts"] }]
}
```

### E. Selection Lookup (`lookupProviders` · v1.2)

```json
// Request
{ "schemaVersion": "kinex.lookup-request.v1", "requestId": "lkp_1", "providerId": "term-glossary", "term": "spaced repetition", "contextSentence": "Spaced repetition improves retention.", "config": {}, "secrets": {} }

// Response (<= 512 KiB; HTML stripped, sourceUrl verified against allowedHosts)
{
  "schemaVersion": "kinex.lookup-response.v1",
  "ok": true,
  "headword": "Spaced Repetition",
  "phonetic": "/speɪst ˌrepɪˈtɪʃən/",
  "entries": [{ "partOfSpeech": "noun", "definition": "Reviewing intervals adapted to memory stability.", "examples": ["FSRS schedules cards at optimal intervals."] }]
}
```

### F. AI Chat Web Search (`searchProviders` · v1.1)

```json
// Request
{ "schemaVersion": "kinex.search-request.v1", "requestId": "src_1", "providerId": "searxng", "query": "FSRS algorithm", "maxResults": 6, "privacyLockEnabled": false, "config": {}, "secrets": {} }

// Response
{
  "schemaVersion": "kinex.search-response.v1",
  "ok": true,
  "results": [{ "title": "FSRS Paper", "url": "https://arxiv.org/abs/2401.00001", "snippet": "Empirical comparison...", "publishedAt": "2026-01-15" }]
}
```

### G. Open Media Sources (`mediaSources` · v1.3)

Plugin API `1.3` upgrades media connectors into the **Open Media Plugin Specification**, decoupling playback transport, cover art resolution, isolated session state, quality switching, entitlement negotiation, and subtitle track discovery into user-installed plugins while keeping the KineX host on an official compliance baseline.

- **Request Actions (`action`)**: `"resolveMetadata"` (title, cover, duration, qualities, subtitle tracks), `"resolvePlayback"` (active transport, optionally passing `preferredQualityId`), `"checkAuth"` (probe isolated session or OAuth entitlement state), `"logout"` (sign out and clear plugin session).
- **Response Fields (`kinex.media-source.v1` · cap `<= 512 KiB`)**:
  - `playback`: `stream` (`streamUrl` + `mimeType` + optional `headers`), `embed-iframe` (`embedUrl`), or `webview-page` (`pageUrl` + `partitionScope: "plugin-isolated"` + optional `bridgeProfile`: `"standard-media-v1"` / `"standard-media-v2"` / `"none"`; requires `reader.webview.partition` / `reader.webview.bridge` and must omit `"ios"` from `platforms`).
  - `auth` (optional): `status` (`"anonymous"` / `"logged-in"` / `"vip-entitled"` / `"expired"`), `displayName` (`<= 64`), `tierLabel` (`<= 48`), `loginUrl` (must be `https:` and match `allowedHosts`).
  - `qualities` (max `16`): `{ id (<=32), label (<=48), entitlement: "free" | "login-required" | "paid-or-vip", active? }`; switching quality re-queries `resolvePlayback` with `preferredQualityId`.
  - `subtitleTracks` (max `32`): `{ id (<=48), lang (<=24), label (<=64), source: "official" | "auto-generated" | "community" }`; surfaced in the player's **288px Companion Sidebar (Subtitles tab)**.
  - `entitlementRequired` (optional): `"none"` / `"login"` / `"paid-or-vip"`.
- **Compliance & Security Guardrails**: Every returned `coverUrl`, `streamUrl`, `embedUrl`, `pageUrl`, and `auth.loginUrl` must match declared `allowedHosts` (`auth.loginUrl` requires `https:`); `webview-page` runs inside an isolated plugin partition (auto-wiped on plugin uninstall), or authenticates via standard OAuth 2.0 + PKCE.

#### LAN Private Media Example (v1.1 Compatible)

```json
// Request (action: "resolveMetadata" | "resolvePlayback")
{ "schemaVersion": "kinex.media-source-request.v1", "requestId": "med_1", "action": "resolvePlayback", "sourceId": "jellyfin-lan", "url": "http://127.0.0.1:8096/web/index.html#!/details?id=demo", "privacyLockEnabled": false, "config": {}, "secrets": {} }

// Response
{
  "schemaVersion": "kinex.media-source.v1",
  "ok": true,
  "title": "Lecture 04",
  "mediaType": "video",
  "durationSec": 1840,
  "playback": { "kind": "stream", "streamUrl": "http://127.0.0.1:8096/Videos/demo/stream.mp4?static=true", "mimeType": "video/mp4" }
}
```

### H. External Subtitles & Companion Sidebar (`mediaSubtitles` / `oauth` · v1.1 / v1.3)

Plugins declaring `media.subtitles.register` surface directly inside the online video player's **288px Companion Sidebar (Subtitles tab)** for one-click `url-lookup`, `local-transcribe`, or `file-import`:

```json
// Request
{ "schemaVersion": "kinex.media-subtitles-request.v1", "requestId": "sub_1", "providerId": "local-whisper-http", "mode": "local-transcribe", "mediaPathOrUrl": "C:\\Videos\\lesson1.mp4", "language": "en", "config": {}, "secrets": {} }

// Response (<= 4 MiB)
{ "schemaVersion": "kinex.media-subtitles.v1", "ok": true, "language": "en", "cues": [{ "startMs": 200, "endMs": 2400, "text": "Welcome to active recall." }] }
```

<a id="boundary"></a>
## 5. Execution Boundary & Data Access

- **Out-of-process model**: `.kxplugin` scripts run as isolated child processes (`stdio`) or local HTTP servers — there is NO `kinex.storage` or `kinex.inbox` global injected inside `adapter.mjs`.
- **Settings & Keychain**: User configuration arrives on every request in `req.config`, and encrypted secrets arrive in `req.secrets` (from `kinex.secret.plugin.<pluginId>.*` in OS Keychain).
- **Reading/writing workspace content**: Use the built-in [Local MCP Server](../mcp/) at `http://127.0.0.1:45129/mcp` to read highlights, materials, or propose flashcards/study packs into AI Inbox.

<a id="permissions"></a>
## 6. Complete 25-Permission Catalog

| Group | Exact Permission Strings | Granted Scope |
| :--- | :--- | :--- |
| **AI & Study (7)** | `ai.provider.register`, `ai.quota.register`, `ai.usage.read`, `ai.pricing.register`, `ai.relay.register`, `ai.study.preset`, `ai.search.register` | Custom models, quota display, usage reads, pricing, LAN relays, presets, search |
| **Media, TTS & Reader (6)** | `media.source.register`, `media.subtitles.register`, `readaloud.provider.register`, `reader.lookup.register`, `reader.webview.partition`, `reader.webview.bridge` | Media resolvers, external subtitles, Read-Aloud TTS, lookup dictionaries, isolated webviews |
| **Content & Workspace (4)** | `content.import`, `content.export`, `workspace.read`, `workspace.propose` | Material import, note/card export, scoped reads, AI Inbox proposals |
| **System & Security (8)** | `auth.oauth`, `network.loopback`, `network.internet`, `process.external`, `secrets.own`, `storage.own`, `ui.slots`, `ui.theme` | PKCE OAuth, loopback/LAN HTTP, declared internet hosts, `stdio` spawn, keychain, storage, UI slots, CSS themes |

<a id="template"></a>
## 7. Copy-Pasteable Minimal Runnable Plugin Template

**`manifest.json`**

```json
{
  "manifestVersion": 1,
  "apiVersion": "1.2",
  "id": "com.example.hello-lookup",
  "name": "Minimal Lookup Example",
  "version": "1.0.0",
  "description": "Reads async stdin and answers selection lookup requests",
  "platforms": ["windows", "macos"],
  "runtime": { "kind": "stdio", "command": "node", "args": ["${pluginDir}/adapter.mjs"], "timeoutMs": 8000 },
  "contributes": { "lookupProviders": [{ "id": "hello-dict", "title": "Hello Dictionary", "languages": ["en", "zh"] }] },
  "permissions": ["reader.lookup.register", "process.external"]
}
```

**`adapter.mjs`**

```js
function readStdin() {
  return new Promise((resolve) => {
    let raw = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { raw += chunk; });
    process.stdin.on('end', () => resolve(raw.trim()));
  });
}

async function main() {
  const raw = await readStdin();
  const req = raw ? JSON.parse(raw) : {};
  const term = String(req?.term || '').trim();
  process.stdout.write(`${JSON.stringify({
    schemaVersion: 'kinex.lookup-response.v1',
    ok: true,
    headword: term,
    entries: [{ partOfSpeech: 'note', definition: `Received lookup term: ${term}` }],
  })}\n`);
}

main().catch((err) => {
  process.stdout.write(`${JSON.stringify({ schemaVersion: 'kinex.lookup-response.v1', ok: false, headword: '', entries: [], error: String(err?.message || err) })}\n`);
});
```

### Local CLI Smoke Test

```bash
'{"schemaVersion":"kinex.lookup-request.v1","requestId":"t1","providerId":"hello-dict","term":"epistemic","config":{}}' | node adapter.mjs
```

> You can also download [`term-dictionary-lookup.kxplugin`](../plugins/term-dictionary-lookup.kxplugin) or [`local-tts-bridge.kxplugin`](../plugins/local-tts-bridge.kxplugin), rename it to `.zip`, and extract its full source.
