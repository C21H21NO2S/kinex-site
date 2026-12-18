# 插件与开放生态

通过 **Plugin API v1.3** 与 **内置 MCP 服务端**，在最小权限保护下扩展 KineX 的阅读主题、语音朗读引擎、划词词典、AI 检索、开放媒体播放与外挂字幕、笔记导出与外部助手协同能力。

> 适用于 **KineX 0.1.3+**（Plugin API `1.3` · Streamable HTTP MCP · `23` 个内置工具）

<div class="gd-cards">
  <a class="gd-card" href="plugin-api/">
    <small>API · 02</small>
    <strong>Plugin API v1.3 接口规范手册</strong>
    <span><code>manifest.json</code> 完整结构、8 个可运行扩展域（含开放媒体插件 v1.3 规范）、25 项权限枚举、请求/响应 Schema 与可直接打包的插件模板。</span>
  </a>
  <a class="gd-card" href="mcp/">
    <small>MCP · 03</small>
    <strong>本机 MCP 服务端与研究工作流</strong>
    <span><code>127.0.0.1:45129/mcp</code> 一键接入 11 款桌面助手及 TRAE 等 HTTP 客户端、23 个工具与研究资料包工作流。</span>
  </a>
  <a class="gd-card" href="llms.txt">
    <small>AI READY</small>
    <strong>llms.txt（AI Agent 开发规格书）</strong>
    <span>单文件机器可读规范，让 Claude Code、Codex、Cursor 或 TRAE 一次生成合法可用的 <code>.kxplugin</code> 插件。</span>
  </a>
</div>

<a id="overview"></a>
## 1. 架构概览与扩展能力

KineX 提供 **插件系统（Plugin API v1.3）** 与 **本机 MCP 服务端** 两条互补路径，在不改动主程序数据库和原始文件的前提下扩展日常学习与研发工作流：

| 开放路径 | 适合解决的问题 | 运行机制与安全边界 | 适用平台 |
| :--- | :--- | :--- | :--- |
| **插件系统<br/>Plugin API v1.3** | 扩展明/暗阅读主题、自定义语音朗读（TTS）引擎、划词词典、学术检索源、开放/私有媒体播放与外挂字幕、笔记导出与内容导入 | `declarative`（纯配置 JSON）、`local-http` 或无 Shell `stdio` 子进程；严格校验 `permissions`、`allowedHosts`、响应消毒与 3 次失败熔断 | **桌面端**：完整支持 `stdio` / `local-http` / 声明式<br/>**移动端 / 网页端**：支持声明式主题与合规 HTTP 协议 |
| **本机 MCP 服务端<br/>Streamable HTTP** | 让 **Cursor、Claude Code、Codex、TRAE** 等桌面助手读取当前书籍与摘录、一键导出主题笔记精华、回写白板/闪卡/路线，或整理调研资料包导入工作区 | 仅绑定 `127.0.0.1:45129/mcp`，每客户端独立 OS Keychain Bearer Token；所有受控写入先进入 **AI 收件箱** 核验并支持 `Ctrl+Z` 撤销 | Windows / macOS（移动端可通过局域网 AI 中继连接桌面端模型） |

### 扩展能力与界面入口对照

下表列出当前版本已接入主界面的扩展能力、对应清单字段，以及安装启用后在 KineX 中的具体使用位置：

| 能力领域 | 对应声明字段 | 启用后在 KineX 界面中的位置 | 如何触发自测 / 典型扩展 |
| :--- | :--- | :--- | :--- |
| **明/暗双模式主题** *(v1.2)* | `contributes.themes` | 顶部栏右侧 **外观菜单（ThemeQuickMenu）** 与 **设置 → 外观** | 插件卡片点击 **自测** 校验变量；内置羊皮暖纸/深棕低蓝光皮肤（`lightCssVars` / `darkCssVars`） |
| **语音朗读（TTS）引擎** *(v1.2)* | `contributes.readAloudProviders` | 阅读器顶栏 **朗读设置** 引擎下拉列表与试听按钮 | 插件卡片点击 **自测** 自动拉取音色列表；适配 Edge-TTS、Kokoro、GPT-SoVITS、OpenAI TTS |
| **笔记与闪卡导出** *(v1.2)* | `contributes.contentExporters` | 1. 素材侧栏 **笔记（Notes）** 页签右上角 **导出** 按钮<br/>2. **闪卡管理树** 工具栏 **导出图标** | 插件卡片点击 **自测** 测试示例片段生成；支持 Obsidian Callout `.md`、Anki `.tsv` |
| **结构化内容导入** *(v1.2)* | `contributes.contentImporters` | 素材侧栏工具栏 **`+` 导入菜单** 底部新增对应导入项 | 插件卡片点击 **自测** 测试示例数据解析；支持播客 Show Notes、RSS 摘要直接生成主题材料 |
| **划词词典与术语查词** *(v1.2)* | `contributes.lookupProviders` | 阅读器划词浮动工具栏点击 **查词**（多词典插件可卡片内切换，并保留 **网页词典** 入口） | 插件卡片点击 **自测** 查询示例词条；支持本地术语库或 MDX/GoldenDict HTTP 服务 |
| **AI 对话联网检索源** | `contributes.searchProviders` | **AI 对话** 联网搜索自动并入检索轨（开启隐私锁后仅保留局域网源） | 启用开关后点击 **自测**；适合自建 SearXNG、arXiv、Semantic Scholar 学术检索 |
| **开放媒体源与外挂字幕** *(v1.3)* | `mediaSources` / `mediaSubtitles` | 导入音视频 URL 自动解析封面、隔离会话登录态、清晰度与权益协商；播放器右侧 **伴读字幕** 一键拉取外挂字幕与转写 | 插件卡片点击 **自测**；支持开放媒体平台增强、Jellyfin/Emby 课程库与本地 Whisper.cpp 字幕 |
| **OAuth 授权与扩展字段** | `oauth` / 其余声明字段 | `oauth` 通过 `kinex://plugin-auth/<pluginId>` 完成 PKCE 回调；其余清单字段说明见 [API 手册](plugin-api/) | `pricingSources` / `relayEndpoints` / `studyPresets` 当前为预留清单字段，详见规范手册 |

> 注：内置题库 `.kxa` 密文仓、用户密钥与主同步流水线受宿主严格隔离保护，所有插件与 MCP 客户端均只能通过明确声明的权限接口交互。

```mermaid
flowchart TB
  PluginPkg[".kxplugin 扩展包<br/>8 大可运行域 · 最小权限"]
  DesktopAgent["桌面 AI 助手与 IDE<br/>11 款一键 + TRAE / Zed"]
  Validator["宿主校验与消毒网关<br/>防 CSS 注入 · 防 Shell"]
  McpSrv["本机 MCP Server<br/>127.0.0.1:45129 · 23 工具"]
  Inbox["AI 收件箱<br/>原文核验 · Ctrl+Z 撤销"]

  PluginPkg -->|"Plugin API v1.2"| Validator
  DesktopAgent <-->|"Streamable HTTP<br/>Bearer Token"| McpSrv
  McpSrv -->|"调研资料包 / 协作提案"| Inbox
```

<a id="quickstart"></a>
## 2. 安装成品扩展或本地调试打包

![在「设置 → 插件与扩展」中拖入 .kxplugin 安装并启用扩展](assets/dev01-plugins-settings.webp)

### 安装已验证扩展包（`.kxplugin`）

1. 在下方表格下载任意 `.kxplugin` 扩展包；
2. 打开 KineX → **设置** → **插件与扩展**，将 `.kxplugin` 文件直接拖入窗口（或点击 **选择文件**）；
3. 核对中文权限列表，勾选确认后点击 **安装** 并打开右侧开关；可随时点击卡片上的 **自测** 按钮验证插件是否连通并查看返回的 JSON 数据。

### 本地源码热加载与自定义打包

1. 在 **设置 → 插件与扩展** 底部展开 **高级 · 开发者本地调试**，填写包含 `manifest.json` 的本地目录路径即可实时测试；
2. 让 Coding Agent 读取本页配套的 [`/developers/llms.txt`](llms.txt)，即可直接按精确 Schema 生成规范的插件目录；
3. 调试完成后，将目录打包为 `.kxplugin`（标准 ZIP 格式，根目录包含 `manifest.json`）：

```bash
# macOS / Linux：打包为 .kxplugin 分发包
cd my-plugin && zip -r ../my-plugin.kxplugin manifest.json *.mjs

# Windows PowerShell：先打 zip 再改名为 .kxplugin
Compress-Archive -Path ./my-plugin/* -DestinationPath ./my-plugin.zip -Force
Move-Item ./my-plugin.zip ./my-plugin.kxplugin -Force
```

<a id="official-examples"></a>
## 3. 官方可下载实用扩展（8 款）

以下 8 款扩展均已通过多进程子进程集成测试并可立即安装使用：

| 扩展名称 | API 版本 | 核心能力 | 适用平台 | 下载安装包 |
| :--- | :---: | :--- | :---: | :--- |
| **暖纸护眼主题 v1.2.0** | v1.2 | `themes`（羊皮纸浅色 + 深棕护眼主题皮肤，覆盖底层画布、侧栏、弹窗与纸张底色） | 全平台 | [warm-study-paper-theme.kxplugin](plugins/warm-study-paper-theme.kxplugin) |
| **本地朗读桥接器（TTS）** | v1.2 | `readAloudProviders`（接入本地 Kokoro / GPT-SoVITS / Edge-TTS / OpenAI `/v1/audio/speech` 语音朗读） | Win / macOS | [local-tts-bridge.kxplugin](plugins/local-tts-bridge.kxplugin) |
| **Anki / Obsidian 笔记导出器** | v1.2 | `contentExporters`（将高亮、批注与 FSRS 闪卡导出为 Obsidian Callout `.md` 或 Anki `.tsv`） | Win / macOS | [anki-obsidian-exporter.kxplugin](plugins/anki-obsidian-exporter.kxplugin) |
| **术语词典与划词释义** *(新增)* | v1.2 | `lookupProviders`（内置常用学习科学/CS 术语库，并可配置本机 MDX/GoldenDict HTTP 服务接口） | Win / macOS | [term-dictionary-lookup.kxplugin](plugins/term-dictionary-lookup.kxplugin) |
| **公开播客 RSS 精读导入器** *(v1.1.0)* | v1.2 | `mediaSources` + `contentImporters`（支持播客 RSS 播放解析与离线/在线 Show Notes 导入） | Win / macOS | [podcast-rss-learner.kxplugin](plugins/podcast-rss-learner.kxplugin) |
| **自建 SearXNG / arXiv 检索源** | v1.1 | `searchProviders`（为 AI 对话接入自建 SearXNG 或 arXiv 文献检索并附带原文出处） | Win / macOS | [searxng-academic-search.kxplugin](plugins/searxng-academic-search.kxplugin) |
| **本机离线字幕生成器** | v1.1 | `mediaSubtitles`（基于本地 Whisper.cpp 为音视频课程生成非侵入式外挂时间轴字幕） | Win / macOS | [local-whisper-subtitles.kxplugin](plugins/local-whisper-subtitles.kxplugin) |
| **私有影音库连接器** | v1.1 | `mediaSources`（将局域网 Jellyfin / Emby 私有课程库导入主题封面与原生播放器） | Win / macOS | [jellyfin-private-media.kxplugin](plugins/jellyfin-private-media.kxplugin) |

<a id="security"></a>
## 4. 安全边界与工程护栏

- **严格校验权限与响应边界**：插件响应限制体积上限（`512 KiB`–`12 MiB`，支持多行或单行 JSON），自动清洗 HTML 注入标签、拦截 CSS 中的 `url()`/`expression()`/`@import`，并验证外链域名必须匹配声明的 `allowedHosts`；
- **严禁调用 Shell 解释器**：`stdio` 插件禁止调用 `cmd` / `powershell` / `bash` / `sh` 等外壳解释器，仅允许直接启动明确的可执行程序（如 `node`、`python` 或独立 Rust/Go 二进制文件）；
- **凭据隔离与无破坏修改**：`.kxa` 自测密文仓与宿主密钥链不可被读取，插件仅能通过 `req.secrets` 读取自身 `kinex.secret.plugin.<id>.*` 独立凭据；
- **连续失败自动熔断**：任何插件连续失败 3 次自动停用并记录清晰诊断信息，防止影响主界面交互或手写笔 120Hz 响应。
