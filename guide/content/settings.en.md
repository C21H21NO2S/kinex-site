# Account, Settings, Stylus, Gestures, Shortcuts & FAQ

Account OTP login and 14-day relayed verification, feedback & updates, all 14 settings tabs, stylus side buttons & Android wet ink, 5-area touch gestures, 115+ keyboard shortcuts, and FAQ.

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
- **Always-Free Core vs. Member Capabilities**:

| Tier | Included Features |
| :--- | :--- |
| **Always-Free Core (Works Without Sign-In)** | Multi-format reading & highlights, Gel Pen whiteboard, **14-platform online video cards**, search, `.kinex`/`.zip` backups, Markdown/Obsidian/SiYuan exports, **AI Study / Chat / Roadmap (BYOK, local Ollama, Local MCP, LAN AI Relay)**, WebDAV & LAN basics |
| **Member / Verified Capabilities (10)** | Cloud Sync, artistic pen brushes (Pencil/Fountain/Calligraphy/Crayon/Watercolor), local/OpenList media playback, Read-Aloud, Flashcards & IR, Web Import & HTML→MD, Linked Recording, Pro Exports (searchable PDF/images), full Rewards & Plugins |

- Account actions include **Sign Out** (local data untouched), **Export Account Data** (JSON), and **Delete Account** (email OTP confirmed).

<a id="feedback"></a>
## 2. Feedback & Public Roadmap

![Feedback dialog for submitting diagnostics and issue reports](assets/en/p19-feedback.webp)

*Open **Settings → Feedback** to submit private **Bug Reports** (optionally attaching device info & redacted error logs) or public **Feature Suggestions** (live duplicate check, permanent nickname/anonymity options, rate-limited to 5/hr & 10/day).*

![Feature suggestions and public product roadmap inside KineX](assets/en/p19-roadmap.webp)

*Approved suggestions open for voting and appear on the [Updates & Roadmap](https://kinexnote.com/updates/) board with email digests on status changes.*

<a id="updates"></a>
## 3. Version Info, Auto-Updates & Notifications

![Settings -> General tab showing language switcher, simultaneous boards limit, and app version](assets/en/p20-version.webp)

*Checks on launch and daily with signature verification; fallback mirror links appear automatically if checks or downloads repeatedly fail. Desktop notification bars can be dragged or nudged (`Alt+Arrow` 8 px) and stay out of your way while inking.*

<a id="settings"></a>
## 4. All 14 Settings Panes & Developer Diagnostics

Press **`Ctrl + ,`** to configure **14 settings tabs**:

| Tab | Key Options |
| :--- | :--- |
| **General** | Version & updates, Language (`简体中文 / English`), Simultaneous whiteboard limit (`Auto / 2–4`), **Developer & Diagnostics** |
| **Reading** | Keep screen awake (10-min idle timeout), default Excerpt Target (`Tree / Group`), Dictionary (`Bing / Youdao / Custom {q}`), **12 TXT chapter regex rules** (+ presets), **Per-site web extraction rules** (8 presets) |
| **Read-Aloud** | Engine & voice, speed/pitch/volume, local/LAN speech endpoints, 5 skip toggles, **Pronunciation Dictionary (≤500 synced)**, follow/highlight style, desktop mini window options, global shortcut toggles, **Opus local cache (`16/24/32 kbps`, `0.5–16 GB`)** |
| **Appearance** | Theme (`System / Light / Dark`), Light (`Neutral / Warm`) & Dark (`Neutral / Slate`) palettes, **Theme Cover Style (`Cloth / Index Card`)**, **Custom Reading Fonts (`.ttf/.otf/.woff/.woff2` ≤32 MiB, up to 32 synced E2EE)**, **Menu Visual Effects (`Auto / Frosted / Low-Perf Solid` + GPU tier diagnostics)** |
| **Shortcuts** | Rebind 7 command categories, per-row or per-area reset |
| **Pen / Stylus** | Android Wet Ink toggle, external tablet side-key capture, 4 areas × 5 triggers |
| **Touch Gestures** | Whiteboard pan mode, multi-tap mode, 5 gesture areas, Android volume-key paging, gesture HUD toggle |
| **Search Index** | Scoped build/rebuild/pause/pin, local index cap & search memory limit, auto background indexing, Import OCR/Transcript JSON, Index Device Connection (WebRTC) & read-only legacy cloud download |
| **AI & Agent** | Default model routing, local Ollama/endpoints & Keychain, Extension Rate Guard, Privacy Lock & opt-in E2EE key sync, context budget & grounding, Local MCP, LAN AI Relay, pricing/FX sync & billing/quota views |
| **Plugins & Extensions** | Drag `.kxplugin` install, permission audit, self-test, config drawer, 3-failure circuit breaker, local folder debug (see Developers Hub) |
| **Sync** | Master toggle, KineX Realtime / S3 / WebDAV / Zero-Config LAN Direct Sync, `KX2` keys, schedule & LAN acceleration, cloud management & diff inspection |
| **Data** | Workspace folder New/Open/Switch/Pin/Remove, 7-bucket storage breakdown, `.kinex/trash` recycle bin, cleanup, `.kinex` & `.zip` archive I/O, **Custom Copy Templates**, cache purge & **Two-Tier Clear Data** |
| **Account / Feedback** | Email OTP, activation codes, devices, bug reports & suggestions (shown when account service is enabled) |

### Developer & Diagnostics (`0.1.0-beta.8`)

![Settings -> General -> Developer & Diagnostics showing toggle and redacted diagnostic export](assets/en/p27-developer-diagnostics.webp)

*Expand **Developer & Diagnostics** at the bottom of **Settings → General**: enables desktop DevTools (`F12` / `Ctrl+Shift+I` / `Cmd+Option+I`) and one-click **Auto-Redacted Diagnostic Logs** (strips API keys, tokens, auth headers, URL credentials, and OS usernames before export).*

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
- **4 Surfaces × 5 Triggers** (`600 ms` click/hold threshold; S Pen & Windows Ink auto-detected; external drawing tablets can record driver keys):

| Surface | Side 1 Click | Side 1 Hold-Write | Side 2 Click | Side 2 Hold-Write | Pen Tail |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Whiteboard** | Undo | Temp Eraser | Redo | Freehand Lasso | Temp Eraser |
| **Reader** | Undo | Temp Eraser | Redo | Temp Highlight | Temp Eraser |
| **Media Player** | *(Unset)* | Temp Eraser | *(Unset)* | *(Unset)* | Temp Eraser |
| **Flashcards** | *(Unset)* | *(Unset)* | *(Unset)* | *(Unset)* | *(Unset)* |

### Touch Gestures Across All 5 Areas (`Settings → Touch Gestures`)

- Configure **Whiteboard Pan Mode** (`Two-Finger Pan / One-Finger Marquee` vs. `One-Finger Pan`), **Multi-Tap Mode** (`Continuous Undo` vs. `Separate Gestures`), **Android Volume-Key Paging** (default OFF; yields to media/read-aloud/recording), and **Gesture Cue Pills**. Destructive delete, text-editing, and recording commands are excluded for safety.

| Area | Active Defaults | Additional Customizable Slots |
| :--- | :--- | :--- |
| **Whiteboard** | `2-Finger Tap` Undo · `3-Finger Tap` Redo · `Double-Tap Blank` Fit All ↔ Preset % | 4-Finger Tap, 2-Finger Hold, 3-Finger Swipe Up/Down, 4-Finger Left/Right, Separate Multi-Taps |
| **Reader** | `2-Finger Tap` Undo · `3-Finger Tap` Redo · `Center Tap` Reading Bar · `Side Tap (Paged)` Prev/Next · `Double-Tap` Fit Width (or Select Whole Sentence) | 4-Finger Tap, 2-Finger Hold, 2-Finger Left/Right, 3-Finger Up/Down, 4-Finger Left/Right |
| **Media Player** | `2-Finger Tap` Undo Ink · `3-Finger Tap` Redo Ink · `Tap Picture` Play/Pause · `Double-Tap Left/Right` Fullscreen | 4-Finger Tap, 2-Finger Hold, 2-Finger 4-Way Swipes, 2-Finger Pinch/Spread, 3-Finger Up/Down, 4-Finger Left/Right |
| **Flashcards** | `2-Finger Tap` Undo Grade | 3/4-Finger Tap, 2-Finger Hold, 2/3-Finger Swipes, 4-Finger Left/Right, **Tap Card Blank / Swipe Card Left & Right** |
| **Switching & Global** | `3-Finger Swipe` Switch Area · `3-Finger Spread` 100% Zone · `3-Finger Pinch` Split · `Strip Swipe` Switch Area · `Edge Swipe` Home | All customizable per area or key chord |

<a id="shortcuts"></a>
## 6. Complete Desktop Keyboard Shortcuts (115+)

Examples use `Ctrl` (`Cmd ⌘` on macOS). Pressing an active Reader or Whiteboard tool key toggles back to your previous tool; **double-click any slider to reset its default**; press `Ctrl+Enter` in Version History to save a note.

### High-Frequency Essentials

| Scope | Shortcut | Action |
| :--- | :--- | :--- |
| **Global / View** | `Ctrl + ,` / `Ctrl + F` / `Ctrl + Shift + F` | Settings / Find in Active Area / **Global Search** |
| **Global / View** | `Alt + 1` / `Alt + 2` / `Alt + 3` / `Alt + Q` | 100% Reader / Split / 100% Board / Switch Area (`Alt+\` axis, `Alt+Shift+\` swap) |
| **Panels** | `Alt + M / O / N / W / F / S / P` / `Ctrl+Shift+L` | Materials / Outline / Notes / Boards / Favorites / AI Study / Learning Path / AI Chat |
| **Whiteboard** | `L` / `Alt + Shift + G` / `Shift + 1 / 2` / `Ctrl + G` | Quick Link / Smart Guides / Fit All ↔ % / Fit Selection / Group |
| **Reader Tools** | `T / A / B / H / E / R / M` | Text Select / Auto Excerpt / Pen / Highlighter / Eraser / Rectangle / Select |
| **Flashcards** | `Alt + X` / `Alt + Z` / `Space` / `1–4` | Make Topic / Make Item / Reveal Answer / Grade 1–4 |
| **Developer** | `F12` (`Ctrl+Shift+I`) | Toggle Desktop DevTools (when enabled) |

<details class="gd-fold">
<summary>Expand: Full 8-Category Keyboard Shortcut Reference (115+ Commands)</summary>
<div class="gd-fold-body">

#### 1. General & Panels (17)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Ctrl+F` | Find in active pane | `Ctrl+Shift+F` | Global Search |
| `Ctrl+,` | Open Settings | `Alt+1 / 2 / 3` | 100% Reader / Split / 100% Board |
| `Alt+Q` | Switch to other pane | `Alt+\` / `Alt+Shift+\` | Flip split axis / Swap sides |
| `Alt+M / O / N` | Materials / Outline / Notes | `Alt+W / F` | Boards / Favorites |
| `Alt+S / Ctrl+Shift+L / Alt+P` | AI Study / AI Chat / Roadmap | — | — |

#### 2. Reader (19)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `T / A / B / H / E / R / M` | Text / Auto-Excerpt / Pen / Highlight / Eraser / Rect / Select | `Alt+X / Alt+Z` | Make Topic / Item from selection |
| `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` | Undo / Redo annotation | `Delete` | Delete selected PDF mark |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom in / out / Fit width | `Ctrl+G` | Jump to PDF page |
| *(Customizable)* | Previous / Next page (also `←/→/Space` in paged mode) | — | — |

#### 3. Whiteboard (34 + Modifiers)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `V / T / B / H / E / M` | Move / Text(Paper) / Pen / Highlight / Eraser / Select | `L` / `Alt+Shift+G` | Quick Hand-Drawn Link / Smart Guides |
| `Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` | Undo / Redo | `Ctrl+A / C / V / D` / `Delete` | Select All / Copy / Paste / Duplicate / Delete |
| `Ctrl+G` | Group selection | `Ctrl+]` / `Ctrl+[` / `Ctrl+Shift+]` / `Ctrl+Shift+[` | Front / Back / Forward / Backward |
| `Ctrl+Alt+Enter` | Fold / Expand card body | `Ctrl+Alt+[` / `Ctrl+Alt+]` | Fold / Expand descendant bodies |
| `Shift+1` / `Shift+2` | Fit All ↔ % / Fit Selection | `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom in / out / Reset zoom |
| `Alt+↑` / `Enter` | Parent board / Enter board or Edit card | `Alt+X` / `Alt+Z` | Make Topic / Item from selection |
| `Arrows` / `Shift+Arrows` | Nudge selection 1 / 10 units | `Alt+Drag` / `Ctrl+Alt+Drag` / `Shift+Drag` | Marquee / Lasso / Detach child node |

#### 4. Card Text Editor (13)
| Key | Action | Key | Action |
| :--- | :--- | :--- | :--- |
| `Ctrl+B / I / U` / `Ctrl+Shift+X` | Bold / Italic / Underline / Strike | ``Ctrl+` `` / `Ctrl+Space` | Inline code / Clear format |
| `Ctrl+K` | Insert / edit link | `Ctrl+Alt+C` / `Ctrl+Alt+H` | Text color / Highlight |
| `Ctrl+Alt+=` / `Ctrl+Alt+-` | Superscript / Subscript | `Ctrl+Alt+K` / `Ctrl+Alt+M` | `<kbd>` style / LaTeX math |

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
- **Can I use core features without signing in?** Yes—local themes, reading, Gel Pen whiteboards, 14-platform online video cards, search, backups, WebDAV/LAN sync, BYOK/Ollama AI, and Local MCP all work without cloud login.
- **Can MCP leak `.kxa` answers or API keys?** No—both are physically excluded from MCP.
- **Why did a plugin auto-disable?** Plugins require membership; additionally, **3 consecutive execution failures** trip the safety circuit breaker (inspect errors and run **Self-Test** under **Settings → Plugins** before re-enabling).
- **No flashcard button on selection, or scanned PDF won't read aloud/search?** Switch back to **Text Select (`T`)** for flashcard actions; scanned PDFs without text layers can be cropped with Rectangle (`R`) or paired with imported OCR JSON under **Settings → Search Index**.

### Sync, Backup & Account
- **Why are OneDrive, Dropbox, Google Drive, or Nutstore blocked?** Third-party sync clients alter files mid-write and corrupt workspaces; use KineX Sync or LAN Sync across devices (read-only backups like Kopia/restic are fine).
- **Device seat limit (5) or 14-day offline lock?** Remove an old device from the login seat picker, or connect once to the internet (or sync with an online PC on the same account) to renew automatically.
