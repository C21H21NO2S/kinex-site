# Plugins & Open Ecosystem

Extend KineX themes, Read-Aloud TTS voices, selection lookup dictionaries, scholarly search, open/private media playback and external subtitles, note/flashcard exporters, structured importers, and MCP assistant workflows using **Plugin API v1.3** and the **Local MCP Server** under strict least-privilege sandboxing.

> Built for **KineX 0.1.3+** (Plugin API `1.3` · Streamable HTTP MCP · `23` built-in tools)

<div class="gd-cards">
  <a class="gd-card" href="plugin-api/">
    <small>API · 02</small>
    <strong>Plugin API v1.3 Specification</strong>
    <span>Complete <code>manifest.json</code> contract, 8 active contribution domains (including Open Media Plugin v1.3), 25 permission keys, exact JSON schemas, and runnable templates.</span>
  </a>
  <a class="gd-card" href="mcp/">
    <small>MCP · 03</small>
    <strong>Local MCP Server & Study Workflows</strong>
    <span>Connect 11 one-click assistants plus TRAE/Zed/Cherry Studio via <code>127.0.0.1:45129/mcp</code>, 23 tools, theme digest exports, and study packs.</span>
  </a>
  <a class="gd-card" href="llms.txt">
    <small>AI READY</small>
    <strong>llms.txt (Single-File Agent Spec)</strong>
    <span>Machine-readable spec designed for Claude Code, Codex CLI, Cursor, and TRAE to generate valid <code>.kxplugin</code> bundles on the first try.</span>
  </a>
</div>

<a id="overview"></a>
## 1. Architecture & Extensibility Overview

KineX provides two complementary extension layers designed around explicit permission prompts, local sandboxing, and non-destructive editing:

| Layer | Best For | Trust & Execution Boundary | Supported Platforms |
| :--- | :--- | :--- | :--- |
| **Plugin System<br/>Plugin API v1.3** | Light/dark themes, Read-Aloud TTS bridges, selection dictionaries, scholarly search, open/private media playback & external subtitles, note/flashcard exporters, and structured importers | `declarative` JSON, loopback/LAN `local-http`, or shell-free `stdio` child processes scoped by `permissions`, `allowedHosts`, response sanitizers, and circuit breakers | **Desktop**: full `stdio`, `local-http`, and declarative<br/>**Mobile / Web**: declarative themes & compliant HTTP specs |
| **Local MCP Server<br/>Streamable HTTP** | Connecting **Cursor, Claude Code, Codex, TRAE**, etc. to read passages, export structured theme digests, draft flashcards/whiteboards/roadmaps, or propose curated study packs | Loopback-only (`127.0.0.1:45129/mcp`) with OS keychain Bearer Tokens and Host/Origin guards; proposals review inside **AI Inbox** with `Ctrl+Z` undo | Windows / macOS (mobile clients connect via LAN AI Relay) |

### Where Installed Plugins Appear & Self-Test Verification

Every active contribution domain is wired directly into KineX's UI and supports one-click verification via the **Self-Test** button in **Settings → Plugins & Extensions**:

| Domain | Manifest Field | Where It Appears in KineX | Typical Use Case & Self-Test |
| :--- | :--- | :--- | :--- |
| **Dual-Mode Themes** *(v1.2)* | `contributes.themes` | Top-bar **ThemeQuickMenu** & **Settings → Appearance** | **Self-Test** validates CSS tokens; overrides canvas, panels, and reader paper tint (`lightCssVars` / `darkCssVars`) |
| **Read-Aloud TTS** *(v1.2)* | `contributes.readAloudProviders` | Reader top-bar **Read-Aloud Engine** selector & voice preview | **Self-Test** calls `listVoices`; integrates Edge-TTS, Kokoro, GPT-SoVITS, or OpenAI `/v1/audio/speech` |
| **Note & Card Exporters** *(v1.2)* | `contributes.contentExporters` | 1. Sidebar **Notes** tab top-right **Export** button<br/>2. **Flashcard Management** toolbar **Export** icon | **Self-Test** formats a sample item and previews file output; Obsidian Callout `.md`, Anki `.tsv` |
| **Structured Importers** *(v1.2)* | `contributes.contentImporters` | Material sidebar **`+` Import** menu (adds one item per enabled importer) | **Self-Test** runs a sample parse check; podcast Show Notes, RSS feeds, structured notes |
| **Selection Lookup** *(v1.2)* | `contributes.lookupProviders` | Reader text-selection toolbar **Look Up** icon (shows inline card with switcher + **Web Dictionary** fallback) | **Self-Test** queries `"spaced repetition"`; built-in glossaries or local MDX/GoldenDict HTTP services |
| **AI Chat Web Search** | `contributes.searchProviders` | **AI Chat** multi-track search (respects Privacy Lock LAN-only filtering) | Enable switch then click **Self-Test**; SearXNG, arXiv, Semantic Scholar |
| **Open Media & Subtitles** *(v1.3)* | `mediaSources` / `mediaSubtitles` | Media URL cover & playback resolver, isolated auth/quality/entitlement negotiation, and Companion Sidebar (**Subtitles**) | **Self-Test** checks metadata/cue resolution; open media connectors, Jellyfin/Emby libraries, local Whisper.cpp |
| **OAuth & Reserved Fields** | `oauth` / other fields | `oauth` handles `kinex://plugin-auth/<pluginId>` PKCE callbacks | `pricingSources`, `relayEndpoints`, and `studyPresets` are currently reserved manifest fields (see API spec) |

> Note: Encrypted `.kxa` answer vaults, host credentials, and core sync pipelines remain strictly isolated inside KineX.

```mermaid
flowchart TB
  PluginPkg[".kxplugin Bundle<br/>8 Active Domains · Least Privilege"]
  DesktopAgent["Desktop Assistants & IDEs<br/>11 One-Click + TRAE / Zed"]
  Validator["Host Validation Gateway<br/>No Shell · No CSS Injection"]
  McpSrv["Local MCP Server<br/>127.0.0.1:45129 · 23 Tools"]
  Inbox["AI Inbox<br/>Anchor Check · Ctrl+Z Undo"]

  PluginPkg -->|"Plugin API v1.2"| Validator
  DesktopAgent <-->|"Streamable HTTP<br/>Bearer Token"| McpSrv
  McpSrv -->|"Study Packs / Proposals"| Inbox
```

<a id="quickstart"></a>
## 2. Quick Start: Install Extensions or Build Your Own

![Install, review permissions, and enable extensions under Settings -> Plugins & Extensions](assets/en/dev01-plugins-settings.webp)

### Installing Verified `.kxplugin` Packages

1. Download any `.kxplugin` archive from the table below;
2. Open **Settings → Plugins & Extensions** in KineX and drag the `.kxplugin` file into the drop zone (or click **Browse**);
3. Review the permission checklist, confirm trust, toggle the extension on, and click **Self-Test** to verify live output right inside Settings.

### Local Hot-Loading & Packaging Your Own

1. Expand **Advanced · Developer Local Debugging** at the bottom of **Settings → Plugins & Extensions** and point it to your source folder containing `manifest.json`;
2. Point your AI coding assistant to [`/developers/llms.txt`](llms.txt) for exact v1.3 schemas;
3. Zip the root folder containing `manifest.json` as a `.kxplugin` archive:

```bash
# macOS / Linux
cd my-plugin && zip -r ../my-plugin.kxplugin manifest.json *.mjs

# Windows PowerShell
Compress-Archive -Path ./my-plugin/* -DestinationPath ./my-plugin.zip -Force
Move-Item ./my-plugin.zip ./my-plugin.kxplugin -Force
```

<a id="official-examples"></a>
## 3. Eight Ready-to-Install Extensions

Every package below has passed spawned subprocess integration testing and response validation:

| Extension | API | Primary Capability | Platforms | Download |
| :--- | :---: | :--- | :---: | :--- |
| **Warm Study Paper Theme v1.2.0** | v1.2 | `themes` (parchment light + warm sepia dark skin across canvas, panels, modals, and paper) | All platforms | [warm-study-paper-theme.kxplugin](plugins/warm-study-paper-theme.kxplugin) |
| **Local Read-Aloud Bridge (TTS)** | v1.2 | `readAloudProviders` (connects Kokoro / GPT-SoVITS / Edge-TTS / OpenAI `/v1/audio/speech` into Read-Aloud) | Win / macOS | [local-tts-bridge.kxplugin](plugins/local-tts-bridge.kxplugin) |
| **Anki / Obsidian Notes Exporter** | v1.2 | `contentExporters` (exports highlights, notes & FSRS cards as Obsidian Callout `.md` or Anki `.tsv`) | Win / macOS | [anki-obsidian-exporter.kxplugin](plugins/anki-obsidian-exporter.kxplugin) |
| **Term Dictionary & Lookup** *(New)* | v1.2 | `lookupProviders` (built-in cognitive science & study glossary plus optional local MDX/GoldenDict HTTP bridge) | Win / macOS | [term-dictionary-lookup.kxplugin](plugins/term-dictionary-lookup.kxplugin) |
| **Podcast RSS Importer** *(v1.1.0)* | v1.2 | `mediaSources` + `contentImporters` (resolves public podcast RSS audio and imports Show Notes from URL or XML) | Win / macOS | [podcast-rss-learner.kxplugin](plugins/podcast-rss-learner.kxplugin) |
| **Self-Hosted SearXNG / arXiv Search** | v1.1 | `searchProviders` (private academic web search with grounded source links in AI Chat) | Win / macOS | [searxng-academic-search.kxplugin](plugins/searxng-academic-search.kxplugin) |
| **Offline Subtitle Generator** | v1.1 | `mediaSubtitles` (local Whisper.cpp external timestamped subtitles without touching videos) | Win / macOS | [local-whisper-subtitles.kxplugin](plugins/local-whisper-subtitles.kxplugin) |
| **Private Media Connector** | v1.1 | `mediaSources` (LAN Jellyfin/Emby lecture cards and native playback) | Win / macOS | [jellyfin-private-media.kxplugin](plugins/jellyfin-private-media.kxplugin) |

<a id="security"></a>
## 4. Security Boundaries & Guardrails

- **Strict Validation & Response Sanitizing**: Plugin outputs enforce hard byte limits (`512 KiB`–`12 MiB`, accepting single-line or pretty-printed JSON), strip HTML tags, reject CSS `url()`/`expression()`/`@import` values, and require URLs to match declared `allowedHosts`.
- **Shell-Free Execution**: `stdio` plugins cannot invoke `cmd`, `powershell`, `bash`, or `sh`; only direct executables (e.g., `node`, `python`, or compiled binaries) launch without a shell.
- **Anti-Spoiler Vault & Keychain Isolation**: Encrypted `.kxa` quiz vaults and host keychain credentials stay unreachable; plugins receive only their own `kinex.secret.plugin.<id>.*` secrets via `req.secrets`.
- **Automatic Circuit Breaker**: Three consecutive errors pause the failing extension with diagnostic details so UI responsiveness and 120Hz stylus inking are never impacted.
