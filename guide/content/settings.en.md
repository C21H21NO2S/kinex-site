# Account, Settings, Stylus, Gestures, Shortcuts & FAQ

Passwordless account login with 14-day relayed offline verification, feedback & public roadmap, About & signed auto-updates, all 15 settings tabs, multi-color semantic diagnostic console, stylus side-button & 5-area touch gestures, plus complete macOS and Windows keyboard shortcuts and FAQ.

<a id="account"></a>
## 1. KineX Account, Activation Codes & Relayed Offline Verification

<video controls preload="none" playsinline poster="assets/en/v07-account.webp">
  <source src="assets/en/v07-account-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v07-account-h264.mp4" type="video/mp4">
</video>

*Sign in with a 6-digit email verification code to manage activation codes and up to 5 linked devices.*

![Settings -> Account pane showing sign-in, activation code redemption, and linked devices](assets/en/p18-account.webp)

*Your KineX account **never stores your notes, books, or whiteboards**—it verifies entitlements, device seats, and feedback threads only.*

### Code Stacking & 14-Day Cross-Device Verification Relay

- **Non-Overlapping Code Stacking**: Term activation codes add full calendar months sequentially without losing overlapping days; codes redeemed during public beta begin counting only after the beta period concludes.

```mermaid
flowchart LR
    PC["Online PC<br/>Renews daily"] -->|Relays signed<br/>entitlement| ACC["Account Service"]
    ACC --> PC
    PC -->|Syncs to| TAB["LAN-Only Tablet"]
    TAB -->|Auto-adopts| OK["Tablet stays active"]
```

- **14-Day Offline Window & LAN Relay**: Online devices automatically refresh a rolling 14-day offline window each day (showing a gentle notice at `≤3` days remaining). A LAN-only tablet never needs direct internet access as long as it syncs periodically with an online computer signed into the same account.

| Entitlement Tier | Included Capabilities |
| :--- | :--- |
| **Free Core (Works Without Sign-In)** | **Local reading theme management**, **multi-format document reading**, **Gel Pen whiteboards**, **14-platform online video cover cards & inline playback**, **search**, and **`.kinex` / `.zip` local backup & import** |
| **Subscription Features** | Multi-device E2EE Cloud/WebDAV/LAN Sync, artistic pressure brushes & Hold-to-Shape, structure-tree orchestration / multi-board / connectors / Paper cards, multi-format whiteboard exports, local & OpenList media playback, Read-Aloud, FSRS Flashcards & Incremental Reading, Web Import, Synced Recording, AI Study / Chat / Learning Paths / Local MCP, and Extensions |

<a id="feedback"></a>
## 2. Feedback & Public Product Roadmap

![Feedback dialog for submitting diagnostics and issue reports](assets/en/p19-feedback.webp)

*Open **Settings › Feedback** to send private **Bug Reports** (with optional system info and automatically redacted logs) or public **Feature Suggestions** (with live duplicate detection).*

![Feature suggestions and public product roadmap inside KineX](assets/en/p19-roadmap.webp)

*Approved suggestions open for community voting and sync to the public [Updates & Roadmap](https://kinexnote.com/updates/) board across Planned, In Progress, and Shipped columns.*

<a id="updates"></a>
## 3. About Page, Signed Updates & Rich Markdown Changelogs

![Settings -> General tab showing language switcher and simultaneous boards limit](assets/en/p20-version.webp)

*Open **Settings › About** to check or install signed updates (with automatic mirror links if primary downloads fail), copy runtime specs, inspect open-source notices, and read formatted Markdown release notes complete with callouts, nested lists, and dual-platform shortcut tables (mirrored in the top notification tray and update modal).*

- **Automatic Pre-Upgrade Backups**: Before in-app updates, manual overwrite installs, or schema upgrades, KineX saves a deduplicated **Pre-upgrade backup** retained for 14 days by default (adjustable under **Settings › Data › Advanced**, or star any checkpoint in **Data History** to keep permanently).

<div class="gd-callout info">
  <strong>Safe Upgrade Reminder</strong>
  <span>Always <strong>install updates directly over your existing app or use in-app updates—never uninstall first</strong>. Bind a local Workspace Folder or enable sync on desktop; on phones and tablets, export a <code>.zip</code> archive or sync before uninstalling, since mobile OSes delete app-private storage on uninstall.</span>
</div>

<a id="settings"></a>
## 4. All 15 Settings Panes & Semantic Diagnostic Console

Press `⌘,` (macOS) / `Ctrl+,` (Windows) to access all **15 settings tabs**:

| Settings Tab | Key Controls |
| :--- | :--- |
| **General** | UI language (`简体中文 / English`), simultaneous open whiteboards (`Auto / 2–4`), **Action History & Undo** (`30/50/100/200` step cap, cross-restart retention & stroke grouping), smooth scroll/zoom tuning, and **Developer & Diagnostics** |
| **Reading** | Reader wake lock (`10-min` idle release), default Excerpt Target (`Tree / Group`), web-image localization prompt, Dictionary (`Bing / Youdao / Custom {q}`), TXT regex chapter rules, and per-site web extraction rules |
| **Read-Aloud** | Speech engine & voice, speed/pitch, local/LAN endpoints, 5 content skip filters, synced Pronunciation Dictionary, desktop mini-window, global hotkeys, and local Opus cache |
| **Appearance** | Theme (`System / Light / Dark` synced live to native macOS main & detached windows), Light (`Neutral / Warm`) & Dark (`Neutral / Slate`), cover style, **Custom Reading Fonts** (up to 32 E2EE-synced fonts), frosted menu fidelity, plus mobile immersive fullscreen & 7 auto-hide toggles |
| **Shortcuts** | 7 keyboard categories + **Pointer & Modifiers** tab; **auto-expanding non-truncating shortcut fields**, live search by pressing `Enter`, `Shift+Enter`, `F1`–`F24`, or modifiers directly, one-click in-app conflict jump, and **OS / third-party desktop app shortcut collision alerts** |
| **Stylus** | Android low-latency Wet Ink toggle, external tablet side-key capture, and 4 surfaces × 5 side-button/tail mappings |
| **Touch Gestures** | Whiteboard 1-finger vs. 2-finger pan, multi-tap mode, 5-area gesture bindings, Android volume-key paging, and interactive gesture tour |
| **Search Index** | Scoped build/pin/pause, local memory budget, external OCR / transcript JSON import, and LAN WebRTC index pairing |
| **AI & Agent** | Default model routing, Ollama & API keys, plugin rate guard, Offline / LAN Privacy Lock, Local MCP Server, LAN AI Relay, and 180-day billing dashboard |
| **Plugins & Extensions** | Drag-and-drop `.kxplugin` installer, permission audit, one-click Self-Test, generated config forms, 3-failure circuit breaker, and local folder hot-reload |
| **Sync** | KineX Realtime / S3 / WebDAV / Zero-Config LAN Direct Sync, `KX2` keys, schedule & LAN acceleration, sync diff inspector, and cloud garbage collection |
| **Data** | Workspace folder management, 7-bucket storage breakdown, 30-day Trash, `.kinex` & `.zip` archives, pre-upgrade backup retention, default Card Share templates, and two-tier data reset |
| **Account / Feedback / About** | Email OTP & 5-device seats, bug reports & roadmap voting, signed updates, and sanitized diagnostic export |

### Developer Mode & Multi-Color Semantic Console

![Settings -> General -> Developer & Diagnostics showing toggle and redacted diagnostic export](assets/en/p27-developer-diagnostics.webp)

*Expand **Developer & Diagnostics** at the bottom of **Settings › General** (off by default):*

- **Multi-Color Semantic Console**: Once enabled on desktop, press `⌘⌥I` or `F12` (macOS) / `F12` or `Ctrl+Shift+I` (Windows) to open DevTools. Runtime logs use clean English phrasing with subsystem and data-type color highlighting—**reserving red strictly for genuine errors and amber for warnings** so normal diagnostics never look like failures.
- **One-Click Copy All & Redacted Save As**: Right-click inside the built-in live console panel for **Copy All Console Logs** or **Save Console Log As…** (also available via `⇧F12` / `Shift+F12`, the macOS **File** menu, or `…` top-right—automatically stripping API keys, tokens, auth headers, URL credentials, and local OS usernames). Native `⌘A` Select All, `⌘C` Copy All, and right-click **Save Selected** also work seamlessly inside detached or docked macOS `Web Inspector` windows.

<div class="gd-signpost">
  <div>
    <small>PLUGINS & API · DEVELOPERS</small>
    <strong>Need <code>.kxplugin</code> installation steps, Plugin API v1.3 specs, or Local MCP docs?</strong>
    <p>Visit the Developers Hub to install 8 official plugins, author custom extensions, or connect Cursor, Claude Desktop, Codex, and TRAE.</p>
  </div>
  <a class="gd-btn" href="../../developers/">Open Plugins & API Docs →</a>
</div>

<a id="gestures"></a>
## 5. Stylus Side Buttons, Android Wet Ink & Touch Gestures

![Settings -> Touch Gestures configuration](assets/en/p21-gestures.webp)

### Stylus Side Buttons & Pen Tail Defaults (`Settings › Stylus`)

- **Android Low-Latency Wet Ink**: Enabled by default in the installed Android app for Fountain, Gel, Pencil, and Highlighter across Whiteboard, PDF, and Media Player.
- **Hover Click vs. Hold-While-Writing**: Clicking a side button while hovering triggers an instant action; **holding a side button while drawing** switches tools temporarily for *that stroke only* (such as temporary Eraser or Lasso) and restores your active pen on lift. External drawing tablets can record driver-mapped keys exclusively for stylus triggers.

| Surface | Side Button 1 Click | Side Button 1 Hold-Write | Side Button 2 Click | Side Button 2 Hold-Write | Pen Tail |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Whiteboard** | Undo | Temporary Eraser | Redo | Freehand Lasso | Temporary Eraser |
| **Reader** | Undo | Temporary Eraser | Redo | Temporary Highlight | Temporary Eraser |
| **Media Player** | *(Customizable)* | Temporary Eraser | *(Customizable)* | *(Customizable)* | Temporary Eraser |
| **Flashcards** | *(Customizable)* | *(Customizable)* | *(Customizable)* | *(Customizable)* | *(Customizable)* |

### Touch Gestures Across All 5 Surfaces (`Settings › Touch Gestures`)

| Surface | Active Touch Defaults | Customizable Extra Slots |
| :--- | :--- | :--- |
| **Whiteboard** | **2-Finger Drag** Pan canvas (switchable to 1-Finger Pan)<br/>**2-Finger Tap** Undo · **3-Finger Tap** Redo<br/>**Double-Tap Blank** Canvas Overview / Reset Zoom<br/>**Selection Rail "Multi-select"** Tap cards to add/remove continuously<br/>**Long-Press Card + Keep Dragging** Live touch tree restructuring | 4-Finger Tap, 2-Finger Hold, 3-Finger Swipe Up/Down, 4-Finger Left/Right, separate double/triple multi-taps |
| **Reader** | **Left→Right / 2-Finger Right Swipe** Materials·Outline·Notes drawer<br/>**Right→Left / 2-Finger Left Swipe** AI Study·Chat Hub<br/>**2-Finger Parallel Drag** Scroll pages while annotation tools are active<br/>**2-Finger Tap** Undo · **3-Finger Tap** Redo<br/>**Center Tap** Reading Bar · **Double-Tap Blank** Fit Width (or Select Sentence) | 4-Finger Tap, 2-Finger Hold, custom 2-Finger Left/Right commands, 3-Finger Up/Down, 4-Finger Left/Right, Android volume-key paging |
| **Media Player** | **Tap Stage** Play/Pause · **Double-Tap Stage** Fullscreen<br/>**2-Finger Tap** Undo Screen Ink · **3-Finger Tap** Redo Ink | 4-Finger Tap, 2-Finger Hold, 2-Finger 4-Way Swipes, 2-Finger Pinch/Spread, 3-Finger Up/Down |
| **Flashcards** | **2-Finger Tap** Undo last rating<br/>**Draggable Top-Left Float Button** Toggle Organizer Tree | 3/4-Finger Tap, 2-Finger Hold, 2/3-Finger Swipes, tap card blank space or swipe card left/right |
| **Global Switching** | **Phone Top Strip Swipe** 100% Reader ⇄ 100% Whiteboard<br/>**3-Finger Horizontal Swipe** Switch pane · **3-Finger Spread / Pinch** 100% / Split<br/>**Far-Left Edge Right Swipe** Home · **Upper-Right Edge Left Swipe** AI Hub | Every slot can bind to area commands or custom key chords |

<a id="shortcuts"></a>
## 6. Complete Desktop Keyboard Shortcuts (macOS & Windows)

Open **Settings › Shortcuts** to inspect or rebind any shortcut: click any auto-sizing key field on the right to record a new chord (`Esc` or clicking outside cancels), or press `Enter`, `Shift+Enter`, `F1`–`F24`, or modifiers directly inside the search box to filter. KineX uses comfortable one-handed `⌘⌥` (macOS) / `Ctrl+Alt` (Windows) defaults throughout—with zero awkward `Alt+Shift` default bindings.

### High-Frequency Essentials

| Scope | Action | macOS | Windows |
| :--- | :--- | :--- | :--- |
| **Global & Search** | Open Settings | `⌘,` | `Ctrl+,` |
| | Find in Active Document or Whiteboard | `⌘F` | `Ctrl+F` |
| | Global Search / Global Favorites | `⌘⇧F` / `⌥F` | `Ctrl+Shift+F` / `Alt+F` |
| | Open Visual Action History Panel | `⌥H` | `Alt+H` |
| **Layout & Panels** | 100% Reader / 100% Whiteboard / Restore Split | `⌥1` / `⌥2` / `⌥A` | `Alt+1` / `Alt+2` / `Alt+A` |
| | Focus Hovered Pane / Switch to Other Pane | `⌥Q` | `Alt+Q` |
| | Flip Split Axis / **Swap Reader & Whiteboard Sides** | `⌥\` / `⌘⌥\` | `Alt+\` / `Ctrl+Alt+\` |
| | Materials / Outline / Notes / Boards List | `⌥M` / `⌥O` / `⌥N` / `⌥W` | `Alt+M` / `Alt+O` / `Alt+N` / `Alt+W` |
| | AI Study / Global AI Chat / Learning Path | `⌥S` / `⌘⇧L` / `⌥P` | `Alt+S` / `Ctrl+Shift+L` / `Alt+P` |
| **Whiteboard Core** | Pin / Unpin Excerpt Parent | `⌘⌥P` | `Ctrl+Alt+P` |
| | Outline Folding (Level 1 folds node, repeat expands; `~` expands all) | `⌘⌥1` – `⌘⌥6` / `⌘⌥~` | `Ctrl+Alt+1` – `Ctrl+Alt+6` / `Ctrl+Alt+~` |
| | Group Selection / Ungroup | `⌘G` / `⌘⇧G` | `Ctrl+G` / `Ctrl+Shift+G` |
| | Lock / Unlock Entire Whiteboard / Unlock All Items | `⌘⌥L` / `⌘⌥U` | `Ctrl+Alt+L` / `Ctrl+Alt+U` |
| | Hand-Drawn Quick Link / Toggle Smart Alignment Guides | `L` / `⌘⌥G` | `L` / `Ctrl+Alt+G` |
| | Canvas Overview / **Toggle Overview ↔ Previous View** | `Z` / `⇧Z` | `Z` / `Shift+Z` |
| **Reader & Recall** | Reader Tools (Text / Auto-Excerpt / Pen / Highlight / Eraser / Rect / Select) | `T / A / B / H / E / R / M` | `T / A / B / H / E / R / M` |
| | Make Topic / Make Item from Selection | `⌥X` / `⌥Z` | `Alt+X` / `Alt+Z` |
| | Reveal Flashcard Answer / Grade 1–4 / Toggle Organizer Tree | `Space` / `1`–`4` / `⌥T` | `Space` / `1`–`4` / `Alt+T` |

<details class="gd-fold">
<summary>Expand: Complete 8-Category Keyboard & Pointer Modifier Reference (120+ Bindings)</summary>
<div class="gd-fold-body">

#### 1. General, Workspace Layout & Panels

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Find in Active Pane (`↩` / `⇧↩` next/previous) | `⌘F` | `Ctrl+F` |
| Global Search Across Workspace | `⌘⇧F` | `Ctrl+Shift+F` |
| Open Settings | `⌘,` | `Ctrl+,` |
| 100% Reader (press again for split) | `⌥1` | `Alt+1` |
| 100% Whiteboard (press again for split) | `⌥2` | `Alt+2` |
| Restore Side-by-Side Split | `⌥A` | `Alt+A` |
| Focus Hovered Pane / Switch to Other Pane | `⌥Q` | `Alt+Q` |
| Toggle Left-Right / Top-Bottom Split Axis | `⌥\` | `Alt+\` |
| Swap Reader and Whiteboard Sides | `⌘⌥\` | `Ctrl+Alt+\` |
| Materials / Outline / Notes Sidebar (`←/→` flips tabs while hovered) | `⌥M` / `⌥O` / `⌥N` | `Alt+M` / `Alt+O` / `Alt+N` |
| Boards List (restores split from 100% Reader) / Global Favorites | `⌥W` / `⌥F` | `Alt+W` / `Alt+F` |
| AI Study / AI Chat / Learning Path / Action History | `⌥S` / `⌘⇧L` / `⌥P` / `⌥H` | `Alt+S` / `Ctrl+Shift+L` / `Alt+P` / `Alt+H` |
| Toggle DevTools / Save Console Log As (when Developer Mode is ON) | `⌘⌥I` (or `F12`) / `⇧F12` | `F12` (or `Ctrl+Shift+I`) / `Shift+F12` |

#### 2. Reader Tools, Zoom & Annotations

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Text Select / Auto-Excerpt / Pen / Highlighter / Eraser / Rectangle / Select | `T / A / B / H / E / R / M` | `T / A / B / H / E / R / M` |
| Make Topic / Make Item from Selection | `⌥X` / `⌥Z` | `Alt+X` / `Alt+Z` |
| Undo / Redo Annotation | `⌘Z` / `⌘⇧Z` (or `⌘Y`) | `Ctrl+Z` / `Ctrl+Shift+Z` (or `Ctrl+Y`) |
| Delete Selected PDF Mark / Cancel Selection or Shape | `Delete` / `Esc` | `Delete` / `Esc` |
| Zoom In / Zoom Out / Fit Page Width | `⌘=` / `⌘-` / `⌘0` (or `Z`) | `Ctrl+=` / `Ctrl+-` / `Ctrl+0` (or `Z`) |
| Jump to Page Number (PDF) | `⌘G` | `Ctrl+G` |
| Submit Comment / Close Comment Popover | `⌘↩` / `Esc` | `Ctrl+Enter` / `Esc` |
| Turn Pages in Paginated Reader | `←` `→` / `Space` / `⇧Space` / `PageUp` `PageDown` | `←` `→` / `Space` / `Shift+Space` / `PageUp` `PageDown` |

#### 3. Whiteboard Canvas, Grouping, Layers & Locking

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Move / Text(Paper) / Pen / Highlighter / Eraser / Select | `V / T / B / H / E / M` | `V / T / B / H / E / M` |
| Quick Hand-Drawn Link (`Backspace` repicks start) / Smart Guides | `L` / `⌘⌥G` | `L` / `Ctrl+Alt+G` |
| Undo / Redo | `⌘Z` / `⌘⇧Z` (or `⌘Y`) | `Ctrl+Z` / `Ctrl+Shift+Z` (or `Ctrl+Y`) |
| Select All / Copy / Paste / Duplicate / Delete | `⌘A` / `⌘C` / `⌘V` / `⌘D` / `Delete` | `Ctrl+A` / `Ctrl+C` / `Ctrl+V` / `Ctrl+D` / `Delete` |
| Group Selection / Ungroup Selection | `⌘G` / `⌘⇧G` | `Ctrl+G` / `Ctrl+Shift+G` |
| Bring to Front / Send to Back / Forward / Backward | `⌘]` / `⌘[` / `⌘⇧]` / `⌘⇧[` | `Ctrl+]` / `Ctrl+[` / `Ctrl+Shift+]` / `Ctrl+Shift+[` |
| Lock Selection / Unlock Selection or Hovered Item / Unlock All | `⌘2` / `⌘⇧2` / `⌘⌥U` | `Ctrl+2` / `Ctrl+Shift+2` / `Ctrl+Alt+U` |
| Lock / Unlock Entire Current Whiteboard | `⌘⌥L` | `Ctrl+Alt+L` |
| Canvas Overview / Toggle Overview ↔ Previous View / Zoom to Selection | `Z` / `⇧Z` / `⇧2` | `Z` / `Shift+Z` / `Shift+2` |
| Zoom In / Out Around Pointer / Reset Zoom Percentage | `⌘=` / `⌘-` / `⌘0` | `Ctrl+=` / `Ctrl+-` / `Ctrl+0` |
| Center View (bottom-right button; optional custom shortcut) | *(Customizable)* | *(Customizable)* |
| Go to Parent Whiteboard / Enter Sub-board or Open Material | `⌥↑` / `↩` | `Alt+↑` / `Enter` |
| Nudge Selection (1 unit / 10 units) | `Arrows` / `⇧ + Arrows` | `Arrows` / `Shift + Arrows` |

#### 4. Whiteboard Structure Trees, Pinned Parent & Multi-Level Outline Folding

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Demote Node (Indent) / Promote Node (Outdent) | `Tab` / `⇧Tab` | `Tab` / `Shift+Tab` |
| Move Sibling Up / Move Sibling Down | `⌘↑` / `⌘↓` | `Ctrl+↑` / `Ctrl+↓` |
| Insert Child Node / Insert Parent Node (auto obstacle avoidance) | `⌘↩` / `⌥↩` | `Ctrl+Enter` / `Alt+Enter` |
| Insert Sibling Below / Insert Sibling Above | `↩` / `⇧↩` | `Enter` / `Shift+Enter` |
| Collapse / Expand Current Subtree | `⌘/` (or `⌥ + Click`) | `Ctrl+/` (or `Alt + Click`) |
| Select Node & Subtree / Select Whole Structure Tree | `⌘⇧A` / `⌥⇧⌘A` | `Ctrl+Shift+A` / `Ctrl+Alt+Shift+A` |
| Pin / Unpin Excerpt Parent | `⌘⌥P` | `Ctrl+Alt+P` |
| Collapse to Level 1 (fold current node; press again to expand in place) | `⌘⌥1` | `Ctrl+Alt+1` |
| Expand to Outline Levels 2 – 6 (press active level again to expand all) | `⌘⌥2` – `⌘⌥6` | `Ctrl+Alt+2` – `Ctrl+Alt+6` |
| Expand All Outline Levels | `⌘⌥~` | `Ctrl+Alt+~` |
| Fold / Expand Current Card Body | `⌘⌥↩` | `Ctrl+Alt+Enter` |
| Fold / Expand All Descendant Card Bodies | `⌘⌥[` / `⌘⌥]` | `Ctrl+Alt+[` / `Ctrl+Alt+]` |

#### 5. In-Card Block-Mode Markdown Editor

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Bold / Italic / Underline / Strikethrough | `⌘B` / `⌘I` / `⌘U` / `⌘⇧X` | `Ctrl+B` / `Ctrl+I` / `Ctrl+U` / `Ctrl+Shift+X` |
| Inline Code / Clear Inline Formatting | ``⌘` `` / `⌘Space` | ``Ctrl+` `` / `Ctrl+Space` |
| Text Color / Highlight Color | `⌘⌥C` / `⌘⌥H` | `Ctrl+Alt+C` / `Ctrl+Alt+H` |
| Superscript / Subscript / `<kbd>` Keycap / Inline LaTeX Math | `⌘⌥=` / `⌘⌥-` / `⌘⌥K` / `⌘⌥M` | `Ctrl+Alt+=` / `Ctrl+Alt+-` / `Ctrl+Alt+K` / `Ctrl+Alt+M` |
| Insert or Edit Link (applies clipboard URL immediately) | `⌘K` | `Ctrl+K` |
| Move Current Block (or List Item) Up / Down | `⌘⌥↑` / `⌘⌥↓` | `Ctrl+Alt+↑` / `Ctrl+Alt+↓` |
| Open 14-Item Slash Command Menu | `/` at line start | `/` at line start |
| Save & Exit Card Edit / Submit Math Block or Comment | `Esc` / `⌘↩` | `Esc` / `Ctrl+Enter` |

#### 6. Flashcards, Incremental Reading & Recording

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Reveal Answer / Grade 1–4 | `Space` / `1` – `4` | `Space` / `1` – `4` |
| Skip This Round / Snooze (returns after 5 cards) | `N` / `S` | `N` / `S` |
| Mark or Jump to Independent Reading Point | `M` | `M` |
| Undo Last Rating / Exclude Card from Review | `⌘Z` / `⌘D` | `Ctrl+Z` / `Ctrl+D` |
| Derive Topic / Derive Item | `⌥X` / `⌥Z` | `Alt+X` / `Alt+Z` |
| Toggle Left Flashcard Organizer Tree | `⌥T` | `Alt+T` |
| Recorder Play-Pause / Add Bookmark / Bind Current Time | `Space` / `⌥B` / `⌥L` | `Space` / `Alt+B` / `Alt+L` |

#### 7. Read-Aloud & Media Player

| Action | macOS | Windows |
| :--- | :--- | :--- |
| Read-Aloud: Play / Pause (optional Global OS hotkey on desktop) | `⌘⌥Space` | `Ctrl+Alt+Space` |
| Read-Aloud: Previous / Next / Replay Current Sentence | `⌘⌥←` / `⌘⌥→` / `⌘⌥↓` | `Ctrl+Alt+←` / `Ctrl+Alt+→` / `Ctrl+Alt+↓` |
| Read-Aloud: Speed `-0.05` / `+0.05` | `⌘⌥-` / `⌘⌥=` | `Ctrl+Alt+-` / `Ctrl+Alt+=` |
| Read-Aloud: Excerpt Sentence / Paragraph / Toggle Mini-Window | `⌘⌥E` / `⌘⌥⇧E` / `⌘⌥F` | `Ctrl+Alt+E` / `Ctrl+Alt+Shift+E` / `Ctrl+Alt+F` |
| Player: Play-Pause / Mute / Volume Up & Down | `Space` / `M` / `↑` `↓` | `Space` / `M` / `↑` `↓` |
| Player: Seek ±5s / ±30s / ±1 Frame | `←` `→` / `⇧←` `⇧→` / `,` `.` | `←` `→` / `Shift+←` `Shift+→` / `,` `.` |
| Player: Previous / Next / Replay Subtitle Cue | `A` / `D` / `R` | `A` / `D` / `R` |
| Player: Speed Down / Up / Reset `1.0×` | `[` / `]` / `\` | `[` / `]` / `\` |
| Player: Subtitles / Fullscreen / Frame Mark / Timestamp / Screen Ink | `C` / `F` / `S` / `T` / `P` | `C` / `F` / `S` / `T` / `P` |
| Player: Set Point A / Set Point B / Toggle A–B Loop | `I` / `O` / `L` | `I` / `O` / `L` |

#### 8. Pointer, Stylus & Touch Modifiers (Customizable in "Settings › Shortcuts › Pointer & Modifiers")

| Interaction | macOS | Windows | Touch & Stylus Counterpart |
| :--- | :--- | :--- | :--- |
| **Whiteboard Click-Toggle Multi-Select** | `⌘ + Left-Click` | `Ctrl + Left-Click` | Enable **Multi-select** on Selection Rail and tap cards |
| **Whiteboard Smooth Drag-Zoom** | `⌘ + Left-Drag` / Wheel | `Ctrl + Left-Drag` / Wheel | 2-finger pinch-zoom |
| **Whiteboard Quick Marquee / Lasso** | `⌥ + Drag` / `⌘⌥ + Drag` | `Alt + Drag` / `Ctrl+Alt + Drag` | 1-finger marquee (in 2-finger pan mode) or stylus lasso |
| **Whiteboard Live Tree Restructuring** | `⌥ + Drag` card | `Alt + Drag` card | Long-press card until menu opens, then keep dragging |
| **Whiteboard Detach Single Child Node** | `⇧ + Drag` unselected child | `Shift + Drag` unselected child | Context menu › Size & Layout › Detach Subtree |
| **Whiteboard Quick Card / Group Fold** | `⇧ + Left-Click` | `Shift + Left-Click` | 2-finger double-tap card, or tap collapse handle |
| **Whiteboard Move in Far Overview** | `⇧ + Drag` | `Shift + Drag` | Press and hold ~`0.3 s` on card/group, then slide |
| **Reader Temporary Highlight / Eraser** | `⌘ + Left-Drag` / `⌥ + Left-Drag` | `Ctrl + Left-Drag` / `Alt + Left-Drag` | Stylus side-button hold-write or pen-tail eraser |
| **Reader Continuous Stylus-Tip Zoom** | `⌘ + Stylus Drag` | `Ctrl + Stylus Drag` | 2-finger pinch-zoom |

</div></details>

<a id="faq"></a>
## 7. Frequently Asked Questions (FAQ)

### Workspace, Whiteboard & Stylus Input
- **Where are Sync, Recording, or Action History?**  
  Open **`…` (More)** at the top-right to launch or pin any tool to your header; press `⌥H` (macOS) / `Alt+H` (Windows) anytime to open Action History directly.
- **Why won't Watercolor or Crayon draw on open canvas?**  
  Both brushes simulate physical paper grain absorption and write **exclusively inside Paper cards** (use the `Text / Paper` tool or right-click a text card → **Convert to Paper Card**).
- **Why doesn't my mouse or finger draw ink in the Pen tool?**  
  **Mouse / Touch Ink** defaults to OFF so fingers and mice can drag cards and box-select effortlessly while hardware styluses write immediately; toggle **Mouse / Touch Ink** ON inside the Pen drawer whenever you want finger/mouse drawing.
- **How do I expand a folded outline back to its exact pre-collapse card positions?**  
  Press the **same active outline level shortcut a second time** (for instance, press `⌘⌥1` / `Ctrl+Alt+1` again after collapsing a node, or press `⌘⌥~` / `Ctrl+Alt+~` to expand all)—every node restores to its exact pre-collapse coordinates.

### Reading, AI, Plugins & Media
- **Where is AI Translation?**  
  Temporarily hidden while the bilingual side-by-side translation engine is being rebuilt.
- **Which features work for free without signing in or subscribing?**  
  Six core capabilities work without an account or subscription: **local theme management**, **multi-format reading**, **Gel Pen whiteboards**, **14-platform online video cards & playback**, **search**, and **`.kinex` / `.zip` backup & import**. Sync, artistic brushes, advanced tree tools & exports, Flashcards, Read-Aloud, Recording, AI tools, and Plugins require an active subscription.
- **Can external MCP assistants read `.kxa` quiz answers or API keys?**  
  No—encrypted `.kxa` vaults and device credentials are physically excluded from the MCP protocol layer.
- **Why won't a scanned PDF read aloud or return text search hits?**  
  Image-only scans lack an embedded text layer (KineX does not run heavy background OCR silently); crop passages with **Rectangle (`R`)** or import an external OCR JSON layer under **Settings › Search Index**.

### Sync, Cloud Buckets & Safe Upgrades
- **Tencent Cloud COS fails on the "Conditional Write" test step—how do I fix it?**  
  Ensure your COS bucket is a **Standard single-AZ bucket without Multi-AZ and without Bucket Versioning enabled**, and paste the bucket/endpoint URL directly so KineX normalizes region and bucket parameters automatically.
- **Why are OneDrive, Dropbox, iCloud Drive, Google Drive, and Nutstore folders blocked for Workspaces?**  
  Third-party sync daemons lock or replace database files mid-write and risk corruption. Keep workspaces on a normal local disk and sync across devices with KineX's built-in E2EE Sync or LAN Direct Sync.
- **What is the safest way to update KineX?**  
  **Install directly over your current app or use in-app updates—never uninstall first** (KineX creates a 14-day pre-upgrade restore point automatically). On phones and tablets, always export a `.zip` archive or finish syncing before uninstalling.
