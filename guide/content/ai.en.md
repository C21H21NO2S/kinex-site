# AI Study, Chat & Learning Path

Bring AI directly into your reading and thinking workflow with source-grounded citations, encrypted `.kxa` anti-spoiler quizzes, local MCP collaboration, cross-material synthesis, and structured whiteboard roadmaps.

> `0.1.0-beta.8` upgrades the entire AI workspace with flexible channel routing (your own API keys, local Ollama/vLLM models, plugins, and local MCP), transparent token/cost tracking, and mobile LAN AI Relay.

<div class="gd-callout info">
  <strong>Note on AI Translation in 0.1.0-beta.8</strong>
  <span>KineX is currently re-architecting the <strong>AI Translation</strong> engine and side-by-side bilingual reader UX. Translation UI entries are temporarily hidden in this release until the rework is ready.</span>
</div>

<a id="ai-study"></a>
## 1. AI Study: Companion, Anti-Spoiler Quiz, 5 Summaries & Thematic Reading

![AI Study panel showing cascade model picker, Push to MCP button, Companion Guide, and Self-Test quiz](assets/en/p22-ai-study.webp)

*Open **AI Study** from the top header (or swipe from the right edge on phones/tablets) and switch smoothly between docked sidebar, floating card, or detached window.*

| Main Tab | Key Capabilities |
| :--- | :--- |
| **Companion (Guide · Self-Test · Q&A)** | Read a structured pre-reading **Guide** with focus pitfalls, then tackle **Self-Test** questions across three depth themes (Starter / Standard / Deep). Unrevealed answer keys and rubrics stay physically isolated in encrypted **`.kxa` anti-spoiler vaults** until unlocked. Ask inline questions anytime under **In-Text Q&A**. |
| **Summary (5 Formats + Audio Overview)** | Switch between **Hierarchical Outline, Executive Briefing, FAQ, Timeline, and Mindmap**, optionally paired with a **2-host Audio Overview** podcast script. Keeps up to 5 recent snapshots plus pinned versions automatically. |
| **Thematic Reading** | Synthesize across multiple PDFs, Markdown notes, and video transcripts inside the theme—surfacing consensus, disagreements, complementary insights, and unmentioned sources—and project claim graphs directly onto the whiteboard. |
| **AI Chapters** | Generate multi-level navigable external chapters with one-line summaries for untitled PDFs, scans, TXTs, or long lectures without modifying the original source files. |

<a id="ai-chat"></a>
## 2. AI Chat: Pinnable Sidebar, Web Search & Clickable Citations

![AI Chat workspace with pinnable history sidebar, pinned source chip, and grounded citations](assets/en/p23-ai-chat.webp)

*Chat freely across your library or attach selected passages, whole materials, board groups, or learning paths with drag-and-drop.*

- **Drag-to-Attach Context & L0–L4 Caching**: Drop materials straight from the sidebar into Chat; multi-tier prompt caching trims redundant token usage across deep conversations.
- **Grounded Web Search & Citations**: Toggle built-in model search or plug in private **SearXNG / arXiv** engines; click any inline citation badge to verify the exact source quote.
- **Tombstone-Safe History**: Pin and resize the history sidebar; deleted threads write sync tombstones so removed chats never resurrect across devices.

<a id="ai-roadmap"></a>
## 3. AI Learning Path Whiteboard (DAG Roadmaps)

![Whiteboard Learning Path drawer paired with projected roadmap card tree](assets/en/p24-ai-roadmap.webp)

*Right-click empty whiteboard space → **Generate Learning Path** to turn a learning goal into an actionable DAG tree on your canvas.*

- **4 Node States & Prerequisites**: Tracks **Mastered**, **In Progress**, **Available**, and **Locked** prerequisites with live weighted progress calculation.
- **Material Binding & Roadmap Mentor**: Attach relevant books or videos directly to nodes and launch focused Socratic mentoring for any topic on the path.

<a id="mcp-inbox"></a>
## 4. Local MCP Dispatch, AI Inbox & LAN AI Relay

![AI Inbox listing pending external agent proposals grouped by book and chapter](assets/en/p26-mcp-inbox.webp)

### Step 1: Connect Your Local MCP Assistants

1. Open **Settings → AI & Agent → Connect Local External AI Clients & Relay** and enable the **Local MCP Server** (loopback-only at `http://127.0.0.1:45129/mcp`, with per-client `read-only` / `read-propose` / `trusted-direct` scopes);
2. **One-Click Setup (11 Assistants)**: KineX detects installed **Cursor, Claude Desktop, VS Code, Windsurf, Antigravity, Claude Code, Codex CLI, Gemini CLI, OpenCode, OpenClaw, and Hermes Agent**. Click **Configure** to back up existing config files (`*.kinex.bak`) and register KineX automatically;
3. **TRAE, Cherry Studio, Zed, Cline & Custom HTTP Clients**: Click **Copy Streamable HTTP JSON** in Settings to paste the URL and per-client Bearer Token into any standard MCP runner, or use the **Clipboard-Only** preset anytime.

### Step 2: 2-Step Dispatch, AI Inbox Verification & LAN AI Relay

- **2-Step Dispatch & Verified AI Inbox**: Click **Push to Local MCP** inside AI Study, choose Chapter / Whole book / Multi-material scope, copy the prompt into your assistant, and inspect returned proposals inside the **AI Inbox**—complete with automatic anchor audit badges and `Ctrl+Z` undoable placement.
- **Mobile LAN AI Relay**: Phones and tablets on the same Wi-Fi can discover your desktop host under **Settings → AI & Agent** to invoke local Ollama/vLLM models or your configured desktop API channels remotely.

![Push Task to Local MCP dialog showing scope selector and preset tasks](assets/en/p26b-mcp-dispatch.webp)

*Switch scopes between Chapter, Whole book, and Multi-material before copying the two-step prompt.*

<div class="gd-signpost">
  <div>
    <small>LOCAL MCP & PLUGINS · DEVELOPERS</small>
    <strong>Connect 11 one-click assistants or TRAE / HTTP MCP clients</strong>
    <p>See the full 11-client one-click matrix, TRAE/Cherry Studio HTTP snippets, all 23 MCP tools, and Plugin API v1.2 docs.</p>
  </div>
  <a class="gd-btn" href="../../developers/mcp/">Open Local MCP & API Docs →</a>
</div>

<a id="ai-settings"></a>
## 5. AI Settings, 4-Slot Routing & Usage Statistics

![Settings -> AI & Agent showing routing slots, providers, pricing sync, and daily usage ledger](assets/en/p25-ai-settings.webp)

*Control model specialization, local privacy, and transparent token tracking in **Settings → AI & Agent**:*

- **4 Specialized Routing Slots**: Assign independent models and reasoning efforts (`low` / `medium` / `high`) for **Companion, Chat, Summary, and Thematic Reading**.
- **OS Keychain, Local Endpoints & Privacy Lock**: API secrets stay inside your OS keychain; connect local **Ollama / LM Studio / vLLM** endpoints or toggle **Privacy Lock** to block outbound network requests.
- **Usage & Rate Tracking**: Syncs reference model pricing & exchange rates (USD / CNY) to chart daily run counts, cache hit rates, and measured token usage cleanly.
