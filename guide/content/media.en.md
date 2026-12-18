# Media, Read-Aloud, Recording, Search & Stats

Turn video lectures into screen-ink spotlights, article-style transcripts, and timestamped flashcards—paired with custom Read-Aloud endpoints & LAN voice relay, 3-mode synced audio recording, boolean/regex Global Search with batch highlighting, Global Favorites, Study DNA analytics, custom rewards, and an opt-in Leaderboard.

<a id="media"></a>
## 1. Audio & Video Learning, Screen Ink, Subtitles & OpenList

![Built-in media player with timestamps, subtitle follow, and one-click whiteboard excerpts](assets/en/p07-player.webp)

*Step frame by frame, follow dual subtitles, draw spotlight annotations directly over paused video frames, and clip key explanations onto your whiteboard or flashcard queue.*

### Three Media Modes (Reference vs. Import vs. OpenList)

> **Membership Note**: The **14-platform online video cover cards** covered in Chapter 2 are free for all users; local media files, direct HTTP streams, and OpenList cloud playback require an active subscription.

| Media Mode | Where Files Live | Best Use Case |
| :--- | :--- | :--- |
| **Reference Local File (`.knxmedia`)** | Stores only the file path without duplicating bytes | Large lecture videos; with **LAN Sync Acceleration** enabled, peer phones/tablets on the same Wi-Fi stream directly over LAN |
| **Import to Workspace** | Copies media into your workspace for cloud sync & backup | Compact audio/video lessons you want playable offline on every device |
| **OpenList Drive** | Stores server URL + folder path and resolves live 302 streams | Full course libraries on a personal NAS/cloud; supports batch folder import, companion `.srt/.vtt/.ass/.ssa` subtitles, and path-prefix reconnect |

```mermaid
flowchart TD
    Q1{"Need offline playback<br/>on other devices?"} -->|Yes| Q2{"Small enough to<br/>sync to cloud?"}
    Q1 -->|No| R1["Reference Local File"]
    Q2 -->|Yes| R2["Import to Library"]
    Q2 -->|Too large| R3["Reference Local File<br/>Stream over LAN or<br/>mount via OpenList"]
```

- **Ordered Course Sequences**: Check **Build Ordered Incremental Sequence** when batch-importing multi-episode courses so Episode 1 enters Incremental Reading first and subsequent episodes unlock automatically each time you click **Finished**.

### Player Controls, Screen-Ink Spotlights & Subtitle Article Mode

- **Two-Row Chrome & Floating Frame Pad**: Supports `0.25×–4×` playback speeds, multi-track audio, Picture-in-Picture, double-click fullscreen, and a draggable **Floating Seek Pad** with **`±1 frame`** stepping (hold to repeat). Save multiple named **A–B loop segments** (right-click the seekbar or loop handles to clear active looping) and drag segments straight onto your whiteboard or flashcard editor.
- **Screen-Ink & Spotlight Toolbar (`P`)**: Pause any video to draw directly over the frame with Fountain/Gel/Highlighter pens, arrows, auto-incrementing callout numbers, or **Spotlight** (dims the surrounding frame to highlight details). Saved ink replays live at that timestamp and **bakes cleanly into captured frame cards without burning subtitle text**.
- **MKV Embedded Subtitles, Article Mode & Multi-Select**: Extracts embedded text tracks from MKV/WebM files, supports dual primary/secondary subtitles, millisecond offset nudging, and **Article Mode** (joins short cues into readable paragraphs by natural pauses). Hold `⌘` / `⇧` (macOS) or `Ctrl` / `Shift` (Windows) to multi-select cues for Topics, Cloze Items, or AI questions.
- **Streamlined Online Video Companion Dock**: Online video players omit redundant top headers and place Locate on Board, Companion Sidebar (Subtitles / AI Study), and `⋯` overflow (`16:9 ⇄ 9:16` aspect toggle, Web Reader, Open Media Plugins) cleanly in the bottom dock for maximum video height.

| Media Player Action | macOS | Windows | Touch & Mouse Gesture |
| :--- | :--- | :--- | :--- |
| **Play-Pause / Mute / Fullscreen** | `Space` / `M` / `F` | `Space` / `M` / `F` | Tap stage to play/pause; double-click stage for fullscreen |
| **Seek ±5s / ±30s / ±1 Frame** | `←` `→` / `⇧←` `⇧→` / `,` `.` | `←` `→` / `Shift+←` `Shift+→` / `,` `.` | Tap or hold buttons on the draggable Floating Seek Pad |
| **Prev / Next / Replay Subtitle Cue** | `A` / `D` / `R` | `A` / `D` / `R` | Tap any subtitle cue in the transcript sidebar to seek |
| **Speed Down / Up / Reset 1.0×** | `[` / `]` / `\` | `[` / `]` / `\` | Bottom playback speed popover |
| **Frame Mark / Timestamp / Screen Ink** | `S` / `T` / `P` | `S` / `T` / `P` | **2-Finger Tap** Undo Ink · **3-Finger Tap** Redo Ink |
| **Set Point A / Point B / Toggle Loop** | `I` / `O` / `L` | `I` / `O` / `L` | Drag A/B handles on timeline; right-click handle to exit loop |

<a id="read-aloud"></a>
## 2. Read-Aloud, Custom Speech Endpoints & LAN Voice Relay

<video controls preload="none" playsinline poster="assets/en/v04-read-aloud.webp">
  <source src="assets/en/v04-read-aloud-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v04-read-aloud-h264.mp4" type="video/mp4">
</video>

*Follow sentence-by-sentence highlighting across books and media transcripts (`Listen-Read` mode), picking up right where you left off across devices.*

![Floating Read-Aloud control bar](assets/en/p08-read-aloud.webp)

*Draggable Read-Aloud bar (double-click to reset): fine-tune speed in `±0.05` steps, set a **Sleep Timer** (`15–90 min` or End of Sentence/Paragraph/Chapter/Page), excerpt the current sentence or paragraph in one click, or pop out a floating desktop lyric mini-window.*

### System Voices, TTS Plugins & Borrowing Phone Voices over Wi-Fi

![Read-Aloud voice configuration in Settings](assets/en/p08-settings.webp)

*Alongside built-in OS voices, open **Settings › Read-Aloud** to connect a local HTTP speech forwarder (default port `8774`), enable **TTS plugins** (Edge-TTS, Kokoro, GPT-SoVITS, OpenAI Speech), or borrow natural voices running on a phone on the same Wi-Fi (click **Find on LAN** or enter your phone's LAN IP—never `127.0.0.1`, which points to your computer itself).*

```mermaid
flowchart TD
    A{"Need voices beyond<br/>System TTS?"} -->|No| B["Keep Device System Voice"]
    A -->|Yes| C{"Where is the speech<br/>engine running?"}
    C -->|Local forwarder or TTS plugin| D["Add local endpoint or<br/>enable Read-Aloud plugin"]
    C -->|Phone on same Wi-Fi| E["Scan on LAN or enter phone LAN IP<br/>(never 127.0.0.1)"]
    D --> F["Select engine & voice, then Preview"]
    E --> F
```

| Read-Aloud Command (Optional Global OS Hotkey on Desktop) | macOS | Windows |
| :--- | :--- | :--- |
| **Play / Pause Read-Aloud** | `⌘⌥Space` | `Ctrl+Alt+Space` |
| **Previous / Next / Replay Current Sentence** | `⌘⌥←` / `⌘⌥→` / `⌘⌥↓` | `Ctrl+Alt+←` / `Ctrl+Alt+→` / `Ctrl+Alt+↓` |
| **Slower / Faster Speed (±0.05)** | `⌘⌥-` / `⌘⌥=` | `Ctrl+Alt+-` / `Ctrl+Alt+=` |
| **Excerpt Current Sentence / Current Paragraph** | `⌘⌥E` / `⌘⌥⇧E` | `Ctrl+Alt+E` / `Ctrl+Alt+Shift+E` |
| **Toggle Desktop Floating Mini-Window** | `⌘⌥F` | `Ctrl+Alt+F` |

<details class="gd-fold">
<summary>Expand: 5 Content Skip Filters, Synced Pronunciation Dictionary, Opus Cache & Lock Screen</summary>
<div class="gd-fold-body">

- **5 Audio-Only Skip Filters**: Skip PDF running headers/footers & page numbers, footnotes/citations, code blocks, math formulas, and image captions while buffering up to 40 PDF pages ahead.
- **Synced Pronunciation Dictionary**: Define up to 500 custom pronunciations or silent-skip terms synced across every device.
- **Local Opus Audio Cache**: Stores synthesized endpoint speech locally at `16 / 24 / 32 kbps` for instant replay without consuming cloud sync quota.
- **Android Lock-Screen Controls**: Excerpt sentences or undo directly from the lock screen while listening with your display off.

</div></details>

<a id="recording"></a>
## 3. Synced Audio Recording & Note-Linked Replay

![Recordings and Linked Notes panel](assets/en/p09-recording.webp)

*Record lectures while taking notes on your whiteboard or PDF—every card and ink stroke automatically captures its creation timestamp so tapping its audio badge replays what was said right before you wrote it.*

```mermaid
sequenceDiagram
    participant You
    participant Recorder
    participant Board
    You->>Recorder: Start recording
    You->>Board: Write a card at 03:00
    Board-->>Recorder: Auto-tag timestamp 03:00
    You->>Recorder: Stop & save
    You->>Board: Select that card later
    Board->>Recorder: Play linked audio
    Recorder-->>You: Plays with 1s pre-roll (0–10s)
```

- **Audio Sources & 3 Linking Modes**: Capture **Microphone**, **System/Tab Audio**, or **Mic + System** with adjustable `0–10 s` replay pre-roll (default `1 s`). Link notes automatically while recording, automatically during replay, or manually via **Bind Now / Bind Time Range** across existing whiteboard cards and PDF annotations (`Space` plays/pauses inside Recorder, `⌥B` / `Alt+B` adds a bookmark, `⌥L` / `Alt+L` binds current time).
- **Background Recording & Crash Recovery**: Closing the recorder dialog keeps recording active in the top bar (glowing red timer pill on phones); export `.webm / .ogg / .m4a`, restore soft-deleted recordings, or salvage interrupted sessions via **Recover Saved Prefix**.

<a id="search"></a>
## 4. Global Search, Regex Condition Groups, Batch Highlights & Favorites

![Global Search overlay across themes, materials, cards, highlights, and flashcards](assets/en/p10-search.webp)

| Search & Favorites Entry | macOS | Windows | Scope |
| :--- | :--- | :--- | :--- |
| **Find in Current Pane** | `⌘F` | `Ctrl+F` | Search active document or whiteboard (`↩` / `⇧↩` next/previous) |
| **Global Workspace Search** | `⌘⇧F` | `Ctrl+Shift+F` | Search across all themes, books, board cards, notes, and flashcards |
| **Global Favorites Window** | `⌥F` | `Alt+F` | Browse starred excerpts, ink, and cards across themes; drag to any board |

- **Boolean Operators, 9 Fields & RE2 Regex**: Combine space/`&` (AND), `|` (OR), `-` (NOT), `(...)`, and `"exact phrases"` with `filename:`, `title:`, `content:`, `tag:`, `path:`, `card:`, `excerpt:`, `note:`, and `source:` prefixes—or expand visual nested condition groups to run fast **RE2 regular expressions** and save reusable search presets.
- **Batch Highlight & Auto-Excerpt**: From Theme Material Search, select matching passages to send straight to **AI Thematic Reading** or run **Batch Highlight & Excerpt** by word, sentence, or paragraph (with exact count preview and single-step undo).
- **LAN Search Index Pairing**: Import external OCR or transcript JSON layers under **Settings › Search Index** and transfer prebuilt full-text indexes directly between desktop and mobile over LAN WebRTC pairing.

<a id="learning"></a>
## 5. Study Statistics, Study DNA, Custom Rewards & Leaderboard

![Study Statistics dashboard with activity heatmap, points, streaks, and custom rewards](assets/en/p15-stats.webp)

*Measure real focused time across reading, whiteboard synthesis, and flashcard review—turning daily consistency into Study DNA insights, streak protection, and custom real-world rewards.*

```mermaid
flowchart LR
    A["Effective Study<br/>Read, Organize, Review"] -->|Every 25 min| B["+1 Base Point<br/>Daily & Gear Multipliers"]
    A -->|Hit milestone| C["Complete Tasks<br/>Auto-claim / Manual claim"]
    B --> D["Point Exchange"]
    D --> E["Titles & Boosts<br/>Higher earn rate"]
    D --> F["Streak Guards<br/>Auto-repair missed days"]
    D --> G["Custom Rewards<br/>4-tier redeem ceremony"]
```

- **Focused Idle Detection & Re-Attribution**: Auto-pauses after `5 min` idle in Reading or `2 min` idle in Organizing/Reviewing (and when locked or backgrounded). Log offline paper reading via **+ Manual Entry** (excluded from points and leaderboards) and batch **Re-Attribute** merged study blocks anytime.
- **Annual Heatmap & Study DNA**: Explore 6 tabs (`Calendar / Ledger / Inventory / Titles & Tasks / Exchange / Leaderboard`), unlocking a 24-hour **Study Clock** and **Study DNA** focus profile once you reach 20 active study days.
- **Multipliers, Streak Guards & Custom Rewards**: Every 25 effective minutes earns `1` base point (boosted by daily session multipliers, equipped Titles/Boosts, and optional Random Fun luck drops). **Streak Guards** automatically repair missed days once you complete 25 minutes the next day, while **Custom Rewards** let you redeem earned points toward real-life treats with celebratory animations (unused gear and unfulfilled rewards refund 100%).
- **Privacy-First Opt-In Leaderboard**: Browse weekly, monthly, and all-time rankings without signing in; opting onto the board uploads **daily study durations only—never book titles, filenames, or note contents**—and lets you leave and wipe server entries anytime.
