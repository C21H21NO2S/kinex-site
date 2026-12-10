# Media, Read-Aloud, Recording, Search & Stats

Turn lectures into timestamped whiteboard cards, screen-ink spotlights, and article-style transcripts; pair them with customizable Read-Aloud & LAN voice relay, 3-mode synced recording, boolean/regex search with batch highlights, Global Favorites, Study DNA, custom rewards, and Leaderboard.

<a id="media"></a>
## 1. Audio, Video, Screen Ink, Subtitles & OpenList Courses

![Built-in media player with timestamps, subtitle follow, and one-click whiteboard excerpts](assets/en/p07-player.webp)

*Seek frame-by-frame, follow dual subtitles, draw spotlight annotations on paused frames, and send timestamped clips to your whiteboard or flashcards.*

### Three Storage & Streaming Modes (Reference vs. Import)

> **Membership Note**: The **14-platform online video cards** in Chapter 2 are **free for all users**; local files, direct HTTP media streams, and OpenList playback require an active membership.

| Storage / Source Mode | Where Media Lives | Best For |
| :--- | :--- | :--- |
| **Reference Local File (`.knxmedia`)** | Keeps only the disk reference (no duplicate copy) | Huge lecture videos; with **LAN Sync Acceleration** enabled, peer devices on the same Wi-Fi can stream directly over LAN without copying |
| **Import to Library** | Copies media into your workspace for cloud sync & backup | Compact audio/video lessons you want available offline on every device |
| **OpenList Cloud Drive** | Registers server URL + path and fetches live 302 links | Full video libraries on personal cloud/NAS; supports folder sorting, batch course import (up to 2,000 files / depth 12), loading same-folder `.srt/.vtt/.ass/.ssa` subtitles, and **Batch Reconnect with path-prefix rewrite** |

```mermaid
flowchart TD
    Q1{"Need offline playback<br/>on other devices?"} -->|Yes| Q2{"Small enough to<br/>sync to cloud?"}
    Q1 -->|No| R1["Reference Local File"]
    Q2 -->|Yes| R2["Import to Library"]
    Q2 -->|Too large| R3["Reference Local File<br/>Stream over LAN or<br/>mount via OpenList"]
```

- **Ordered Course Sequences**: When importing multiple audio/video files, check **Build Ordered Incremental Sequence** so only episode 1 enters Incremental Reading initially—subsequent episodes show `Waiting N` until you explicitly click **Finished**.

### Player Controls, Seek Pad, Screen Ink & Subtitles

- **Two-Row Player Chrome & Shortcuts**: **Playback Row** houses Play/Pause, short/long seek, prev/replay/next cue, editable `hh:mm:ss.xxx`, 9 presets from `0.5×–3×` (settings support `0.25×–4×`), volume (dbl-click reset), CC, audio track switcher, PiP, and Fullscreen (**double-click the video stage** to toggle fullscreen; jumping from a whiteboard timestamp auto-plays if the player was closed, or keeps current play/pause state if already open); **Study Row** houses Frame Capture (Mark on audio), Timestamp Excerpt, Screen Ink, Clip/Topic/Item/IR, and Marks/Chapters filters.
- **Floating Seek Pad & Multi-Segment A–B Loops**: Toggle the draggable Seek Pad for short/long jumps and **`±1 frame` stepping** (hold to repeat). Save multiple named A–B segments via timeline handles or exact timestamps (right-click the seekbar or A/B handles while a segment is active to deselect it; otherwise right-click opens the chapter editor), drag segments onto the whiteboard, or turn them into clip flashcards.
- **Screen Ink Toolbar (`P`)**: Pause video to draw directly onto the frame with **Fountain / Gel / Highlighter**, **Rectangle / Ellipse / Spotlight** (dims outside `10%–90%` to spotlight details), Arrow, Text, **Auto-Numbering**, dual-mode Eraser, and 100-step Undo. Saved drawings replay live during playback and **bake automatically into captured frame cards** (without burning subtitles into images).
- **MKV Embedded Subtitles, Article Mode & Multi-Select**: Extract embedded text tracks directly from MKV/WebM files (image-based PGS/VobSub tracks are unsupported); display independent Browse, Primary, and Secondary subtitles with millisecond offsets, cross-cue search, chapter folding, and **Article Mode** (joins cues into paragraphs by `1–10s` pauses). `Ctrl`/`Shift` multi-select cues to create marks, Topics, Cloze Items, or ask AI (**right-click the subtitle list** to clear multi-selection; scrolling or touching pauses auto-follow; focus the stage/subtitle divider and press `←` / `→` to resize in 20 px steps).
- **Embedded & External Chapters + Frame Cover**: Reads embedded chapters from MKV/MP4/MOV/M4A/M4B/MP3 (amber ticks) alongside pasted YouTube/Bilibili timestamp lists (cyan ticks). Right-click any video frame → **Set as Video Cover**; drag any mark or segment straight onto the whiteboard.
- **3-Tab Global Player Settings**: Customize **Subtitle Styling** (inside/outside position, offsets, colors, weights, outlines, shadows, article rules), **Playback & Capture** (autoplay, seek lengths, WebP quality/resolution, card width), and **24 rebindable shortcuts**.

<a id="read-aloud"></a>
## 2. Read-Aloud, Custom Endpoints & LAN Voice Relay

<video controls preload="none" playsinline poster="assets/en/v04-read-aloud.webp">
  <source src="assets/en/v04-read-aloud-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v04-read-aloud-h264.mp4" type="video/mp4">
</video>

*Listen while reading with sentence highlighting across documents and media (`Listen-Read` mode), keeping progress cleanly across desktop and mobile.*

![Floating Read-Aloud control bar](assets/en/p08-read-aloud.webp)

*Draggable floating bar (double-click to reset): adjust speed (`±0.05`), set a **Sleep Timer** (`15–90 min` or End of Sentence/Paragraph/Chapter/Page/Material), one-click **Excerpt Sentence / Paragraph**, jump **Back to Reading Position**, pop out the desktop mini window, or switch between 3 sentence highlight styles.*

### Choosing Voices: System TTS, Speech Endpoints, Plugins & LAN Relay

![Read-Aloud voice configuration in Settings](assets/en/p08-settings.webp)

*KineX does not bundle third-party cloud voice packs. Use your device's **System TTS**, add a **Speech Forwarding Endpoint** (e.g., localhost or LAN MultiTTS on default port `8774`), install **TTS plugins** (such as `local-tts-bridge.kxplugin` for Edge-TTS / Kokoro / GPT-SoVITS), or borrow voices from a phone on the same Wi-Fi.*

```mermaid
flowchart TD
    A{"Need voices beyond<br/>System TTS?"} -->|No| B["Keep Device System Voice"]
    A -->|Yes| C{"Where is the speech<br/>engine running?"}
    C -->|Local forwarder or TTS plugin| D["Add local endpoint or<br/>enable Read-Aloud plugin"]
    C -->|Phone on same Wi-Fi| E["Scan on LAN or enter phone LAN IP<br/>(never 127.0.0.1)"]
    D --> F["Select engine & voice, then Preview"]
    E --> F
```

- **Borrow Phone Voices from Desktop**: With your phone's TTS forwarder active on the same Wi-Fi, click **Find on LAN** under **Settings → Read-Aloud** (or enter the phone's LAN IP like `http://192.168.x.x:8774`—remember `127.0.0.1` points to your PC itself). Android builds auto-detect localhost forwarders and let you link a native engine to reduce screen-off throttling.

<details class="gd-fold">
<summary>Expand: 5 Skip Filters, Pronunciation Dictionary, Opus Cache, Mini Window & Android Lock Screen</summary>
<div class="gd-fold-body">

- **5 Content Skip Toggles (Audio Only)**: Skip **Headers/Footers & Page Numbers** (PDF), **Footnotes/Citations**, **Code Blocks**, **Formulas**, and **Image Captions**; URLs and emails read cleanly as words. PDF Read-Aloud buffers up to **40 pages** ahead when the screen is off.
- **Pronunciation Dictionary (Synced)**: Define up to **500** custom term/polyphone replacements across devices (blank replacement skips the word).
- **Local Opus Cache**: Caches custom endpoint audio locally at `16 / 24 / 32 kbps` (`0.5–16 GB` cap; never synced or backed up) while protecting the current and adjacent chapters during cleanup.
- **Desktop Mini Window & Head-Tail Truncation**: Supports Always-on-Top and Hide-from-Taskbar; drag anywhere on the card to move and drag the outer edge to resize across **Mini Capsule / Standard / Large Lyric** layouts, hover for **Always on Top / Return to KineX / Close**, click **More → Sleep Timer** to cycle `15 → 30 → 60 min → End of Chapter → Off`, or click **Locate this sentence in KineX** to jump right back (`Start……End` truncation keeps long sentences readable).
- **Android Lock Screen & Shortcuts**: Toggle screen-off / background lock-screen controls (with lock-screen Excerpt & Undo). Desktop builds allow toggling **Global OS-wide** mode per shortcut across all 9 Read-Aloud commands.

</div></details>

<a id="recording"></a>
## 3. Synced Audio Recording & Replay

![Recordings and Linked Notes panel](assets/en/p09-recording.webp)

*Record lectures while writing on your whiteboard or PDF; tap any linked card's badge later to start playback right before you wrote it.*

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

- **Sources, Pre-Roll & 3 Linking Modes**: Record from **Microphone**, **System/Tab Audio**, or **Mic + System** (`16–64 kbps`, configurable `0–10s` pre-roll defaulting to `1s`). Link notes via ① **Auto-link while recording**, ② **Auto-link during playback**, or ③ **Manual Bind Now / Time Range** across boards and PDFs (`Alt+B` bookmark, `Alt+L` bind; a single note can bind to multiple time segments in the same recording with dropdown jump, and accidental unlinks support one-click **Undo last unlink**).
- **Persistence, Export & Recovery**: Closing the recording window keeps recording running cleanly in the header pill; single-segment recordings export directly as `.webm / .ogg / .m4a`; soft-deleted recordings can be restored via **Restore Recording**, and interrupted sessions can be salvaged via **Recover Saved Prefix**. Note: browsers pause recording if backgrounded, and recording time does not earn study points.

<a id="search"></a>
## 4. Global Search, Regex Filters, Batch Highlights & Favorites

![Global Search overlay across themes, materials, cards, highlights, and flashcards](assets/en/p10-search.webp)

*Use `Ctrl+F` to search the **current material or whiteboard**, and `Ctrl+Shift+F` for **Global Search** across all themes, materials, cards, highlights, and flashcards.*

### Query Syntax, Condition Groups & Batch Highlights

- **Operators & 9 Fields**: Combine spaces/`&`/`AND`, `|`/`OR`, `-`/`!`/`NOT`, `(...)`, and `"exact phrases"`, plus field filters `filename:`, `title:`, `content:`, `tag:`, `path:`, `card:`, `excerpt:`, `note:`, and `source:`.
- **Condition Groups & RE2 Regex**: Build nested `AND / OR / NOT` groups and run per-paragraph **RE2 regex** (no backreferences or lookarounds for safety); filter by object type, format, hierarchical tags, text source (native/OCR/subtitles/transcript), file availability, or highlight color, and **Save / Load Search Presets**.
- **Batch Highlight & Optional Auto-Excerpt**: In Theme Material Search, select multiple results to **Send to AI Thematic Reading** or run **Batch Highlight & Excerpt** (exact match / sentence / paragraph scope, keep or overwrite existing highlights, mandatory count preview, pause/retry/undo). Shared reflow materials can also toggle **Other Themes' Annotations** read-only overlays.
- **Search Index & Cross-Device Sync**: Manage per-scope index budgets, offline pinning, and **Import OCR / Transcript JSON** under **Settings → Search Index**. Share indexes via **Index Device Connection** (LAN WebRTC pairing for indexes and text layers); legacy **WebDAV / S3** index sync is **download-only** (publishing stopped due to lack of E2EE).

### Global Favorites (`Alt+F`)

- Accessible as an app-wide floating panel (`Alt+F`) and a pinnable whiteboard drawer—referencing starred excerpts, strokes, images, Markdown, and links without duplicating files.
- Supports boolean search (`&`/`|`/`-`, plus `tag:` in drawer), Grid/List views (click active button for `40%–160%` thumbnail & `1–30` column sliders), 6 sorts, theme/rating/nested-category filters (retaining previews even for deleted themes), `2,000`-char notes, global tags, placement jump lists, and multi-select drag-to-board cloning.

<a id="learning"></a>
## 5. Study Statistics, Random Fun, Custom Rewards & Leaderboard

![Study Statistics dashboard with activity heatmap, points, streaks, and custom rewards](assets/en/p15-stats.webp)

*Track focused reading, organizing, and flashcard review across 6 tabs—turning daily effort into Study DNA analytics, gear bonuses, custom real-world rewards, and friendly leaderboards.*

```mermaid
flowchart LR
    A["Effective Study<br/>Read, Organize, Review"] -->|Every 25 min| B["+1 Base Point<br/>Daily & Gear Multipliers"]
    A -->|Hit milestone| C["Complete Tasks<br/>Auto-claim / Manual claim"]
    B --> D["Point Exchange"]
    D --> E["Titles & Boosts<br/>Higher earn rate"]
    D --> F["Streak Guards<br/>Auto-repair missed days"]
    D --> G["Custom Rewards<br/>4-tier redeem ceremony"]
```

- **Activity Timer, Manual Log & Re-Attribution**: Timer auto-pauses after `5 min` idle in Reading or `2 min` idle in Organizing/Reviewing (and on lock/blur). Use **+ Manual Entry** for offline study (never awards points, qualifying days, or tasks). Blocks within `15 min` merge cleanly and can be **Re-Attributed** to the right book/theme anytime.
- **Calendars, Charts & Study DNA**: Monthly calendars scale pie charts by study hours; the **Year view** renders an **Annual Heatmap** and **Projected Annual Total** (≥7 basis days). Explore 30-day bars, 24h **Study Clock**, **4 Session Archetypes**, **Study DNA** (unlocks at 20 study days), and **Theme Material 4-Stage Funnels + Waiting to Continue**.
- **Points Formula, Random Fun & Annual Companion**:
  - Every **25 effective minutes** (carried across days) earns **1 base point**, scaled by **Daily Cumulative Bonus** (`60/120/180/240 min` → `+10%` to `+40%`) plus equipped Title & Boost percentages;
  - **Random Fun** combines Base Luck (`0–100`) with **Annual Companion Extra Luck** (`+5` per 365-day year with `≥243` active study days, capped at `+20`—boosting `Good Luck / Great Fortune / Legendary Chest +10 pts` odds while Guards block `-0.5` slips).
- **3 Equipment Slots, Streak Guards, Custom Rewards & Leaderboard**:
  - Equip 1 **Title** (39 active titles), 1 **Boost Card**, and 1 **Streak Guard** (auto-repairs streak gaps once today hits `25 min`, up to **6 repaired days/month**; unused unequipped shop items are **100% refundable**);
  - **Custom Rewards**: 6 one-tap presets (milk tea, movie, new book, dinner, weekend trip, long journey) or custom images with pace estimates, **4-tier animated redeem ceremonies & SFX**, and Fulfilled / Cancel-Refund tracking;
  - **Leaderboard**: Publicly viewable hourly (`Weekly / Monthly / All-Time` × `Total / Reading / Organizing / Reviewing`). Opt-in requires sign-in, a permanent nickname (anonymizable), `≥14` age/guardian consent, uploads daily durations only (never book titles), and supports reporting & instant data deletion.
