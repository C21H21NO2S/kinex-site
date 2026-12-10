# AI Study, Chat & Learning Path

Embed AI directly into reading and active recall: source-grounded citations, `.kxa` encrypted anti-spoiler quizzes, 2-host Audio Overviews, Cross-Material Mastery Graphs, 3-track Web Chat, DAG Roadmaps, Local MCP, LAN AI Relay, and billing analytics.

> `0.1.0-beta.8` upgrades the AI workspace with flexible channel routing (BYOK API keys, local Ollama/vLLM, plugins, and Local MCP), calibrated token/cost tracking, and mobile LAN AI Relay. The AI workspace (BYOK, local models, AI Study, Chat, Roadmap, Local MCP, and LAN Relay) and extension plugins are **subscription features** (open during the active beta period).

<div class="gd-callout info">
  <strong>Note on AI Translation in 0.1.0-beta.8</strong>
  <span>KineX is currently re-architecting the <strong>AI Translation</strong> engine and side-by-side bilingual reader UX. Translation UI entries are temporarily hidden in this release until the rework is ready.</span>
</div>

<a id="ai-study"></a>
## 1. AI Study: Companion, Anti-Spoiler Quiz, 5 Summaries & Thematic Reading

![AI Study panel showing cascade model picker, Push to MCP button, Companion Guide, and Self-Test quiz](assets/en/p22-ai-study.webp)

*Open **AI Study** from the top header (on mobile reader views, **1-finger / 2-finger swipe left to open and swipe right to close**, or tap the scrim) and switch between docked sidebar, floating mini-window, or detached OS window (shows a **Return to Roadmap** bar when launched from a Learning Path node). Press `Enter` to submit directly in In-Text Q&A, Thematic Reading, and Push to MCP inputs.*

- **Scope, Chapter Lock & Joint Runs**: Toggle **`This Chapter / Whole Book`** and **`Follow Reading / Locked`** in the header. Run single-read combos (**Guide + Quiz** or **Summary + Guide + Quiz**) to share one document read and cut token usage.

| Main Tab | Key Capabilities |
| :--- | :--- |
| **Companion (Guide · Self-Test · Q&A)** | **Guide**: Focus points, pitfalls, and framework cards with clickable `[n]` reader citations.<br/>**Self-Test**: **L1 Concept / L2 Logic / L3 Transfer** questions across **Starter / Standard / Deep** difficulty (Starter skips L3). Switching questions auto-saves drafts as `paused`; multi-round Socratic grading provides weighted rubrics, Round-2 binary scaffolds, Round-3 cloze scaffolds, progressive hints, Compact mode, and cleanup tools. Unrevealed keys stay encrypted in **`.kxa` anti-spoiler vaults** (physically blocked from whiteboard push until unlocked).<br/>**In-Text Q&A**: 3 toggles—**Learning Guide Mode**, **Allow Background Knowledge**, and **Spoiler-Free Reading Progress Mode** (physically truncates unread chapters before sending). |
| **Summary (5 Formats + Audio Overview)** | Choose **Hierarchical Outline (with inline Mindmap toggle)**, **Briefing**, **FAQ** (1-click export to FSRS), **Timeline**, and **Audio Overview**. **Audio Overview** reuses existing summaries (~85%–95% fewer tokens) for a 2-speaker podcast dialogue (`0.8×–1.5×` speed, chapter chips, and **Interrupt to Ask**). |
| **Thematic Reading & Mastery Graph** | Synthesizes across selected docs & transcripts into **Consensus / Conflict / Complement / Evolution** claims (honestly listing unmentioned sources). Built-in **Cross-Material Mastery Graph** scans public verdicts (never decrypts `.kxa`) to surface weak (`<60%`), developing, mastered, and due-for-retest concepts—push up to **16 weak concepts to FSRS** or project to the board. |
| **AI Chapters** | Generates non-invasive 2-level external chapters for untitled PDFs, scans, TXTs, or long lectures (**0 bytes altered, always 0.00 study points / free**). |

<details class="gd-fold">
<summary>Expand: Anti-Cheat Guard, Study Points Economy & Version History</summary>
<div class="gd-fold-body">

- **Anti-Cheat & Isolation**: Verbatim copy-paste replies (5-gram overlap `≥65%`) are blocked locally at zero token cost. Learner submissions are wrapped against prompt injection, and `.kxa` vaults remain isolated from MCP and exports.
- **Study Points Economy** (`1.00 pt` = 25 min focused study; overdraft floor `-3.00 pts`):
  - **External Chapters**: Free (`0.00 pts`).
  - **Summaries**: Tiered `-1.00` to `-3.00 pts` (`~1/3` rate for media; bidirectional chapter/book dedup); **Thematic Reading** refunds `0` if evidence is insufficient, else `0.08–0.25 pts`.
  - **Quiz Rewards**: Passing (`≥60` / `≥75` / `≥90`) awards `+0.04` to `+0.12 pts` (daily cap = `min(2.50, 50% of today's non-AI points)`).
  - **Peek Policy**: Peeking before **`3` genuine attempts** costs `-0.20 pts` and forfeits rewards for that question; peeking after `≥3` attempts is free and starts a **24h delayed retest unlock** (`≥85` restores rewards).
- **Study Version History**: Tracks up to **12 versions per key** (plus pinned snapshots) across Composite and Single-Module histories with side-by-side preview and right-click cherry-picking; press `Enter` to save/rename and `Esc` to cancel or close.

</div></details>

<a id="ai-chat"></a>
## 2. AI Chat: Global Launcher, 4 Personas, 3-Track Search & Citation Rebinding

![AI Chat workspace with pinnable history sidebar, pinned source chip, and grounded citations](assets/en/p23-ai-chat.webp)

*Launch AI Chat inside any theme or globally from Home (`Ctrl+Shift+L`) as a docked sidebar, floating window, or detached OS window.*

- **4 Personas**: `Standard`, `Concise`, `Socratic Tutor`, and `Roadmap Mentor`.
- **Drag-to-Attach & Context Hygiene**: Drop theme materials or local files (50+ text/code formats + PDF/EPUB/HTML/MOBI/AZW3/FB2, up to 80,000 chars/attachment). Distinguish **Context Packs**, **Pinned (multi-turn)**, and **This Turn** chips; leverages **L0–L4 prompt caching** and manual **History Compression Checkpoints** (at `≥4` messages).
- **3-Track Neutral Web Search** (configured via **Web Search Settings** inside Chat):
  1. **Model-Native Search**: Gemini, Claude, Perplexity, OpenRouter, OpenAI, GLM, Qwen, Kimi, Grok, and DeepSeek Flash;
  2. **BYOK Search / Self-Hosted / Plugins**: DeepSeek Search & Fetch (auto-fetches up to 3 pasted URLs), Tavily, Bocha, Brave Search, self-hosted **SearXNG** (works even under Privacy Lock on LAN), or `ai.search-provider` plugins (`2–12` results);
  3. **External MCP Tools**: Up to 4 tool-calling rounds when enabled MCP servers are present.
- **Citation Rebinding & Message Actions**:
  - Right-click any `[n]` web citation to **Download Locally & Sync Rebind**—automatically upgrading citations across all Chat threads and Whiteboard cards to the offline Markdown copy;
  - Assistant messages offer **Send to Board**, **Split into Branch Tree** (up to 10 sections/8 paragraphs), **Turn Into / Add to Roadmap**, **External Relay** (copies XML + MCP URI), **Retry (`1/N`)**, text-selection excerpt/follow-up, and **Markdown Export**. Press `Enter` to send (`Shift+Enter` for newline), click **Edit** on any past user message to revise and rerun from that turn, or click **Start Clean Branch** after compressing history;
  - The pinnable history sidebar supports dragging to resize (**double-click edge to reset width**), full-text search, `Current Theme / All / Pinned` filters, right-click actions (**Pin / Rename / Export / Delete**), and sync tombstones on delete.

<a id="ai-roadmap"></a>
## 3. AI Learning Path Whiteboard (DAG Roadmaps)

![Whiteboard Learning Path drawer paired with projected roadmap card tree](assets/en/p24-ai-roadmap.webp)

*Right-click empty canvas → **Generate Learning Path** (or seed from a card or book TOC) to create a prerequisite DAG tree.*

- **Intake Form & Background Runs**: Choose **`System Learning / Book Guide / Project Sprint`**, 4 backgrounds, 3 depth levels, 7 resource types, **Dual-Axis Language Policy** (explanation language × 5 resource-search language presets + auto-detection), weekly hours, and up to **4 AI clarifying questions**; minimize progress to the bottom-right pill anytime.
- **5 Node States & Anti-Cheat Scoring**: `Not Started`, `In Progress`, `Completed`, `Mastered`, `Skipped`. **Manual Complete grants `0` mastery points**—real mastery comes from **Sync Reading Progress** (up to 60 pts), **AI Study Quizzes**, or **Harvesting FSRS Flashcards**.
- **3-Question Diagnostic Skip & Protected Diff Replan**: Verify prior knowledge via 3 targeted AI questions (`≥2/3` awards verified mastery) or skip with zero mastery; **Diff Replan** locks completed, mastered, skipped, and user-edited nodes, previewing `+N/~N/-N` deltas with `Ctrl+Z` undo.
- **Material Binding, Supplements & I/O**: Bind from `Current Theme`, `Other Themes`, or `Local Files` (import or path-link, optionally placing sub-cards on the board; downloaded recommended URLs auto-bind; book cards link directly to **Douban / OpenLibrary / Google / Baidu / Bing** or the built-in Web Reader). Card context menus offer **11 Roadmap actions** + `kinex://roadmap/...` links. Like AI Study and Chat, the Roadmap panel supports **docked / floating mini-window / standalone OS window** modes plus a pinnable searchable left **Roadmap List** (double-click divider to reset width), providing **`Now / Next / Later`**, **`All Nodes`**, and **`Weekly Schedule`** views plus **Markdown / OPML 2.0 / JSON** export and cycle-checked JSON import.

<a id="mcp-inbox"></a>
## 4. Local MCP Dispatch, AI Inbox, LAN Relay & On-Device Mobile AI

![AI Inbox listing pending external agent proposals grouped by book and chapter](assets/en/p26-mcp-inbox.webp)

### Connect Your Local MCP Assistants (11 One-Click + Generic HTTP)

1. Enable **Local MCP Server** under **Settings → AI & Agent** (`http://127.0.0.1:45129/mcp`, desktop & Android Termux; per-client `read-only` / `read-propose` / `trusted-direct` scopes; `.kxa` vaults and Keychain remain physically inaccessible);
2. **11 One-Click Clients**: Auto-detects **Cursor, Claude Desktop, VS Code, Windsurf, Antigravity, Claude Code, Codex CLI, Gemini CLI, OpenCode, OpenClaw, and Hermes Agent**, backing up existing configs (`*.kinex.bak`) before writing;
3. **TRAE, Cherry Studio, Zed, Cline & Custom HTTP**: Copy the standard **Streamable HTTP** JSON snippet and per-client Bearer Token from **Advanced & Manual Setup**.

![Push Task to Local MCP dialog showing scope selector and preset tasks](assets/en/p26b-mcp-dispatch.webp)

*Switch scopes (`Chapter / Whole book / Multi-material`) and pick from 10 task presets (2 combos + 8 singles) before copying the prompt.*

### AI Inbox Verification, LAN AI Relay & On-Device Mobile AI

- **AI Inbox**: Filter `Pending / All` across 6 category tabs (≤200 items/proposal, 30-day pending expiry), inspect anchor verification badges (`verified` vs. `unverified`), and click **Apply** (`Ctrl+Z` undoable).
- **LAN AI Relay**: Share desktop API or Plugin channels with mobile devices on the same Wi-Fi (configurable max concurrency `1–4`, per-device daily cap `5–1000`, per-channel toggles, and zero-traffic local `contentHash` material reuse—API keys never leave desktop).
- **Mobile On-Device AI**: Android supports Termux local MCP/Ollama/llama.cpp and **Gemini Nano** on supported devices; iOS supports **Apple Foundation Models** and **Apple Shortcuts `x-callback-url`** bidirectional callbacks.

<div class="gd-signpost">
  <div>
    <small>LOCAL MCP & PLUGINS · DEVELOPERS</small>
    <strong>Connect 11 one-click assistants or TRAE / HTTP MCP clients</strong>
    <p>See the full 11-client one-click matrix, TRAE/Cherry Studio HTTP snippets, all 23 MCP tools, and Plugin API v1.2 docs.</p>
  </div>
  <a class="gd-btn" href="../../developers/mcp/">Open Local MCP & API Docs →</a>
</div>

<a id="ai-settings"></a>
## 5. AI Settings, Routing, Quota Monitor & Billing Dashboard

![Settings -> AI & Agent showing routing slots, providers, pricing sync, and daily usage ledger](assets/en/p25-ai-settings.webp)

*Control default model routing, context budgets, privacy boundaries, quota monitoring, and cost tracking under **Settings → AI & Agent**:*

- **Default Model Routing Slots**: Schema separates **AI Study Primary**, **Chapter & Term Scan**, and **AI Translation** (`AI Translation` UI slot is temporarily hidden in `0.1.0-beta.8`; panel headers also let you pick any model & reasoning effort ad hoc).
- **Endpoints, Presets & Extension Rate Guard**: 7 quick presets, 3 protocols (`OpenAI-compatible / Anthropic / Gemini`), and 7 context-window presets (measured in *Harry Potter 1* volumes). External inference plugins unlock **3 Rate-Guard presets** (`Conservative / Balanced / Relaxed`) with countdown/override controls.
- **Context Budget & Grounding**: Choose **Dynamic (60–70% sweet spot) / Model Max / Fixed Cap** (`128K/256K/512K` or custom) and **Strict Evidence (default)** vs. **Evidence + Background Synthesis**, plus concise short titles.
- **Keychain, Privacy Lock & Sync**: Keys live in your OS Keychain; **Local/LAN Privacy Lock** blocks all public APIs, remote pricing/FX, remote web search, and remote MCP; optional **E2EE API Key Sync** (off by default) and zero-secret JSON profile export/import.
- **Quota Monitor & Billing Dashboard**: Check live balances for **OpenRouter, DeepSeek, SiliconFlow, Moonshot (Kimi)**, generic **One-API/New-API** relays, rate-limit headers, and plugin quotas (with a 5-stage top-bar ring). Sync pricing from **OpenRouter / models.dev / LiteLLM** or custom URLs with 24h FX calibration (`USD`/`CNY`), and inspect a 6×7 calendar, **Knowledge Yield** badge, module/14-day insights, full-year heatmap, 180-day receipt ledger, and 5 scoped clear actions.
