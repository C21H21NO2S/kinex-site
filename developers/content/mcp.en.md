# Local MCP Server & Bidirectional Study Workflows

Connect desktop IDEs and CLI AI agents via Streamable HTTP (`http://127.0.0.1:45129/mcp`) to query source passages, export structured theme digests in one call, and push curated Markdown/HTML research packs straight into KineX through the AI Inbox.

> Built for **KineX 0.1.0-beta.8+** (Opt-in · Loopback `127.0.0.1` · Per-client Bearer auth · **23 built-in tools**)

<a id="setup"></a>
## 1. One-Click Setup for 11 Clients + Universal HTTP Clients (TRAE, Zed, etc.)

![Enable KineX local MCP server and configure desktop assistants under Settings -> AI & Agent](assets/en/dev02-mcp-connect.webp)

*Enable the endpoint under **Settings → AI & Agent → Connect Local External AI Clients & Relay**, choose client permission tiers (`read-only` / `read-propose` / `trusted-direct`), and auto-configure desktop assistants or copy the Streamable HTTP snippet.*

| Property | Specification |
| :--- | :--- |
| **Endpoint** | Binds strictly to `http://127.0.0.1:45129/mcp` (Streamable HTTP JSON-RPC 2.0) with strict Host/Origin guards |
| **Native One-Click Setup (11 Clients)** | **5 desktop IDEs/GUIs (Cursor, Claude Desktop, VS Code, Windsurf, Antigravity)** and **6 CLI Agents (Claude Code, Codex CLI, Gemini CLI, OpenCode, OpenClaw, Hermes Agent)** with lossless merging and `*.kinex.bak` backups |
| **Universal Streamable HTTP** | **TRAE, Cherry Studio, Zed, Cline, Roo Code**, and custom MCP runners connect via HTTP URL + Bearer token snippet (`clipboard-only` supported too) |
| **Per-Client Tokens** | Isolated OS-keychain Bearer Tokens per assistant; revocable or permission-scoped anytime |

### Native One-Click Clients (11 Integrations)

| Type | Client | Config Path | One-Click Action |
| :--- | :--- | :--- | :--- |
| **Desktop IDE / GUI** | **Cursor** | `~/.cursor/mcp.json` | JSON merge + Deep Link + focus window |
| **Desktop GUI** | **Claude Desktop** | Win `%APPDATA%\Claude\claude_desktop_config.json`<br/>macOS `~/Library/Application Support/Claude/claude_desktop_config.json` | JSON merge (`*.kinex.bak`) + focus window |
| **Desktop IDE** | **VS Code** (Copilot MCP) | Win `%APPDATA%\Code\User\mcp.json`<br/>macOS `~/Library/Application Support/Code/User/mcp.json` | `servers` JSON merge + `vscode:mcp/install` |
| **Desktop IDE** | **Windsurf** | `~/.codeium/windsurf/mcp_config.json` | JSON merge + focus window |
| **Desktop IDE / Agent** | **Antigravity** | `~/.gemini/config/mcp_config.json` | JSON merge + focus window |
| **CLI Agent** | **Claude Code** | `~/.claude.json` | JSON config + spawn terminal prompt |
| **CLI Agent** | **OpenAI Codex CLI** | `~/.codex/config.toml` | `[mcp_servers.kinex]` TOML + spawn terminal |
| **CLI Agent** | **Gemini CLI (Google)** | `~/.gemini/settings.json` | JSON config + spawn terminal (`-i`) |
| **CLI Agent** | **OpenCode** | `~/.config/opencode/opencode.json` | `mcp.kinex` HTTP config + `--prompt` |
| **CLI Agent** | **OpenClaw** | `~/.openclaw/openclaw.json` | JSON config + `agent --message` |
| **CLI Agent** | **Hermes Agent** (NousResearch) | `~/.hermes/config.yaml` | YAML `mcp_servers.kinex` + `chat -q` |

### TRAE, Cherry Studio, Zed, Cline & Custom HTTP Clients

```json
{
  "mcpServers": {
    "kinex": {
      "type": "streamable-http",
      "url": "http://127.0.0.1:45129/mcp",
      "headers": {
        "Authorization": "Bearer <Token copied from Settings -> AI & Agent>"
      }
    }
  }
}
```

### Permission Tiers

| Permission | Scope Granted | Recommended For |
| :--- | :--- | :--- |
| **`read-only`** | All read tools + `kinex_export_theme_digest`; blocks writes and proposals | Literature search, synthesis writing, and exporting digests to Obsidian |
| **`read-propose`** *(Default)* | Full workspace reads + staged proposals (whiteboards, flashcards, external chapters, study packs) via **AI Inbox** review | Daily collaboration with Cursor, Claude Code, Codex, or TRAE |
| **`trusted-direct`** | Explicit high-trust automations that invoke direct host write callbacks (`.kxa` vaults & keychains remain physically blocked) | User-approved local automation scripts |

<a id="dispatch"></a>
## 2. Two-Step Dispatch & AI Inbox Safety Loop

![Dispatch study tasks to Local MCP from AI Study and review proposals inside AI Inbox](assets/en/p26b-mcp-dispatch.webp)

1. Click **Push to Local MCP** inside AI Study, choose **Chapter / Whole book / Multi-material**, and copy the 2-step prompt;
2. Your assistant calls `kinex_get_active_dispatch` for packaged source passages (`untrustedSourceText`) and exact `submitTemplate`, then submits results via `kinex_submit_dispatch_result`;
3. Review citation verification badges in **AI Inbox** and click **Apply** (board updates avoid existing cards and support `Ctrl+Z` undo).

![AI Inbox showing pending proposals grouped by book and chapter with anchor audit counts](assets/en/p26-mcp-inbox.webp)

<a id="workflows"></a>
## 3. Theme Digest Export & Curated Study Packs *(v1.2 Workflows)*

### One-Call Theme Synthesis Export (`kinex_export_theme_digest` · `read-only`)

Pull a clean Markdown or JSON digest across an entire reading theme—materials inventory, highlights with comments, whiteboard hierarchy, and flashcard prompts—while physically excluding encrypted `.kxa` answer keys:

```json
{
  "jsonrpc": "2.0",
  "id": 101,
  "method": "tools/call",
  "params": {
    "name": "kinex_export_theme_digest",
    "arguments": {
      "themeId": "theme-cognitive-science",
      "format": "markdown",
      "includeHighlights": true,
      "includeWhiteboard": true,
      "includeFlashcards": true
    }
  }
}
```

### Propose Curated Study Packs (`kinex_propose_study_pack` · `read-propose`)

When an external agent finishes researching web articles, papers, or structured briefings, it can push up to **30 formatted documents** (`markdown` / `txt` / `html`, nested `folderPath`, YAML frontmatter tags/sourceUrl, optional `bindRoadmapNodeId`) into **AI Inbox**. Clicking **Apply** imports real readable documents directly into your Reading Theme:

```json
{
  "jsonrpc": "2.0",
  "id": 102,
  "method": "tools/call",
  "params": {
    "name": "kinex_propose_study_pack",
    "arguments": {
      "themeId": "theme-cognitive-science",
      "summaryLabel": "Import 2 Week-2 Research Briefs",
      "items": [
        {
          "title": "Dual-Process Literature Synthesis",
          "format": "markdown",
          "folderPath": ["Research Briefs", "Week 2"],
          "author": "Research Agent",
          "sourceUrl": "https://plato.stanford.edu/entries/bounded-rationality/",
          "tags": ["cognitive-science", "decision-making"],
          "content": "# Key Experimental Findings\n\n- Heuristic judgment under time constraints..."
        }
      ]
    }
  }
}
```

### Security Rejections (`-32003`)

- Rejects `..` path traversal segments, control characters, unsafe URI schemes (`javascript:`, `data:`), and dotfiles/executables (`.env`, `.pem`, `.exe`, `.ps1`, `.sh`);
- Caps inline content at `1.5M` chars per study pack item (`30` items max per call).

<a id="tools"></a>
## 4. Complete Catalog of All 23 Built-In MCP Tools

| Category | Tool Name | Access | Arguments & Role |
| :--- | :--- | :--- | :--- |
| **Dispatch & Context (2)** | `kinex_get_active_dispatch` | Read | `[dispatchId?]` Active task envelope, packaged text (`untrustedSourceText`), highlights & `submitTemplate` |
| | `kinex_get_current_context` | Read | Current open theme, active material, chapter & scroll/time location |
| **Structured Read & Export (10)** | `kinex_list_themes` | Read | List workspace reading themes & material counts |
| | `kinex_list_materials` | Read | `[themeId?]` List documents and media in a theme |
| | `kinex_get_outline` | Read | `{ materialId }` Table of contents or media chapter markers |
| | `kinex_read_units` | Read | `{ materialId, chapterId?, cursor?, maxTokens?, clientContextCeilingTokens? }` Lossless paged text stream (up to 160K tokens/call; 80% compaction warning) |
| | `kinex_search` | Read | `{ query, materialIds?, limit? }` Fast keyword search returning unit IDs & snippets |
| | `kinex_get_whiteboard_cards` | Read | `[themeId?]` Whiteboard node hierarchy & edges |
| | `kinex_get_highlights` | Read | `[materialId?]` Reader highlights & notes |
| | `kinex_list_flashcards` | Read | `[themeId?]` FSRS flashcards & source anchors |
| | `kinex_get_chat_context` | Read | `{ sessionId, includePinnedContext?, sinceMessageId?, lastN?, maxChars? }` Incremental AI Chat thread cursor |
| | `kinex_export_theme_digest` *(v1.2)* | Read | `{ themeId, format?, includeMaterials?, includeHighlights?, includeWhiteboard?, includeFlashcards? }` Full-theme Markdown/JSON knowledge digest export |
| **Navigation & Proposals (5)** | `kinex_navigate_to_anchor` | Read/UI | `{ materialId, unitId?, pageNumber?, timeSec? }` Jump KineX reader directly to page or timestamp |
| | `kinex_propose_board_cards` | `read-propose` | `{ summaryLabel, nodes, edges?, materialIds?, themeId? }` Propose grounded whiteboard trees |
| | `kinex_propose_flashcards` | `read-propose` | `{ materialId, items, themeId?, materialTitle?, summaryLabel? }` Propose FSRS flashcards |
| | `kinex_propose_chapters` | `read-propose` | `{ materialId, items, materialCategory? }` Propose non-invasive external chapters |
| | `kinex_propose_study_pack` *(v1.2)* | `read-propose` | `{ items, themeId?, summaryLabel? }` Propose curated Markdown/TXT/HTML research packs via AI Inbox |
| **Dispatch, Chat & Roadmap (6)** | `kinex_submit_dispatch_result` | `read-propose` | `{ dispatchId, proposalType, payload, summaryLabel? }` Submit structured result for 10 proposal types |
| | `kinex_append_chat_reply` | Controlled write | `{ sessionId, content, thinkingText? }` Append an external assistant reply into an AI Chat session |
| | `kinex_roadmap_get` | Read | `[roadmapId?, themeId?]` Inspect roadmap graph nodes & prerequisite edges |
| | `kinex_roadmap_next` | Read | `[roadmapId?, themeId?, limit?]` Query unlocked next nodes with satisfied prerequisites |
| | `kinex_roadmap_update_status` | Controlled write | `{ nodeId, status, roadmapId?, skipReason?, masteryPoints? }` Update mastery status & quiz score |
| | `kinex_roadmap_add_resource` | Controlled write | `{ nodeId, title, url?, materialId?, resourceType? }` Attach validated study resources to a node |
