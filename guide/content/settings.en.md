# Account, Settings, Stylus, Gestures, Shortcuts & FAQ

Account OTP login and 14-day relayed verification, feedback & About updates, all 15 settings tabs, stylus side buttons & Android wet ink, 5-area touch gestures, 120+ keyboard shortcuts, and FAQ.

<a id="account"></a>
## 1. Account, Activation Codes & Periodic Verification

<video controls preload="none" playsinline poster="assets/en/v07-account.webp">
  <source src="assets/en/v07-account-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v07-account-h264.mp4" type="video/mp4">
</video>

*Passwordless 6-digit email OTP sign-in (with PoW anti-abuse & explicit Terms/cross-border consent), 5-device seat management, and activation codes.*

![Settings -> Account pane showing sign-in, activation code redemption, and linked devices](assets/en/p18-account.webp)

*Your KineX account **never stores your notes**—it manages entitlements, up to **5 linked devices** (with yearly remote sign-out quotas), and feedback submissions.*

### Activation Codes & 14-Day Relayed Verification

- **Code Stacking**: Term codes calculate in calendar months and **stack consecutively without overlap**; codes redeemed during public beta begin counting only after the beta ends.

```mermaid
flowchart LR
    PC["Online PC<br/>Renews daily"] -->|Relays signed<br/>entitlement| ACC["Account Service"]
    ACC --> PC
    PC -->|Syncs to| TAB["LAN-Only Tablet"]
    TAB -->|Auto-adopts| OK["Tablet stays active"]
```

- **14-Day Verification Relay**: Online devices renew daily for 14 days (gentle warning at `≤3` days left). Any constantly online device relays signed renewal over sync to offline/LAN-only tablets on the same account.
- **Free Core vs. Subscription Features**:

| Tier | Included Features |
| :--- | :--- |
| **Free Core (Works Without Sign-In or Subscription)** | **Local theme management**, **multi-format reading**, **Gel Pen whiteboard**, **online video cards** (14 platforms), **search**, and **`.kinex`/`.zip` backup & import** |
| **Subscription Features** | All other advanced capabilities beyond the 6 core features above, including: Cloud/WebDAV/LAN Sync, artistic brushes beyond Gel Pen & Hold-to-Shape, whiteboard structure/multi-board/hand-drawn links/paper cards, local/OpenList media playback, Read-Aloud, Flashcards & IR, Web Import & HTML→MD, Linked Recording, Whiteboard Exports (Markdown / Obsidian / SiYuan / PDF / Images), AI Study / Chat / Roadmap / Local MCP, and Extensions |

- Account actions include **Sign Out** (local data untouched), **Export Account Data** (JSON), and **Delete Account** (email OTP confirmed).

<a id="feedback"></a>
## 2. Feedback & Public Roadmap

![Feedback dialog for submitting diagnostics and issue reports](assets/en/p19-feedback.webp)

*Open **Settings → Feedback** to submit private **Bug Reports** (optionally attaching device info & redacted error logs) or public **Feature Suggestions** (live duplicate check, permanent nickname/anonymity options, rate-limited to 5/hr & 10/day).*

![Feature suggestions and public product roadmap inside KineX](assets/en/p19-roadmap.webp)

*Approved suggestions open for voting and appear on the [Updates & Roadmap](https://kinexnote.com/updates/) board with email digests on status changes.*

<a id="updates"></a>
## 3. About Page, Auto-Updates, Open-Source Notices & Notifications

![Settings -> General tab showing language switcher and simultaneous boards limit](assets/en/p20-version.webp)

*Version checks and auto-updates live in **Settings → About**: checks on launch and daily with signature verification, plus automatic fallback mirror links if downloads fail. **Settings → About** also gathers **Download latest**, **Full changelog**, copyable **Runtime info & sanitized diagnostic export**, website/legal/community links, and **open-source notices**. Desktop notification bars can be dragged or nudged (`Alt+Arrow` 8 px) and stay clear while inking.*

- **Pre-Upgrade Auto-Protection**: Before in-app updates, manual overwrite upgrades, or schema migrations, KineX automatically saves a deduplicated **Pre-upgrade backup** retained for **14 days** by default (configurable to `7 / 14 / 30 days` or toggled off under **Settings → Data → Advanced → Version history**; star in **Data History → Protected** to keep forever).

<div class="gd-callout info">
  <strong>Safest Way to Upgrade</strong>
  <span>① <strong>For regular updates, install directly over the app or use in-app updates—never uninstall first</strong>; ② <strong>On desktop</strong>, bind a local Workspace Folder (outside real-time cloud drives) or enable sync; ③ <strong>On phones & tablets</strong>, uninstalling clears private storage—always export a <code>.zip</code> archive or sync before uninstalling or downgrading; ④ Android debug builds use an isolated data directory separate from release builds.</span>
</div>

<a id="settings"></a>
## 4. All 15 Settings Panes & Developer Diagnostics

Press **`Ctrl + ,`** to configure **15 settings tabs**:

| Tab | Key Options |
| :--- | :--- |
| **General** | Language (`简体中文 / English`), Simultaneous whiteboard limit (`Auto / 2–4`), **Smooth Scroll & Zoom (independent Scroll/Zoom tuning, Crisp/Balanced/Silky presets, live test pad & trackpad passthrough)**, **Developer & Diagnostics** |
| **Reading** | Keep screen awake (10-min idle timeout), default Excerpt Target (`Tree / Group`), Dictionary (`Bing / Youdao / Custom {q}`), **12 TXT chapter regex rules** (+ presets), **Per-site web extraction rules** (8 presets) |
| **Read-Aloud** | Engine & voice, speed/pitch/volume, local/LAN speech endpoints, 5 skip toggles, **Pronunciation Dictionary (≤500 synced)**, follow/highlight style, desktop mini window options, global shortcut toggles, **Opus local cache (`16/24/32 kbps`, `0.5–16 GB`)** |
| **Appearance** | Theme (`System / Light / Dark`), Light (`Neutral / Warm`) & Dark (`Neutral / Slate`) palettes, **Theme Cover Style (`Cloth / Index Card`)**, **Custom Reading Fonts (`.ttf/.otf/.woff/.woff2` ≤32 MiB, up to 32 synced E2EE)**, **Menu Visual Effects (`Auto / Frosted / Low-Perf Solid` + GPU tier diagnostics)**, **[Mobile/Tablet] Immersive Fullscreen (Status Bar Policy / Whiteboard No Auto-Fullscreen / Auto-Hide on Board Stroke / Top Wake Pill) & 7 Auto-Hide Chrome Toggles** |
| **Shortcuts** | **Grouped "All" view & modifier-key filtering**, 7 keyboard categories + **"Pointer & Modifiers" tab** (Reader/Whiteboard mouse, wheel & stylus modifiers), per-row or full reset |
| **Pen / Stylus** | Android Wet Ink toggle, external tablet side-key capture, 4 areas × 5 triggers |
| **Touch Gestures** | Whiteboard pan mode, multi-tap mode, 5 gesture areas, Android volume-key paging, gesture HUD toggle |
| **Search Index** | Scoped build/rebuild/pause/pin, local index cap & search memory limit, auto background indexing, Import OCR/Transcript JSON, Index Device Connection (WebRTC) & read-only legacy cloud download |
| **AI & Agent** | Default model routing, local Ollama/endpoints & Keychain, Extension Rate Guard, Privacy Lock & opt-in E2EE key sync, context budget & grounding, Local MCP, LAN AI Relay, pricing/FX sync & billing/quota views |
| **Plugins & Extensions** | Drag `.kxplugin` install, permission audit, self-test, config drawer, 3-failure circuit breaker, local folder debug (see Developers Hub) |
| **Sync** | Master toggle, KineX Realtime / S3 / WebDAV / Zero-Config LAN Direct Sync, `KX2` keys, schedule & LAN acceleration, cloud management & diff inspection |
| **Data** | Workspace folder New/Open/Switch/Pin/Remove, 7-bucket storage breakdown, `.kinex/trash` recycle bin, cleanup, `.kinex` & `.zip` archive I/O, **Pre-Upgrade Auto-Protection Toggle & Retention (`7/14/30d`)**, **Card "Share" Default Link Format, Scheme, Custom Template & Image Copy Format Presets**, cache purge & **Two-Tier Clear Data** |
| **Account / Feedback** | Email OTP, activation codes, devices, bug reports & suggestions (shown when account service is enabled) |
| **About** | Version check & auto-updates, latest download, full changelog, copyable runtime info & sanitized diagnostics, website/legal links, and **open-source notices** |

### Developer & Diagnostics (`0.1.0-beta.8`)

![Settings -> General -> Developer & Diagnostics showing toggle and redacted diagnostic export](assets/en/p27-developer-diagnostics.webp)

*Expand **Developer & Diagnostics** at the bottom of **Settings → General**: enables desktop DevTools (`F12` / `Ctrl+Shift+I` / `Cmd+Option+I` on macOS, or via `…` → **Developer Tools**) and one-click **Auto-Redacted Diagnostic Logs** (strips API keys, tokens, auth headers, URL credentials, and OS usernames before export).*

<div class="gd-signpost">
  <div>
    <small>PLUGINS & API · DEVELOPERS</small>
    <strong>Looking for <code>.kxplugin</code> installation, Plugin API v1.2, or Local MCP docs?</strong>
    <p>Visit the Developers Hub to install 8 official plugins, build extensions, or connect Claude Desktop / Cursor / Codex / TRAE via MCP.</p>
  </div>
  <a class="gd-btn" href="../../developers/">Open Plugins & API Docs →</a>
</div>

<a id="gestures"></a>
## 5. Stylus Side Buttons, Android Wet Ink & Touch Gestures

![Settings -> Touch Gestures configuration](assets/en/p21-gestures.webp)

### Stylus Side Buttons & Wet Ink (`Settings → Stylus`)

- **Android Wet Ink** (installed Android app only, ON by default): Low-latency native overlay ink across Whiteboard, PDF, and Media Player for Fountain, Gel, Pencil, and Highlighter (not Watercolor).
- **4 Surfaces × 5 Triggers** (short press triggers **while hovering** within `600 ms`; hold-while-writing temporarily switches tools for **that stroke only** before restoring; S Pen & Windows Ink auto-detected; external drawing tablets can record driver-mapped keys exclusively for stylus actions):

| Surface | Side 1 Click | Side 1 Hold-Write | Side 2 Click | Side 2 Hold-Write | Pen Tail |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Whiteboard** | Undo | Temp Eraser | Redo | Freehand Lasso | Temp Eraser |
| **Reader** | Undo | Temp Eraser | Redo | Temp Highlight | Temp Eraser |
| **Media Player** | *(Unset)* | Temp Eraser | *(Unset)* | *(Unset)* | Temp Eraser |
| **Flashcards** | *(Unset)* | *(Unset)* | *(Unset)* | *(Unset)* | *(Unset)* |

### Touch Gestures Across All 5 Areas (`Settings → Touch Gestures`)

- Configure **Whiteboard Pan Mode** (`Two-Finger Pan / One-Finger Marquee` vs. `One-Finger Pan`), **Multi-Tap Mode** (`Continuous Undo` vs. `Separate Gestures`), **Android Volume-Key Paging** (default OFF; yields to media/read-aloud/recording), **Gesture Cue Pills**, and **Show Again** to reopen the interactive gesture guide. Destructive delete, text-editing, and recording commands are excluded for safety.

| Area | Active Defaults | Additional Customizable Slots |
| :--- | :--- | :--- |
| **Whiteboard** | `2-Finger Tap` Undo · `3-Finger Tap` Redo · `Double-Tap Blank` Fit Canvas / Reset Zoom (double-tapping a card border still resets card size) | 4-Finger Tap, 2-Finger Hold, 3-Finger Swipe Up/Down, 4-Finger Left/Right, Separate Multi-Taps |
| **Reader** | `Swipe / 2-Finger Swipe Right & Left` Open/Close Materials & Outline · `Swipe / 2-Finger Swipe Left & Right` Open/Close AI Hub (all 7 PDF tools via 1/2 fingers on stylus tablets; finger-only long-presses `R/M` so 1-finger swipe works in `T/A/H/R/M`, with 2-finger swipe available in all 7 tools; yields to custom bindings) · `2-Finger Parallel Drag` Scroll / Page Turn · `2-Finger Tap` Undo · `3-Finger Tap` Redo · `Center Tap` Reading Bar · `Side Tap (Paged)` Prev/Next (or Both Sides = Next Page) · `Double-Tap` Fit Width (or Select Whole Sentence; auto-excerpts in Auto-Excerpt) | 4-Finger Tap, 2-Finger Hold, 2-Finger Left/Right, 3-Finger Up/Down, 4-Finger Left/Right |
| **Media Player** | `2-Finger Tap` Undo Ink · `3-Finger Tap` Redo Ink · `Tap Picture` Play/Pause · `Double-Tap Left/Right` Fullscreen | 4-Finger Tap, 2-Finger Hold, 2-Finger 4-Way Swipes, 2-Finger Pinch/Spread, 3-Finger Up/Down, 4-Finger Left/Right |
| **Flashcards** | `2-Finger Tap` Undo Grade | 3/4-Finger Tap, 2-Finger Hold, 2/3-Finger Swipes, 2-Finger Pinch/Spread, 4-Finger Left/Right, **Tap Card Blank / Swipe Card Left & Right** |
| **Switching & Global** | `3-Finger Swipe` Switch Area · `3-Finger Spread` 100% Zone · `3-Finger Pinch` Split · `Top Strip / Header Swipe` Switch Area · `Edge Swipe` Home | All customizable per area or key chord |

- **Reader Stylus/Touch Adaptation & Single/Two-Finger Drawer Swipes**: Once a hardware stylus (including battery-free EMR pens) is detected on a device, KineX remembers the device-local stylus profile so **fingers keep 1-finger scroll, 1/2-finger drawer swiping, and 2-finger pinch-zoom across all 7 tools** while **Mouse/Touch Ink** is off. On finger-only devices or with Touch Ink enabled, **Rectangle (`R`) and Selection (`M`) initiate via a ~`0.26s` long press**, keeping immediate 1-finger scrolling and drawer swiping smooth in `T/A/H/R/M`, while **2-Finger Swipes** open/close the Sidebar and AI Hub across **all 7 tools** (custom **2-Finger Left/Right Swipe** bindings still take priority). See the full 7-tool PDF comparison tables under [Reader: PDF Touch Controls](../reading/#pdf-touch).

<a id="shortcuts"></a>
## 6. Complete Desktop Keyboard Shortcuts (120+)

Examples use `Ctrl` (`Cmd ⌘` / `Option ⌥` on macOS). **Settings → Shortcuts** opens on the grouped **All** view where you can press modifier keys directly in the search bar to filter bindings, and includes a **Pointer & Modifiers** tab (grouped into Reader and Whiteboard) to customize wheel zoom, PDF stylus zoom, temporary highlight/eraser, marquee select, overview blank-card pick, click-to-fold body, and single-node detach drag. Pressing an active Reader or Whiteboard tool key toggles back to your previous tool; **double-click any slider to reset its default**; press `Ctrl+Enter` in Version History to save a note.

### High-Frequency Essentials

| Scope | Shortcut | Action |
| :--- | :--- | :--- |
| **Global / View** | `Ctrl + ,` / `Ctrl + F` / `Ctrl + Shift + F` | Settings / Find in Active Area / **Global Search** |
| **Global / View** | `Alt + 1` / `Alt + 2` / `Alt + A` / `Alt + Q` | 100% Reader / 100% Board / Restore Split / Focus Hovered or Switch Pane (`Alt+\` axis, `Alt+Shift+\` swap) |
| **Panels** | `Alt + M / O / N / W / F / S / P` / `Ctrl+Shift+L` | Materials / Outline / Notes / Boards / Favorites / AI Study / Learning Path / AI Chat |
| **Whiteboard** | `L` / `Alt + Shift + G` / `Z` / `Shift + 2` / `Ctrl + G` | Quick Link / Smart Guides / Fit Canvas · Reset Zoom / Fit Selection / Group |
| **Reader Tools** | `T / A / B / H / E / R / M` | Text Select / Auto Excerpt / Pen / Highlighter / Eraser / Rectangle / Select |
| **Flashcards** | `Alt + X` / `Alt + Z` / `Space` / `1–4` | Make Topic / Make Item / Reveal Answer / Grade 1–4 |
| **Developer** | `F12` (`Ctrl+Shift+I`) | Toggle Desktop DevTools (when enabled) |

<details class="gd-fold">
<summary>Expand: Full 8-Category Keyboard Shortcut Reference (120+ Commands)</summary>
<div class="gd-fold-body">

#### 1. General & Panels (16)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Ctrl+F` | Find in active pane (`Enter`/`Shift+Enter` next/prev) | `Ctrl+Shift+F` | Global Search |
| `Ctrl+,` | Open Settings | `Alt+1 / Alt+2 / Alt+A` | 100% Reader / 100% Board / Restore Split |
| `Alt+Q` | Focus hovered pane / Switch to other pane | `Alt+\` / `Alt+Shift+\` | Flip split axis / Swap sides |
| `Alt+M / O / N` | Materials / Outline / Notes (`←/→` when hovering sidebar) | `Alt+W / F` | Boards (restores split from 100% Reader) / Favorites |
| `Alt+S / Ctrl+Shift+L / Alt+P` | AI Study / AI Chat / Roadmap | — | — |

#### 2. Reader (19 + Modifiers)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `T / A / B / H / E / R / M` | Text / Auto-Excerpt / Pen / Highlight / Eraser / Rect / Select | `Alt+X / Alt+Z` | Make Topic / Item from selection |
| `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` | Undo / Redo annotation | `Delete` / `Esc` | Delete selected PDF mark / Clear selection or shape |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom in / out / Fit width | `Ctrl+G` | Jump to PDF page |
| `Ctrl+Left-Drag` / `Alt+Left-Drag` | Temp highlight / Temp eraser (`Ctrl+Stylus-Drag` zooms in any tool) | `Shift+Click` | Multi-select PDF marks |
| `Space+Drag` / Middle / Right-Drag | Pan PDF canvas (`Ctrl+Wheel` zoom) | `Ctrl+Enter` / `Esc` | Submit comment / Close comment |
| *(Customizable)* | Prev / Next page (paged also uses `←/→/Space/PageUp/PageDown/Shift+Space`) | — | — |

#### 3. Whiteboard (35 + Modifiers)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `V / T / B / H / E / M` | Move / Text(Paper) / Pen / Highlight / Eraser / Select | `L` / `Alt+Shift+G` | Quick Link (`Backspace` repicks start) / Smart Guides |
| `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` | Undo / Redo | `Ctrl+A / C / V / D` / `Delete` | Select All / Copy / Paste / Duplicate / Delete |
| `Ctrl+G` / `Ctrl+Shift+G` | Group / Ungroup selection | `Ctrl+]` / `Ctrl+[` / `Ctrl+Shift+]` / `Ctrl+Shift+[` | Front / Back / Forward / Backward |
| `Ctrl+Alt+Enter` | Fold / Expand card body | `Ctrl+Alt+[` / `Ctrl+Alt+]` | Fold / Expand descendant bodies |
| `Z` / `Shift+2` | Fit Canvas / Reset Zoom (or double-click blank) / Fit Selection | `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom around cursor / Reset zoom |
| `Alt+↑` / `Enter` | Parent board / Open Material · Enter board · Edit card | `Alt+X` / `Alt+Z` | Make Topic / Item from selection |
| `Arrows` / `Shift+Arrows` | Nudge selection 1 / 10 units | `Alt+Drag` / `Ctrl+Alt+Drag` / `Shift+Drag` | Marquee / Lasso / Detach child node |
| `Esc` | Dismiss preview, link, viewer, search, menus, or selection | *(Customizable)* | Return to Origin (also bottom-right button) |

#### 4. Card Text Editor (19)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Ctrl+B / I / U` / `Ctrl+Shift+X` | Bold / Italic / Underline / Strike | ``Ctrl+` `` / `Ctrl+Space` | Inline code / Clear format |
| `Ctrl+K` | Insert / edit link (applies clipboard URL directly; right-click link to edit) | `Ctrl+Alt+C` / `Ctrl+Alt+H` | Text color / Highlight |
| `Ctrl+Alt+=` / `Ctrl+Alt+-` | Superscript / Subscript | `Ctrl+Alt+K` / `Ctrl+Alt+M` | `<kbd>` style / LaTeX math |
| `Alt+Shift+↑` / `Alt+Shift+↓` | Move current block up / down | `/` (line start) / `···` | 14 slash commands / Chinese code fence |
| `Esc` / `Ctrl+Enter` | Save & exit (cancel comment) / Submit comment or math block | `Tab / Shift+Tab` / `↓` | Indent · Table nav / Exit trailing block |
| `Ctrl+Click link` | Open card link directly while editing | — | — |

#### 5. Flashcards & Recording (14)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Space` / `1–4` | Show answer / Rate 1–4 | `N` / `S` | Skip round / Snooze |
| `Ctrl+D` / `Ctrl+Z` | Exclude / Undo rating | `Alt+X` / `Alt+Z` | Derive Topic / Item |
| `Space` (Recorder) / `Alt+B` / `Alt+L` | Play-Pause / Bookmark / Bind time | — | — |

#### 6. Read-Aloud (9; Desktop supports per-row Global toggle)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Ctrl+Alt+Space` | Play / Pause | `Ctrl+Alt+← / → / ↓` | Prev / Next / Replay sentence |
| `Ctrl+Alt+-` / `=` | Slower / Faster | `Ctrl+Alt+E` / `Ctrl+Alt+Shift+E` | Excerpt sentence / paragraph |
| `Ctrl+Alt+F` | Toggle Mini Window | — | — |

#### 7. Media Player (24; customizable in Player Settings)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Space` / `M` / `↑` / `↓` | Play-Pause / Mute / Volume | `←` / `→` / `Shift+←` / `Shift+→` | Short seek ±5s / Long seek ±30s |
| `,` / `.` | Prev / Next frame | `A` / `D` / `R` | Prev / Next / Replay cue |
| `[` / `]` / `\` | Speed down / up / Reset | `C` / `F` / `S` / `T` / `P` | Subtitles / Fullscreen / Frame Mark / Timestamp Excerpt / Screen Ink |
| `I` / `O` / `L` | Set A / Set B / Loop | — | — |

</div></details>

<a id="faq"></a>
## 7. Frequently Asked Questions (FAQ)

### UI, Whiteboard & Input
- **Missing Sync, Materials, or Recording buttons?** Check **`…` (More)** top-right, pull down the phone top strip, or tap the center of a reading page for the Reading Bar.
- **Why won't Watercolor or Crayon draw on blank canvas?** Both require paper grain simulation and draw **exclusively inside Paper cards** (`Text/Paper` tool or right-click text card → `Convert to Paper Card`).
- **Mouse or finger doesn't draw in Pen tool?** Enable **Mouse / Touch Ink** in the Pen drawer (off by default so fingers can drag cards and box-select while a stylus writes directly).
- **How do I split or reparent structure nodes?** **`Alt + Drag`** any node for live tree reorganization (`Shift + Drag` an unselected child to detach it; on touch, long-press and keep dragging `≥12 px`).

### Reading, AI, Plugins & Media
- **Where did AI Translation go?** Temporarily hidden in `0.1.0-beta.8` while the bilingual reader UX is rebuilt.
- **What features work without signing in or an active subscription?** Without signing in or subscribing, you can still use **6 core capabilities**: **local theme management**, **multi-format reading**, **Gel Pen whiteboards**, **online video cards**, **search**, and **`.kinex`/`.zip` backup & import**. All other advanced features (Cloud/WebDAV/LAN Sync, artistic brushes & Hold-to-Shape, whiteboard structure/links/paper/exports, local/OpenList media playback, Read-Aloud, Flashcards & IR, Web Import, Linked Recording, AI Study/Chat/Roadmap/Local MCP, and Extensions) are **subscription features** (unlocked during active beta windows).
- **Can MCP leak `.kxa` answers or API keys?** No—both are physically excluded from MCP.
- **Why did a plugin auto-disable?** Plugins require membership; additionally, **3 consecutive execution failures** trip the safety circuit breaker (inspect errors and run **Self-Test** under **Settings → Plugins** before re-enabling).
- **No flashcard button on selection, or scanned PDF won't read aloud/search?** Switch back to **Text Select (`T`)** for flashcard actions; scanned PDFs without text layers can be cropped with Rectangle (`R`) or paired with imported OCR JSON under **Settings → Search Index**.

### Sync, Backup & Account
- **What is the safest way to upgrade without losing data?** For regular updates, **install directly over the app or use in-app updates—never uninstall first** (KineX auto-saves a 14-day **Pre-upgrade backup** and blocks older builds from overwriting newer schemas). On desktop, bind a local Workspace Folder or enable sync; on phones/tablets, export a `.zip` archive or sync before uninstalling or downgrading.
- **Why are OneDrive, Dropbox, Google Drive, or Nutstore blocked?** Third-party sync clients alter files mid-write and corrupt workspaces; use KineX Sync or LAN Sync across devices (read-only backups like Kopia/restic are fine).
- **Device seat limit (5) or 14-day offline lock?** Remove an old device from the login seat picker, or connect once to the internet (or sync with an online PC on the same account) to renew automatically.
