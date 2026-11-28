# 本机 MCP 服务端与双向研究工作流

通过 Streamable HTTP（`http://127.0.0.1:45129/mcp`）连接本地桌面 IDE 与终端 AI 助手，安全读取书籍摘录、一键导出整个主题的笔记精华，并将助手调研整理的阅读资料包直接导入工作区。

> 适用于 **KineX 0.1.0-beta.8+**（默认关闭 · `127.0.0.1` 回环监听 · Bearer Token 鉴权 · **23 个内置 MCP 工具**）

<a id="setup"></a>
## 1. 一键连接 11 款助手 + TRAE / Zed 等通用 HTTP 客户端

![在设置 -> AI 与 Agent 下启用本机 MCP 服务并一键写入外部助手配置](assets/dev02-mcp-connect.webp)

*在 **设置 → AI 与 Agent → 连接本机外部 AI 客户端与桌面中继** 中开启服务开关、管理独立客户端令牌（`read-only` / `read-propose` / `trusted-direct`），并对本机助手一键写入配置或复制标准 Streamable HTTP 片段。*

| 接入特性 | 工程规格 |
| :--- | :--- |
| **监听地址** | 仅绑定本机回环 `http://127.0.0.1:45129/mcp`（Streamable HTTP JSON-RPC 2.0），校验 `Host` / `Origin` |
| **原生一键支持（11 款）** | **5 款桌面 IDE / GUI（Cursor、Claude Desktop、VS Code、Windsurf、Antigravity）** + **6 款终端 CLI Agent（Claude Code、Codex CLI、Gemini CLI、OpenCode、OpenClaw、Hermes Agent）**，自动备份原配置（`*.kinex.bak`）后无损写入 |
| **通用 Streamable HTTP 客户端** | 支持 **TRAE、Cherry Studio、Zed、Cline、Roo Code** 等标准 MCP 客户端直接粘贴 URL 与独立 Bearer Token；配合 `clipboard-only` 预置可随时跨工具粘贴口令 |
| **权限与凭据隔离** | 每个注册客户端持有独立 Bearer Token（存入系统 Keychain），可单独降权、禁用或吊销 |

### 原生一键配置客户端清单（11 款）

| 类型 | 客户端 | 默认配置文件路径 | 一键接入动作 |
| :--- | :--- | :--- | :--- |
| **桌面 IDE / GUI** | **Cursor** | `~/.cursor/mcp.json` | 合并 JSON 配置 + Deep Link 授权 + 切窗前置 |
| **桌面 GUI** | **Claude Desktop** | Windows `%APPDATA%\Claude\claude_desktop_config.json`<br/>macOS `~/Library/Application Support/Claude/claude_desktop_config.json` | 合并 JSON 配置（`*.kinex.bak` 自动备份）+ 切窗 |
| **桌面 IDE** | **VS Code**（Copilot MCP） | Windows `%APPDATA%\Code\User\mcp.json`<br/>macOS `~/Library/Application Support/Code/User/mcp.json` | 写入 `servers` JSON 配置 + `vscode:mcp/install` 链接 |
| **桌面 IDE** | **Windsurf** | `~/.codeium/windsurf/mcp_config.json` | 合并 JSON 配置 + 自动切窗前置 |
| **桌面 IDE / Agent** | **Antigravity** | `~/.gemini/config/mcp_config.json` | 合并 JSON 配置 + 自动切窗前置 |
| **终端 CLI Agent** | **Claude Code** | `~/.claude.json` | 写入 JSON 配置 + 打开终端带入任务口令 |
| **终端 CLI Agent** | **OpenAI Codex CLI** | `~/.codex/config.toml` | 写入 `[mcp_servers.kinex]` TOML + 打开终端带入任务 |
| **终端 CLI Agent** | **Gemini CLI（Google）** | `~/.gemini/settings.json` | 写入 JSON 配置 + 打开终端（`-i` 交互参数） |
| **终端 CLI Agent** | **OpenCode** | `~/.config/opencode/opencode.json` | 写入 `mcp.kinex` 远程 HTTP 配置 + `--prompt` 启动 |
| **终端 CLI Agent** | **OpenClaw** | `~/.openclaw/openclaw.json` | 写入 JSON 配置 + 执行 `agent --message` |
| **终端 CLI Agent** | **Hermes Agent**（NousResearch） | `~/.hermes/config.yaml` | 写入 YAML `mcp_servers.kinex` + 执行 `chat -q` |

### TRAE / Cherry Studio / Zed / Cline 等通用 Streamable HTTP 配置

所有尚未列入自动探测列表、但支持标准 **Streamable HTTP MCP** 的助手，均可在其 MCP 设置页粘贴以下 JSON（将 `<TOKEN>` 替换为在 **设置 → AI 与 Agent** 签发的专属令牌）：

```json
{
  "mcpServers": {
    "kinex": {
      "type": "streamable-http",
      "url": "http://127.0.0.1:45129/mcp",
      "headers": {
        "Authorization": "Bearer <TOKEN>"
      }
    }
  }
}
```

### 三档客户端权限分级

| 权限枚举 | 允许的操作范围 | 适用场景 |
| :--- | :--- | :--- |
| **`read-only`** | 调用所有读取与精华导出工具（`kinex_export_theme_digest` 等）；拦截任何写操作 | 跨书检索、综述写作、导出笔记至 Obsidian / Notion |
| **`read-propose`** *(默认)* | 读取工作区上下文，并将助手生成的卡片、闪卡、外挂章节与调研资料包写入 **AI 收件箱** 等待确认 | 与 Cursor / Claude Code / Codex / TRAE 日常研究协作 |
| **`trusted-direct`** | 仅显式授予高信任的本地自动化客户端，允许直接触发宿主写回回调（仍物理隔离 `.kxa` 防剧透仓与密钥链） | 个人可信脚本自动化整理 |

<a id="dispatch"></a>
## 2. 两步极速协作与 AI 收件箱闭环

![在 AI 研学面板推送任务至本机 MCP，并在 AI 收件箱核验锚点后一键应用](assets/p26b-mcp-dispatch.webp)

1. 在 KineX 点击 AI 研学顶栏 **推送至 MCP**，选择 **本章 / 整书 / 多材料** 范围与预设任务并复制口令；
2. 外部助手调用 `kinex_get_active_dispatch` 获取打包好的正文（`untrustedSourceText`）与提交模板（`submitTemplate`），生成后通过 `kinex_submit_dispatch_result` 一次性提交；
3. 在 KineX **AI 收件箱** 查看每条引证的自动原文核验徽标，点击 **应用** 落盘（白板新增自动避让现有卡片且支持 `Ctrl+Z` 撤销）。

![AI 收件箱展示按书籍与章节分组的待确认提案及锚点核验角标](assets/p26-mcp-inbox.webp)

<a id="workflows"></a>
## 3. 主题精华导出与调研资料包导入 *(v1.2 双向工作流)*

相比简单的单文件导入，MCP 在「**把 KineX 内积累的知识喂给助手深加工，再把调研成果干净落回阅读主题**」的双向流程中价值最高：

### 一键导出主题知识精华（`kinex_export_theme_digest` · `read-only`）

助手一次调用即可把指定阅读主题内的材料清单、高亮摘录（含笔记批注与出处定位）、白板知识卡片和 FSRS 闪卡题面汇总为完整 Markdown 或 JSON 精华包（绝不泄露未作答 `.kxa` 题库答案），方便直接撰写文献综述或写入 Obsidian/学术报告：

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

### 将外部调研资料包推送进 KineX 精读（`kinex_propose_study_pack` · `read-propose`）

当你的 AI 助手在外部检索了多篇博客、论文或文档并整理出清晰阅读包时，可直接以 `markdown` / `txt` / `html` 格式连同目录层级（`folderPath`）、来源链接（`sourceUrl`）、标签及关联学习路线节点一次性推送至 **AI 收件箱**，点击 **应用** 即刻成为 KineX 阅读材料（单次最多 **30 份**）：

```json
{
  "jsonrpc": "2.0",
  "id": 102,
  "method": "tools/call",
  "params": {
    "name": "kinex_propose_study_pack",
    "arguments": {
      "themeId": "theme-cognitive-science",
      "summaryLabel": "导入双系统理论本周调研资料 2 篇",
      "items": [
        {
          "title": "System 1 vs System 2 综述精要",
          "format": "markdown",
          "folderPath": ["前沿调研", "第 2 周"],
          "author": "Research Agent",
          "sourceUrl": "https://plato.stanford.edu/entries/bounded-rationality/",
          "tags": ["认知心理学", "决策"],
          "content": "# 核心分歧与实验证据\n\n- 启发性判断在时间压力下的偏差机制……"
        }
      ]
    }
  }
}
```

### 安全校验拦截线（错误码 `-32003`）

- 资料包与资源接口物理拒绝任何 `..` 路径穿越、控制字符、`javascript:` / `data:` 危险协议及禁止脚本/凭证路径（`.env` / `.ssh` / `.pem` / `.exe` / `.ps1` 等）；
- 单篇内容上限 `150 万字符`，超限或非法域名将在协议入口直接阻断。

<a id="tools"></a>
## 4. 全部 23 个内置 MCP 工具完整清单

| 分组 | 工具名称 | 权限要求 | 参数要点与核心职责 |
| :--- | :--- | :--- | :--- |
| **派发与上下文 (2)** | `kinex_get_active_dispatch` | 只读 | `[dispatchId?]` 获取「推送至 MCP」打包的原文、高亮与精确回写模板 `submitTemplate` |
| | `kinex_get_current_context` | 只读 | 获取当前打开的主题 ID、活跃材料、章节与阅读位置 |
| **读取与知识导出 (10)** | `kinex_list_themes` | 只读 | 列出工作区所有阅读主题与材料数 |
| | `kinex_list_materials` | 只读 | `[themeId?]` 列出主题下的文档、音视频材料列表 |
| | `kinex_get_outline` | 只读 | `{ materialId }` 读取文档目录树或音视频分段章节 |
| | `kinex_read_units` | 只读 | `{ materialId, chapterId?, cursor?, maxTokens?, clientContextCeilingTokens? }` 按游标输出紧凑原文流（单次最高 160K Tokens，接近 80% 提示防压缩预警） |
| | `kinex_search` | 只读 | `{ query, materialIds?, limit? }` 跨材料检索段落片段并返回 `unitId` |
| | `kinex_get_whiteboard_cards` | 只读 | `[themeId?]` 读取白板卡片位置与父子/关联边 |
| | `kinex_get_highlights` | 只读 | `[materialId?]` 读取材料高亮与批注引证 |
| | `kinex_list_flashcards` | 只读 | `[themeId?]` 读取 FSRS 闪卡题面与出处锚点 |
| | `kinex_get_chat_context` | 只读 | `{ sessionId, includePinnedContext?, sinceMessageId?, lastN?, maxChars? }` 读取 AI 对话增量上下文 |
| | `kinex_export_theme_digest` *(v1.2)* | 只读 | `{ themeId, format?, includeMaterials?, includeHighlights?, includeWhiteboard?, includeFlashcards? }` 一键导出主题笔记精华（Markdown / JSON） |
| **导航与收件箱提案 (5)** | `kinex_navigate_to_anchor` | 只读+联动 | `{ materialId, unitId?, pageNumber?, timeSec? }` 令阅读器高亮跳转定位到指定锚点 |
| | `kinex_propose_board_cards` | `read-propose` | `{ summaryLabel, nodes, edges?, materialIds?, themeId? }` 提交白板卡片树（强制原文核验） |
| | `kinex_propose_flashcards` | `read-propose` | `{ materialId, items, themeId?, materialTitle?, summaryLabel? }` 提交 FSRS 记忆闪卡 |
| | `kinex_propose_chapters` | `read-propose` | `{ materialId, items, materialCategory? }` 提交无损外挂章节目录 |
| | `kinex_propose_study_pack` *(v1.2)* | `read-propose` | `{ items, themeId?, summaryLabel? }` 推送结构化调研资料包（带目录层级/标签/来源链接）进 AI 收件箱 |
| **派发回写与路线 (6)** | `kinex_submit_dispatch_result` | `read-propose` | `{ dispatchId, proposalType, payload, summaryLabel? }` 提交 `study-bundle` / `study-guide` / `study-quiz` / `study-qa` / `study-summary` / `study-thematic` 等 10 种结果 |
| | `kinex_append_chat_reply` | 受控写回 | `{ sessionId, content, thinkingText? }` 将结论追加回指定 AI 对话 |
| | `kinex_roadmap_get` | 只读 | `[roadmapId?, themeId?]` 读取学习路线 DAG 节点与拓扑依赖 |
| | `kinex_roadmap_next` | 只读 | `[roadmapId?, themeId?, limit?]` 查询前置依赖已满足的可学下一步节点 |
| | `kinex_roadmap_update_status` | 受控写回 | `{ nodeId, status, roadmapId?, skipReason?, masteryPoints? }` 更新节点掌握状态或评分 |
| | `kinex_roadmap_add_resource` | 受控写回 | `{ nodeId, title, url?, materialId?, resourceType? }` 绑定经过域名校验的学习资料 |
