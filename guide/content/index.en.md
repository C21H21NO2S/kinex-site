# KineX · Quick Start & User Guide

Welcome to KineX: reading, infinite whiteboards, handwritten ink, FSRS spaced repetition, and AI study in one cohesive workspace. Follow the **4 lightweight steps** below to start reading and excerpting in just a couple of minutes—explore deeper chapters and Developer Docs whenever you need them.

> Written for **KineX 0.1.0**. Browse chapters below; legacy URL bookmarks (such as `guide/#en-sync`) automatically redirect to their new page.

<a id="quick-start"></a>
## 1. Quick Start: Begin Reading in 4 Simple Steps

```mermaid
flowchart TB
  subgraph P1["Set Up Workspace"]
    direction LR
    S1["① Create Theme<br/>One desk per subject"] --> S2["② Import Materials<br/>PDF / EPUB / Media / Web"]
  end
  subgraph P2["Read and Synthesize"]
    direction LR
    S3["③ Highlight + Excerpt<br/>Cards keep source anchors"] --> S4["④ Organize + Jump Back<br/>Arrange · click back to page"]
  end
  P1 --> P2
```

<video controls preload="none" playsinline poster="assets/en/v01-first-excerpt.webp">
  <source src="assets/en/v01-first-excerpt-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v01-first-excerpt-h264.mp4" type="video/mp4">
</video>

*See the essentials in under a minute: create a reading theme, import materials, excerpt passages onto the whiteboard, and click back to the exact source page anytime.*

### Core Concepts & Workspace Hierarchy

| Term | What It Does |
| :--- | :--- |
| **Workspace** | Stores an entire collection of themes, materials, whiteboards, flashcards, and study logs (mounts a local folder on desktop; supports multiple workspaces) |
| **Reading Theme** | A dedicated project desk organizing books, papers, web copies, and lectures around one subject |
| **Material** | Books, documents, web snapshots, standalone images, audio, and video inside a theme |
| **Reader** | Center pane for reading text, playing media, highlighting, annotating, and excerpting |
| **Whiteboard** | Infinite canvas for excerpt cards, Markdown notes, paper cards, ink strokes, learning paths, and links |
| **Flashcards** | FSRS-6 active-recall Items and incremental reading/writing Topics |

```mermaid
flowchart TD
    L["Workspace"] --> T1["Theme A"]
    L --> T2["Theme B"]
    L --> F["Flashcards & Study Logs"]
    T1 --> M["Materials<br/>Books, Docs, Web, Images, Media"]
    T1 --> W["Whiteboard<br/>Main board + Sub-boards / References"]
    M -->|Open in Reader| R["Reader (Multi-pane Split Supported)"]
```

<a id="home"></a>
### Step 1 · Create a Reading Theme (Explore Home)

![Home overview showing folder tree, due queue, theme cards, search, and Data History](assets/en/p01-home.webp)

*Home acts as your project bookshelf: group books, papers, notes, and lectures for one subject inside a single **Reading Theme**. On desktop, single-click selects and double-click (or `Enter`) opens; on touchscreens, a single tap opens.*

1. On Home, click **New** to add a reading theme (creating inside a folder assigns it there; creating in **Favorites** stars it automatically);
2. Give it a clear title (such as *"Cognitive Psychology"* or *"Machine Learning"*) and click **Create**;
3. Double-click the cover card (single-tap on phones) to open its integrated workspace.

<details class="gd-fold">
<summary>Expand: Home Navigation Rail, Overview Dashboard, Nested Folders & Theme Maintenance</summary>
<div class="gd-fold-body">

- **8 Built-In Root Navigation Pages**: `Overview` (default), `Repository`, `Favorites`, `Tags`, `Recent` (last 12 opened themes), `Unclassified`, `Missing Materials`, and `Archived`.
  - Collapse the sidebar into a `58 px` icon rail (or swipe horizontally on touchscreens) and drag its divider to resize width;
  - Open **Navigation Manager** from the header sliders button to hide non-locked items, reorder via drag or `Alt + ↑ / ↓`, or restore defaults.
- **Overview Dashboard**:
  - **Continue Reading**: Syncs your 4 most recently opened themes and last active documents across devices with one-click **Continue**;
  - **Today's Learning**: Shows today's focus time vs. daily goal bar, current/best streak, plus your **Weekly Reading Goal** (`0 / 1 / 2 / 3 / 5 / 7` materials per week; reading progress `≥95%` or manually marking **Finished** counts automatically). Also surfaces a quiet **Due Flashcards** link opening a per-theme due dialog (**Review These**, **Review All**, **Hide Today**, or **Don't Remind**);
  - **Bookshelf & Bottom Cards**: Filter your 12 most recent themes by `All / Reading / Want to Read / Done`, alongside **Starred Themes**, **Haven't Read Lately** (≥14 days idle), and **Recently Added**.
- **Unlimited Nested Folders & Multi-Select Drag**:
  - Right-click any folder to **Rename**, **New Subfolder**, change **Folder Color**, or **Delete** (contained themes return safely to `Unclassified`);
  - Dragging folders on desktop—or holding `360 ms` on touch—uses 3 vertical drop zones: **top 28%** (insert before), **middle 44%** (nest inside), **bottom 28%** (insert after). Hold `Ctrl/Cmd + Click` to multi-select themes and drop them onto folders, Favorites, or Archive.
- **Search Syntax, 3 Views & Theme Inspector / Maintenance**:
  - Home search supports boolean operators (`&` / space = AND, `|` = OR, `-` = exclude); switch between **List**, **Cover**, and **Grid** views;
  - Theme context menu & right-side **Inspector** offer **Duplicate**, **Export `.kinex`**, **Replace / Merge Package**, **Set Cover** (pick & drag up to 4 material covers, or upload custom WebP images kept in theme storage), and **Delete** (auto-creates a 30-day version-history backup first);
  - **Maintenance** (inside Inspector): Download or roll back to the last 3 **Pre-restore Backups**, batch **Relink Missing Materials** by filename, or scan & **Clean Unused Files**.
- **Home Tag Browser**: Browse the library-wide hierarchical tag tree; clicking any tag (including sub-tags) aggregates matching **Materials** and **Favorites** across themes and jumps to Global Search for matching **Whiteboard Cards**.

</div></details>

### Step 2 · Import Your Reading Materials

![Import menu and Materials sidebar showing files, folders, media sources, and web import](assets/en/p03-add-menu.webp)

*No need to set up everything upfront—start with just the one PDF, EPUB, or video you want to read today.*

1. Click **+** at the top of the left **Materials** sidebar (or drag and drop files or entire folders anywhere into the window);
2. Choose **Import materials** (**PDF, EPUB, MOBI, AZW3, FB2, TXT, HTML, Markdown, standalone images**, or local media), **Add media source**, or **Import web article**;
3. Click any file in the left list to open it immediately in the center reader pane.

### Step 3 · Highlight & Send Excerpts to the Whiteboard

![Reader highlight action menu showing color swatches, Excerpt to Board, Comment, and Read Aloud](assets/en/p04-highlight-menu.webp)

*No manual copy-pasting needed—every excerpt card permanently remembers its exact book title and source page or timestamp.*

1. Drag across any passage with your mouse or finger (touch/stylus holds `0.3 s` to select cleanly by word with drag handles)—or switch the reader toolbar to **Rectangle (`R`)** to crop figures, equations, or scanned pages;
2. Tap **Excerpt to Board** (or pick a highlight color) in the floating popover to drop that snippet onto your right-side whiteboard;
3. **Shortcut tip**: Switch to the **Auto-Excerpt (`A`)** tool so every highlight automatically creates a linked whiteboard card the instant you release—even in 100% Reader mode, excerpts queue locally and land in order when you switch back to the board.

### Step 4 · Arrange Cards on Your Board & Jump Back Anytime

1. On the infinite **Whiteboard**, drag related excerpts together (or **`Alt`-drag** structure nodes to reparent, detach, or reorder with live tree preview), zoom smoothly with scroll or pinch gestures, and double-click blank canvas to jot down quick notes;
2. Press `Ctrl + G` to wrap selected cards into solid or dashed groups, or press `L` and click two cards to draw quick bidirectional links;
3. Later, clicking any card's left **source stripe / page badge** immediately scrolls the reader back to that exact page and briefly flashes the original quote.

<div class="gd-callout info">
  <strong>That's all you need for everyday reading and note-taking.</strong>
  <span>Once you have built a collection of notes and want to turn them into <strong>FSRS spaced-repetition flashcards</strong>, generate quizzes with <strong>AI Study</strong>, or sync across devices, explore the chapters below at your own pace.</span>
</div>

<a id="chapters"></a>
## 2. Guide Chapters

<div class="gd-cards">
  <a class="gd-card" href="reading/">
    <small>CHAPTER · 02</small>
    <strong>Themes, Materials & Reading</strong>
    <span>All formats, Shared Library, multi-column typography & paper textures, drag-to-board trees, Web Reader, and 14 video platforms.</span>
  </a>
  <a class="gd-card" href="whiteboard/">
    <small>CHAPTER · 03</small>
    <strong>Whiteboard & Ink</strong>
    <span>Multi-board splits & detached windows, Alt/touch structure drag, block-mode Markdown editor, hold-to-shape vector ink & lossless stroke width, Paper cards & smart exports.</span>
  </a>
  <a class="gd-card" href="recall/">
    <small>CHAPTER · 04</small>
    <strong>Flashcards & Incremental Reading</strong>
    <span>FSRS-6 & Dunlosky learning science, 4 body types (incl. polygon occlusion), 30-day backlog distribution, incremental writing & parameter optimizer.</span>
  </a>
  <a class="gd-card" href="ai/">
    <small>CHAPTER · 05</small>
    <strong>AI Study, Chat & Learning Path</strong>
    <span>Anti-spoiler self-test & Audio Overview, 3-track web AI Chat, DAG Roadmap & diagnostic skip, 23 MCP tools, LAN AI Relay & billing.</span>
  </a>
  <a class="gd-card" href="media/">
    <small>CHAPTER · 06</small>
    <strong>Media, Read-Aloud, Recording & Stats</strong>
    <span>Screen ink spotlight & MKV subtitles, Read-Aloud & LAN voices, linked recording, regex search & batch highlights, Favorites, Study DNA & Leaderboard.</span>
  </a>
  <a class="gd-card" href="sync/">
    <small>CHAPTER · 07</small>
    <strong>Workspace, Sync & Backup</strong>
    <span>Desktop folders & 20+ blocked cloud drives, E2EE Cloud/S3/WebDAV, zero-config LAN sync, `.kinex`/`.zip` backups & 7-tier Data History.</span>
  </a>
  <a class="gd-card" href="settings/">
    <small>CHAPTER · 08</small>
    <strong>Account, Settings, Shortcuts & FAQ</strong>
    <span>14-day relayed verification, feedback & About updates, 15 settings tabs, stylus side-buttons & touch gestures, 120+ shortcuts & FAQ.</span>
  </a>
</div>

<div class="gd-signpost">
  <div>
    <small>OPEN ECOSYSTEM · FOR DEVELOPERS & ADVANCED USERS</small>
    <strong>Looking to install plugins, connect local MCP assistants, or build custom extensions?</strong>
    <p>Visit the dedicated Developers & Plugins Hub for <code>.kxplugin</code> installation, 8 official downloadable plugins, Plugin API v1.2 docs, and the Local MCP Server (<code>127.0.0.1:45129/mcp</code>).</p>
  </div>
  <a class="gd-btn" href="../developers/">Open Plugins & API Docs →</a>
</div>

<a id="workspace"></a>
## 3. Three-Column Workspace, Multi-Pane Splits & Action Tray

![Three-pane workspace: Materials sidebar, PDF reader with highlights, infinite whiteboard, and header tray](assets/en/p02-workspace.webp)

*One theme works like an integrated study desk: sources and outlines on the left, reader or video player in the center, and infinite whiteboard on the right.*

- **One-Step Layout Switching & Divider Gestures**:
  - Shortcuts: `Alt + 1` (100% Reader, press again for split), `Alt + 2` (100% Whiteboard, press again for split), `Alt + A` (restore split), `Alt + Q` (focus the hovered or last-clicked pane to 100% in split view, or switch to the other pane in 100% view), `Alt + \` (horizontal/vertical axis), `Alt + Shift + \` (swap Reader and Whiteboard sides); when hovering or focused in the left sidebar (outside text fields), press `← / →` directly to switch between **Materials / Outline / Notes**; in split view, shared shortcuts (`T/B/H/E/M`, `Ctrl+Z/Y`, `Ctrl+F`, `Ctrl+=/−/0`) automatically target the hovered or last-clicked pane;
  - Smart layout auto-switching: switching to 100% Reader with no open file automatically expands the Materials sidebar; opening Outline (`Alt+O`) from 100% Board switches to the Reader; pressing `Alt+W` in 100% Reader restores split view and opens the Boards list in a single press;
  - Divider: Pull **`≥40 px`** past an edge to snap full-screen; pull **`≥32 px`** inward from the screen edge to restore split; **double-click** the main divider to reset 50/50 (or double-click multi-board dividers and AI Study/Chat/Roadmap drawer edges to reset default sizes), or hover the main divider center and click **`⇄`** to swap sides;
  - **12-Second Return Chips**: Jumping from 100% Whiteboard to an original source shows a **Return to Board** chip (and vice versa **Return to Reader**); placing a material onto the board shows **Placed on Board · View**.
- **Floating Windows, Global Favorites & Search Tricks**:
  - Floating windows (Search, Shared Library, Tag Picker) can collapse to title-bar-only, reset size/position in one click, and nudge position or resize via arrow keys (`Shift+Arrow` for larger steps) when focused;
  - The Global Favorites window supports double-clicking edges to reset size, dragging blank space to marquee-select (`Ctrl/Cmd` appends), `Shift+Click` range-select, `Ctrl+A`, and `Delete`;
  - In-document Find (`Ctrl+F`) steps next/previous with `Enter` / `Shift+Enter` (pressing `Ctrl+F` while collapsed expands and focuses it); search supports exact phrases `"..."`, grouping `(...)`, booleans (`AND/OR/NOT`, `&/|/-`), and field prefixes (`title:`, `tag:`, `note:`, `excerpt:`, `filename:`).
- **Nested Multi-Pane Readers**: Drag any file from the Materials sidebar—or drag an open reader title bar—onto another reader's **top / bottom / left / right (split)** or **center (replace)** drop zone to compare multiple documents side-by-side with independent `1–4` column/page layouts.
- **Detached Whiteboard Window (Desktop)**: Pop the whiteboard out to a second monitor (remembers multi-monitor window geometry), keep a **Switch to Board / Reclaim Board** pill in the main header, and drag excerpts across screens straight onto the detached board.
- **Draggable Bottom-Left Float Controls**: Quickly toggle the Sidebar or 100% Reader from the bottom-left dock; drag anywhere in the reader or right-click to reset to the corner.
- **12 Header Actions & Overflow Tray (`…`)**: Common tools (**Flashcards**, **Settings**) stay pinned top-right while **AI Study**, **AI Chat**, **Global Search**, **Favorites**, **Study Stats**, **Sync**, **Recording**, **Layout**, **Theme**, and **Data History** live in **`…`**, where you can pin and drag-reorder them per device. Sync alerts surface into the header automatically.

<a id="mobile"></a>
## 4. Phone & Tablet Exclusive Controls & Gestures

Built specifically for one-handed phones and stylus tablets, KineX tucks heavy toolbars away into a bottom tab bar, an **18 px Top Slim Strip**, a tap-activated **Reading Bar**, an edge **Float Dock**, and **1:1 finger-tracking horizontal swipe drawers** so you keep maximum reading space without sacrificing speed.

<div class="gd-phone-videos">
  <figure>
    <video class="phone" controls preload="none" playsinline poster="assets/en/v08-mobile-gestures.webp">
      <source src="assets/en/v08-mobile-gestures-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"'>
      <source src="assets/en/v08-mobile-gestures-h264.mp4" type="video/mp4">
    </video>
    <figcaption>Exclusive Mobile Gestures Walkthrough: top strip swipe (100% Reader ⇄ Board), long-press button reordering, and bidirectional reader swipe drawers.</figcaption>
  </figure>
  <figure>
    <video class="phone" controls preload="none" playsinline poster="assets/en/v05-phone.webp">
      <source src="assets/en/v05-phone-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"'>
      <source src="assets/en/v05-phone-h264.mp4" type="video/mp4">
    </video>
    <figcaption>Pocket Reading & Quick Review: excerpt lines onto the canvas, jump pages smoothly, and grade due FSRS flashcards.</figcaption>
  </figure>
</div>

### Immersive Fullscreen, Smart Auto-Hide & Top Slim Strip (`0.1.0`)

- **Immersive Fullscreen & Cutout Awareness**: Entering a reading theme or whiteboard automatically hides system status and navigation bars (swipe from the top edge to peek), adapting across tablets, notchless phones, and cutout screens (configurable in **Settings → Appearance**).
- **Smart Auto-Hide on Scroll & Ink**: Scrolling or writing automatically hides 7 UI chrome categories—including top bar, reader title/toolbars, floating dock, and board toolbars/badges (individually toggleable in **Settings → Appearance**); tap the center of a reading page to reveal the title bar and bottom **progress scrubber**.
- **Phone Home Bottom Tab Bar**: `Overview · Repository · Favorites · Recent · More`; tapping **More** slides out the full navigation drawer (Tags, Unclassified, Missing Materials, Archive, and all nested folders).
- **Reader Edge Float Dock**: Translucent chevron anchored to the reader edge—tap to toggle Sidebar or 100% Reader (auto-collapses after 3s), drag vertically or across sides to snap, or long-press/right-click to reset.
- **Android Layered System Back**: Pressing hardware Back closes overlays one layer at a time (modals → drawers → settings sub-pages) before exiting a theme to Home.

### Top Slim Strip: Swipe for 100% Reader ⇄ Whiteboard & Pull Down Panel

![Top Slim Strip controls: swipe sideways 48px to toggle 100% Reader and 100% Whiteboard, tap or pull down to reveal actions](assets/en/p13a-mobile-strip-swipe.webp)

*In phone workspaces and hidden immersive states, the top edge compacts to a slim strip with **Home**, **Notifications**, and an interactive center handle.*

- **Swipe Sideways (`≥48 px`) Across the Top Strip**: Works even while chrome is hidden to flip directly between **100% Reader** and **100% Whiteboard** without stepping through a cramped split view; swipe back anytime to return (customizable under **Settings → Touch Gestures → Top Strip Horizontal Swipe**).
- **Tap or Pull Down (`≥14 px`)**: Drops down the layout segmented bar (`Reader / Split / Board`) and action grid. While a voice recording is running, the center handle becomes a glowing live red timer pill—tap it to jump straight into the recording dialog.

### Long-Press Drag Reordering Inside the Strip Menu

![Long-press drag reorder inside the Top Strip menu: hold 0.3s to float a glass preview tile, replace center targets, or squeeze items into More](assets/en/p13b-mobile-strip-reorder.webp)

*The expanded strip menu keeps your 5 most-used primary actions on top while housing additional tools inside the expandable **More** grid.*

- **Hold ~0.3s to Lift & Drag**: Long-press any tile in either **Primary** or **More** (`320 ms`) to summon a floating frosted-glass drag tile with haptic feedback and live FLIP rearrangement.
- **Replace, Squeeze & Per-Device Memory**: Drop onto the **center** of an existing primary button to swap places cleanly; drop onto a **gap** or **More (`…`)** to insert at that slot and squeeze the trailing primary action into **More**; drag primary buttons into **More** to demote them. Layouts save independently per phone/tablet without affecting your desktop bar.

### Bidirectional 1:1 Reader Swipe Drawers (Materials & Unified AI Hub)

![Bidirectional 1:1 reader swipe drawers: Left-to-Right opens Materials/Outline/Notes, Right-to-Left opens AI Study/Chat Hub](assets/en/p13c-mobile-swipe-drawers.webp)

*When reading in **100% Reader** mode, swipe horizontally across the page body with 1 or 2 fingers with natural iOS-style rubber-band physics and 1:1 finger tracking:*

- **Left → Right Swipe**: Smoothly pulls open the left **Materials / Outline / Notes** drawer and automatically restores your last active tab while staying clear of the `0–18 px` left screen-back edge.
- **Right → Left Swipe**: Opens the unified **AI Study / AI Chat** hub on the right; tapping any inline citation automatically dismisses the drawer and flashes the exact source paragraph. From anywhere—even inside a full whiteboard—swiping left from the **upper-right edge (top 52%)** summons the AI Hub while avoiding Android/iOS bottom system back zones.
- **Smart Gesture Conflict Guards**: On stylus-equipped tablets (with Touch Ink off), **all 7 PDF tools** allow both 1-finger and 2-finger drawer swipes; on finger-only devices, Text Select / Auto-Excerpt / Highlighter / Rectangle / Selection (`R` & `M` activate via a ~`0.26s` long press) allow immediate 1-finger drawer swiping, while Eraser and Touch-Ink Pen support **2-finger horizontal swipes** cleanly across all 7 tools.

### Tablet Controls & Quick-Reference Gesture Table

![Mobile and tablet adaptive layout with Home feed, split tablet pane, and overflow customization](assets/en/p13-phone.webp)

*Tablets and unfolded foldables (`≥600 px`) keep the full desktop header beside dual-pane reading plus quick collapse/pinning controls:*

| Device | Exclusive Control | What It Does |
| :--- | :--- | :--- |
| **Phone** | **Top Strip Horizontal Swipe (≥48 px)** | Instant **100% Reader ⇄ 100% Whiteboard** flip |
| **Phone / Foldable** | **Strip Tile Long-Press (0.3s)** | Reorder, **replace**, **squeeze**, or demote primary actions per device |
| **Phone / Tablet** | **Center Page Tap / Left→Right / Right→Left Swipe** | Summon **Reading Bar** / 1:1 drawer for **Materials·Outline·Notes** or **AI Study·Chat** |
| **Phone / Tablet** | Reader **2-Finger Parallel Drag** (while annotation tools active) | Scroll or turn pages without switching tools, separate from pinch-zoom |
| **Phone / Tablet** | **Far-Left Screen Edge (`0–16 px`) Right Swipe** | Interactive `<` back bubble returns straight to Home |
| **Phone / Tablet** | **Upper-Right Screen Edge (top 52%) Left Swipe** | Open the AI Hub from any workspace state without fighting system back |
| **Tablet** | **Collapse Header Strip & Customize Top Bar** | Collapse top bar to a slim phone strip (`↑`), or pin up to 6 icons (`4` on phones) |
| **Both** | **Split Divider Over-Drag (`40 px`) / Edge Return (`32 px`) / Double-Tap** | Drag past limits to snap full-screen, pull back from screen edge to restore split, double-tap to center |
| **Android / Mobile** | **Volume-Key Paging & LAN AI Relay** | Turn reader pages via hardware volume keys; stream local desktop models and your own API providers over Wi-Fi |
