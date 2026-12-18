# AI Study, Chat & Learning Path

Embed AI directly into reading and active recall: source-grounded citations, encrypted `.kxa` anti-spoiler self-tests, two-host Audio Overviews, Cross-Material Mastery Graphs, 3-track Web Chat, visual DAG Learning Paths, Local MCP collaboration, LAN AI Relay, and transparent usage billing.

> The AI workspace connects your own API keys (BYOK), local models such as Ollama or vLLM, extension plugins, and Local MCP assistants, complete with mobile LAN AI Relay. AI Study, AI Chat, Learning Paths, Local MCP, LAN Relay, and plugins are **subscription features** (unlocked during active public beta windows).

<div class="gd-callout info">
  <strong>Note on AI Translation</strong>
  <span>KineX is currently rebuilding the <strong>AI Translation</strong> engine and side-by-side bilingual reading experience. Translation UI entries remain hidden until the upgraded engine is ready.</span>
</div>

### Opening AI Panels Across Desktop & Mobile

AI Study, AI Chat, and Learning Path panels all switch freely among **docked sidebar**, **in-app floating window**, and **detached OS window** modes (double-click any panel divider to reset default width).

| Panel Action | macOS | Windows | Phone & Tablet Gesture |
| :--- | :--- | :--- | :--- |
| **Open AI Study** | `⌥S` | `Alt+S` | **Right → Left swipe** on a reading page (or swipe left from the **upper-right edge** anywhere) |
| **Open Global AI Chat** | `⌘⇧L` | `Ctrl+Shift+L` | Switch to the **AI Chat** tab in the unified AI drawer, or launch directly from Home |
| **Open Learning Path** | `⌥P` | `Alt+P` | Right-click or long-press blank whiteboard canvas › **Generate Learning Path** |
| **Send Prompt / New Line** | `↩` / `⇧↩` | `Enter` / `Shift+Enter` | Tap the send button beside the composer |

<a id="ai-study"></a>
## 1. AI Study: Companion, Anti-Spoiler Quizzes, 5 Summaries & Thematic Reading

![AI Study panel showing cascade model picker, Push to MCP button, Companion Guide, and Self-Test quiz](assets/en/p22-ai-study.webp)

*Switch scope between **`This Chapter / Whole Book`** and toggle **`Follow Reading / Locked`** in the header. Run single-pass combos (**Guide + Quiz** or **Summary + Guide + Quiz**) so one document read powers multiple outputs without extra token cost.*

| Main Tab | Core Capabilities |
| :--- | :--- |
| **Companion (Guide · Self-Test · Q&A)** | **Guide**: Distills key arguments, common pitfalls, and framework cards with clickable `[n]` reader anchors.<br/>**Self-Test**: **L1 Concept / L2 Logic / L3 Transfer** prompts across **Starter / Standard / Deep** difficulty. Socratic multi-round grading offers progressive hints, binary scaffolds, and cloze prompts while keeping unrevealed answer keys encrypted inside **`.kxa` anti-spoiler vaults** (physically blocked from whiteboard export until unlocked).<br/>**In-Text Q&A**: Independent toggles for **Learning Guide Mode**, **Allow Background Knowledge**, and **Spoiler-Free Reading Progress Mode** (truncates unread chapters before sending). |
| **Summary (5 Formats + Audio Overview)** | Generate **Hierarchical Outline (with inline Mindmap view)**, **Briefing**, **FAQ** (one-click export to FSRS cards), **Timeline**, and **Audio Overview**. **Audio Overview** turns existing summaries into a two-speaker podcast (`0.8×–1.5×` speed, chapter chips, and **Interrupt to Ask**) using ~85%–95% fewer tokens than re-reading raw text. |
| **Thematic Reading & Mastery Graph** | Synthesizes multiple books and lecture transcripts into **Consensus / Conflict / Complement / Evolution** claims (transparently noting unmentioned sources). The **Cross-Material Mastery Graph** highlights weak and due-for-retest concepts across the theme—push weak concepts straight into FSRS or project the graph onto your whiteboard. |
| **AI Chapters** | Creates non-invasive 2-level external TOCs for untitled scanned PDFs, plain TXTs, or long lectures (**alters 0 bytes of your original file and always costs 0.00 study points**). |

<details class="gd-fold">
<summary>Expand: Local Anti-Copy Guard, Study Points Economy & Version History</summary>
<div class="gd-fold-body">

- **Anti-Copy & Vault Isolation**: Verbatim copy-pasted quiz answers are caught locally at zero token cost so you summarize in your own words; `.kxa` vaults and credentials remain physically inaccessible to MCP tools and exports.
- **Study Points Rules** (`1.00 pt` per 25 effective study minutes; `-3.00 pts` overdraft buffer):
  - **External Chapters**: Always `0.00 pts`; **Summaries** scale by length (media transcripts enjoy ~1/3 rates with chapter/book deduplication);
  - **Quiz Rewards**: Passing grades (`≥60 / ≥75 / ≥90`) earn `+0.04` to `+0.12 pts` by difficulty;
  - **Answer Peek Guard**: Peeking before 3 genuine attempts deducts `0.20 pts` and forfeits rewards on that question; after 3 attempts, peeking is free and starts a 24-hour retest timer.
- **Study Version History**: Keeps up to 12 versions per module (plus pinned snapshots) for side-by-side comparison or right-click cherry-picking of individual takeaways, questions, or mind-map branches.

</div></details>

<a id="ai-chat"></a>
## 2. AI Chat: 4 Personas, 3-Track Web Search & Citation Rebinding

![AI Chat workspace with pinnable history sidebar, pinned source chip, and grounded citations](assets/en/p23-ai-chat.webp)

*Chat inside any reading theme or open AI Chat globally from Home via `⌘⇧L` (macOS) / `Ctrl+Shift+L` (Windows).*

- **4 Tutor Personas**: `Standard`, `Concise`, `Socratic Tutor`, and `Roadmap Mentor`.
- **Drag-to-Attach Multi-Format Context**: Drop materials from the left sidebar, attach your current reading page, or drop local documents and source code files; context chips distinguish **Pinned (multi-turn)** vs. **This Turn**, backed by layered prompt caching and one-click **Compress History** checkpoints.
- **3-Track Web Search** (configured inside **Web Search Settings**):
  1. **Model-Native Search**: Built-in web grounding on supported cloud models;
  2. **BYOK / Self-Hosted / Search Plugins**: DeepSeek Search & Fetch (auto-fetches pasted URLs), Tavily, Bocha, Brave Search, LAN-hosted **SearXNG**, or scholarly search plugins;
  3. **External MCP Tools**: Multi-round tool queries when external MCP servers are enabled.
- **One-Click Offline Citation Rebinding & Tree Splitting**:
  - Click any `[n]` citation badge to jump to the exact passage; **right-click a web citation** → **Download Locally & Sync Rebind** to upgrade every matching URL across Chat threads and Whiteboard cards into an offline Markdown material;
  - Turn any assistant reply into a whiteboard card, **Split into Branch Tree**, convert into a Learning Path, or export clean Markdown.

<a id="ai-roadmap"></a>
## 3. AI Learning Paths: Prerequisite DAGs, Evidence Scoring & Diagnostic Skip

![Whiteboard Learning Path drawer paired with projected roadmap card tree](assets/en/p24-ai-roadmap.webp)

*Right-click empty whiteboard canvas › **Generate Learning Path** (or seed from existing cards or a book TOC) to map prerequisites and recommended readings onto a visual knowledge tree.*

- **Guided Intake & Background Runs**: Pick **`System Learning / Book Guide / Project Sprint`**, prior background, depth, and dual-axis language preferences (explanation language × search-resource languages), minimizing generation to the bottom-right pill anytime.
- **Evidence-Backed Mastery & 3-Question Diagnostic Skip**: Nodes progress across `Not Started / In Progress / Completed / Mastered / Skipped`. Manually clicking Complete awards `0` mastery points—real mastery comes from **synced reading progress**, **AI Study quizzes**, or **harvested FSRS flashcards**. Already know a topic? Run a **3-Question Diagnostic Skip** (`≥2/3` correct awards verified mastery).
- **Protected Diff Replanning**: Updating your goal locks completed, mastered, skipped, and user-edited nodes automatically, previewing additions/edits before applying in a single undoable step (`⌘Z` / `Ctrl+Z`), with **`Now · Next · Later`**, **`All Nodes`**, and **`Weekly Schedule`** views plus Markdown / OPML / JSON import & export.

<a id="mcp-inbox"></a>
## 4. Local MCP Collaboration, AI Inbox & LAN AI Relay

![AI Inbox listing pending external agent proposals grouped by book and chapter](assets/en/p26-mcp-inbox.webp)

### One-Click Setup for 11 Assistants + Universal HTTP Clients

1. Enable **Local MCP Server** under **Settings › AI & Agent** (binds strictly to loopback `http://127.0.0.1:45129/mcp` with per-client `read-only` / `read-propose` / `trusted-direct` scopes);
2. **11 Native One-Click Clients**: Auto-detects **Cursor, Claude Desktop, VS Code, Windsurf, Antigravity, Claude Code, Codex CLI, Gemini CLI, OpenCode, OpenClaw**, and **Hermes Agent**, backing up existing configs before writing;
3. **TRAE, Cherry Studio, Zed, Cline & Custom HTTP**: Paste the standard **Streamable HTTP** JSON snippet and per-client Bearer Token from **Advanced & Manual Setup**.

![Push Task to Local MCP dialog showing scope selector and preset tasks](assets/en/p26b-mcp-dispatch.webp)

*Click **Push to MCP** in AI Study, pick a scope and task preset, and paste the prompt into your external assistant. Proposed whiteboard trees, flashcards, chapters, and curated research packs arrive in **AI Inbox** with automatic quote-anchor verification—click **Apply** to place them cleanly with full `⌘Z` / `Ctrl+Z` undo.*

- **LAN AI Relay & On-Device Mobile AI**: Share desktop local models or API channels with phones and tablets over the same Wi-Fi (API keys never leave your computer, and matching files reuse content hashes with zero upload traffic); mobile builds also support Android Termux / Gemini Nano and iOS Apple Foundation Models / Apple Shortcuts.

<div class="gd-signpost">
  <div>
    <small>LOCAL MCP & PLUGINS · DEVELOPERS</small>
    <strong>Explore the 11-client setup matrix, HTTP snippets, and all 23 MCP tools</strong>
    <p>Visit the Developers Hub for Streamable HTTP configurations, complete 23-tool schemas, and Plugin API v1.3 documentation.</p>
  </div>
  <a class="gd-btn" href="../../developers/mcp/">Open Local MCP & API Docs →</a>
</div>

<a id="ai-settings"></a>
## 5. AI Settings, Routing, Quota Monitor & Billing Dashboard

![Settings -> AI & Agent showing routing slots, providers, pricing sync, and daily usage ledger](assets/en/p25-ai-settings.webp)

*Manage model routing, privacy guardrails, and cost transparency under **Settings › AI & Agent**:*

- **Provider Templates & Context Budgets**: Built-in presets for DeepSeek, OpenAI, Anthropic, Gemini, OpenRouter, Ollama, and custom endpoints; automatically sizes context windows to each model's sweet spot and switches between **Strict Source Evidence (default)** and **Evidence + Background Knowledge**.
- **Secure Local Storage & Offline Privacy Lock**: Credentials live in encrypted device storage (with optional `KX2` E2EE sync or zero-secret JSON profile export); enabling **Offline / LAN Privacy Lock** blocks every public internet request so only local and LAN models can run.
- **Live Balance Monitor & 180-Day Usage Ledger**: Check live balances across OpenRouter, DeepSeek, SiliconFlow, Moonshot (Kimi), and One-API/New-API relays, auto-sync model pricing and FX rates, and review token/cost analytics across a monthly calendar, module breakdown, and full-year heatmap.
