# KineX · Quick Start & User Guide

KineX brings deep reading, infinite whiteboards, pressure-sensitive ink, FSRS spaced repetition, and AI study together on a single desk. Follow the **4 quick steps** below to complete your first reading-to-whiteboard loop in minutes, then dip into dedicated chapters whenever you want more depth.

> Written for **KineX 0.1.3**, covering desktop (macOS & Windows) as well as phones, tablets, and styluses. Legacy single-page bookmarks (such as `guide/#en-sync`) redirect automatically to their new chapters.

<a id="quick-start"></a>
## 1. Quick Start: Your First Reading Loop in 4 Steps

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

*Under a minute end-to-end: create a reading theme, import a book or lecture, send excerpts onto the whiteboard, and jump back to the exact source page anytime.*

### Core Concepts at a Glance

| Concept | What It Does |
| :--- | :--- |
| **Workspace** | Holds your complete collection of themes, materials, whiteboards, flashcards, and study history; desktop apps can mount local folders and switch across multiple workspaces |
| **Reading Theme** | A dedicated study desk grouping books, papers, web copies, and lectures around one subject or project |
| **Material** | PDFs, e-books, offline web articles, images, audio, and video stored or referenced inside a theme |
| **Reader** | Center pane for reading documents, watching lectures, highlighting, hand-annotating, and excerpting |
| **Whiteboard** | Infinite canvas for excerpt cards, Markdown notes, structure trees, paper sheets, ink strokes, and connectors |
| **Flashcards** | Incremental reading/writing **Topics** and FSRS-6 active-recall **Items** |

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
### Step 1 · Create a Reading Theme (Meet Home)

![Home overview showing folder tree, due queue, theme cards, search, and Data History](assets/en/p01-home.webp)

*Home works like your master bookshelf: keep every book, paper, and lecture for one course or project inside a single **Reading Theme**. On desktop, single-click selects and double-click (or `↩` / `Enter`) opens; on touchscreens, a single tap opens right away.*

1. On Home, click **New** (creating while viewing a folder places it there automatically; creating inside **Favorites** stars it);
2. Enter a clear title (such as *"Cognitive Psychology"* or *"Compilers"*) and click **Create**;
3. Double-click the cover card on desktop (or tap once on phones and tablets) to enter the three-column workspace.

<details class="gd-fold">
<summary>Expand: Home Navigation Rail, Overview Dashboard, 5-Level Folders & Theme Maintenance</summary>
<div class="gd-fold-body">

- **8 Built-In Views**: `Overview` (default), `Repository`, `Favorites`, `Tags`, `Recent` (last 12 opened themes), `Unclassified`, `Missing Materials`, and `Archived`.
  - Drag the sidebar edge to resize or collapse it into a compact icon rail (swipe horizontally on touchscreens);
  - Click the top sliders icon to open **Navigation Manager**, where you can hide optional views, reorder via drag or `⌥↑` / `⌥↓` (macOS) / `Alt+↑` / `Alt+↓` (Windows), or restore defaults.
- **Overview Dashboard**:
  - **Continue Reading**: Syncs your 4 most recently active themes and last open documents across devices with one-click **Continue**;
  - **Today's Learning**: Tracks today's focused study time, daily goal bar, current streak, and **Weekly Reading Goal** (`0 / 1 / 2 / 3 / 5 / 7` materials per week; `≥95%` progress or manually marking **Finished** counts automatically), plus a quiet **Due Flashcards** reminder when cards are waiting;
  - **Bookshelf Filters**: Filter recent themes by `All / Reading / Want to Read / Done`, paired with **Starred Themes**, **Haven't Read Lately** (14+ days idle), and **Recently Added**.
- **5-Level Nested Folders & Batch Organization**:
  - Organize up to **5 folder levels** with continuous vertical guide lines and right-aligned theme counts that swap in place to a `+` button on hover (narrow sidebars display compact depth badges). Deleting a folder never deletes themes—contents return safely to `Unclassified`;
  - **Drag & Multi-Select**: Drag folders on desktop—or press and hold ~`0.36 s` on touch—to drop onto a target's **upper edge** (insert before), **middle** (nest inside), or **lower edge** (insert after). Hold `⌘ + Click` (macOS) or `Ctrl + Click` (Windows) to multi-select themes and move, star, or archive them in batch.
- **Search, Views & Maintenance**:
  - Home search supports boolean operators (space / `&` = AND, `|` = OR, `-` = exclude), with **List**, **Cover**, and **Grid** view modes top-right;
  - Right-click or long-press any theme for the right-side **Inspector**, Rename, Reading Status, Duplicate, Export `.kinex`, Replace / Merge Package, **Set Cover** (arrange up to 4 material covers or upload a custom image), and Delete (saves a 30-day Data History restore point automatically);
  - Expand **Maintenance** at the bottom of the Inspector to roll back to your last 3 pre-restore backups, batch-relink missing materials by filename, or clean unused files.
- **Home Tags View**: Click any tag in the shared hierarchical tag tree (includes sub-tags automatically) to gather matching Materials, Favorites, and Whiteboard Cards across themes.

</div></details>

### Step 2 · Import Your Study Materials

![Import menu and Materials sidebar showing files, folders, media sources, and web import](assets/en/p03-add-menu.webp)

*Start light—drop in the single PDF, e-book, or lecture you plan to study today.*

1. Click **+** at the top of the left **Materials** sidebar (or drag files and folders straight into the window);
2. Pick **Import Materials** (`PDF`, `EPUB`, `MOBI`, `AZW3`, `FB2`, `TXT`, `HTML`, `Markdown`, images, or local audio/video), **Add Web Page**, or **Add Media Source**;
3. Click any item in the list to open it immediately in the center Reader pane.

### Step 3 · Highlight & Excerpt Straight to the Whiteboard

![Reader highlight action menu showing color swatches, Excerpt to Board, Comment, and Read Aloud](assets/en/p04-highlight-menu.webp)

*Every excerpt card keeps its original book title and exact page or timestamp automatically—no manual copy-pasting.*

1. Drag across text with a mouse or stylus (on touchscreens, press and hold ~`0.3 s` to select cleanly by word and adjust the circular handles); for figures, formulas, or scanned pages, switch to **Rectangle (`R`)** and draw a crop box;
2. Tap **Excerpt to Board** in the floating popover to create a linked card on the whiteboard;
3. **Speed tip**: Switch the reader toolbar to **Auto-Excerpt (`A`)** so every highlight lands on the board the moment you release—or pin a target card on the board (`⌘⌥P` on macOS / `Ctrl+Alt+P` on Windows) so new excerpts mount neatly right underneath it.

### Step 4 · Build Structure on the Board & Jump Back Anytime

1. Drag cards freely across the **Whiteboard**, or hold `⌥ + Drag` (macOS) / `Alt + Drag` (Windows) to snap cards directly into a structure tree (on touchscreens, long-press a card and keep dragging to restructure); double-click blank canvas anytime to write your own note card;
2. Press `⌘G` (macOS) / `Ctrl+G` (Windows) to wrap selected cards into a group, or drag the quick-link dot at a card's top-right corner onto another card to connect them with an arrow;
3. Whenever you review your board later, click any card's left **source stripe / page badge** to scroll the Reader straight back to that passage with a gentle highlight flash.

<div class="gd-callout info">
  <strong>Those 4 steps cover 90% of daily reading and synthesis.</strong>
  <span>Whenever you are ready to schedule <strong>FSRS flashcards & incremental reading</strong>, generate <strong>AI Study guides & quizzes</strong>, or sync encrypted workspaces across desktop and mobile, jump into the chapters below.</span>
</div>

<a id="chapters"></a>
## 2. Guide Chapters

<div class="gd-cards">
  <a class="gd-card" href="reading/">
    <small>CHAPTER · 02</small>
    <strong>Themes, Materials & Reading</strong>
    <span>All formats & Shared Library, flicker-free 600 MB PDFs, typography & paper textures, pinned excerpt targets, Web Reader, and 14 video platforms.</span>
  </a>
  <a class="gd-card" href="whiteboard/">
    <small>CHAPTER · 03</small>
    <strong>Whiteboard & Ink</strong>
    <span>Multi-board splits & detached windows, smart structure trees & outline folding, block Markdown editor, quick connectors & proxy anchors, pressure ink, and clickable exports.</span>
  </a>
  <a class="gd-card" href="recall/">
    <small>CHAPTER · 04</small>
    <strong>Flashcards & Incremental Reading</strong>
    <span>FSRS-6 scheduling, stay-on-source extracts & Reading Points, multi-group cloze & occlusion, 30-day backlog distribution, analytics dashboard, and batch organizer.</span>
  </a>
  <a class="gd-card" href="ai/">
    <small>CHAPTER · 05</small>
    <strong>AI Study, Chat & Learning Path</strong>
    <span>Anti-spoiler self-tests & Audio Overviews, 3-track web AI Chat, DAG Learning Paths, 23 Local MCP tools, LAN AI Relay, and usage billing.</span>
  </a>
  <a class="gd-card" href="media/">
    <small>CHAPTER · 06</small>
    <strong>Media, Read-Aloud, Recording & Stats</strong>
    <span>Screen-ink spotlights & MKV subtitles, Read-Aloud & LAN voices, linked audio recording, boolean/regex search, Global Favorites, Study DNA, and Leaderboard.</span>
  </a>
  <a class="gd-card" href="sync/">
    <small>CHAPTER · 07</small>
    <strong>Workspace, Sync & Backup</strong>
    <span>Desktop workspace folders, E2EE Cloud Sync (S3 / Tencent COS / Alibaba OSS / WebDAV), zero-config LAN sync, archive backups, and 7-tier Data History.</span>
  </a>
  <a class="gd-card" href="settings/">
    <small>CHAPTER · 08</small>
    <strong>Account, Settings, Shortcuts & FAQ</strong>
    <span>Account & relayed verification, 15 settings tabs, multi-color diagnostic console, stylus & touch gestures, full macOS / Windows shortcuts, and FAQ.</span>
  </a>
</div>

<div class="gd-signpost">
  <div>
    <small>OPEN ECOSYSTEM · FOR DEVELOPERS & ADVANCED USERS</small>
    <strong>Want to install plugins, connect local MCP assistants, or build extensions?</strong>
    <p>Visit the Developers & Plugins Hub for <code>.kxplugin</code> installation, 8 official downloadable plugins, Plugin API v1.3 specs, and the Local MCP Server (<code>127.0.0.1:45129/mcp</code>).</p>
  </div>
  <a class="gd-btn" href="../developers/">Open Plugins & API Docs →</a>
</div>

<a id="workspace"></a>
## 3. Three-Column Workspace, Split Layouts & Header Tray

![Three-pane workspace: Materials sidebar, PDF reader with highlights, infinite whiteboard, and header tray](assets/en/p02-workspace.webp)

*Each reading theme gives you a complete desk: Materials, Outline, and Notes on the left; Reader or Media Player in the center; and an infinite Whiteboard on the right.*

### Workspace Layout & Pane Switching

In side-by-side split view, shared tool, undo, find, and zoom shortcuts automatically target whichever pane you hovered or clicked last. While hovering or focused inside the left sidebar (outside text inputs), press `←` / `→` to flip between **Materials / Outline / Notes**.

| Layout or Panel Action | macOS | Windows | Mouse & Touch Gesture |
| :--- | :--- | :--- | :--- |
| **100% Reader** (press again for split) | `⌥1` | `Alt+1` | Drag main divider past the whiteboard edge; swipe phone top strip |
| **100% Whiteboard** (press again for split) | `⌥2` | `Alt+2` | Drag main divider past the reader edge; swipe phone top strip |
| **Restore Split View** | `⌥A` | `Alt+A` | Pull inward from the screen edge; **double-click main divider** for 50:50 |
| **Focus Current Pane / Switch Area** | `⌥Q` | `Alt+Q` | 3-finger horizontal swipe (switch) / 3-finger spread (100% current) |
| **Toggle Left-Right / Top-Bottom Axis** | `⌥\` | `Alt+\` | Header **Layout** menu |
| **Swap Reader & Whiteboard Sides** | `⌘⌥\` | `Ctrl+Alt+\` | Hover the center of the main divider and click **`⇄`** |
| **Materials / Outline / Notes Sidebar** | `⌥M` / `⌥O` / `⌥N` | `Alt+M` / `Alt+O` / `Alt+N` | Bottom-left float dock; mobile **Left → Right swipe** on page |
| **Boards List / Action History** | `⌥W` / `⌥H` | `Alt+W` / `Alt+H` | Whiteboard top-right list button / History icon beside Redo |
| **In-Pane Find / Global Search** | `⌘F` / `⌘⇧F` | `Ctrl+F` / `Ctrl+Shift+F` | Header Search button (`↩` / `⇧↩` steps next/previous match) |

- **Smart Auto-Switching & Return Chips**: Pressing `⌥W` / `Alt+W` from 100% Reader restores split view and opens the Boards list in one step; pressing `⌥O` / `Alt+O` from 100% Whiteboard jumps back to Reader Outline. Clicking a card's source badge from 100% Whiteboard into 100% Reader displays a 12-second **Return to Board** chip at the bottom (and **Return to Reader** in the reverse direction).
- **Nested Multi-Pane Readers**: Drag any file from **Materials**—or drag an open reader tab header—onto another reader pane's **top / bottom / left / right (split)** or **center (replace)** zone to compare multiple documents side by side, each with its own `1–4` column spread.
- **Detached Whiteboard Window (Multi-Monitor Desktop)**: Pop the whiteboard out into a native OS window on a second display (remembers multi-monitor geometry and syncs light/dark window chrome), switch or reclaim it from the main header pill, and drag excerpts straight across monitors onto the detached board.
- **Viewport-Paginated Menus & Header Tray (`…`)**:
  - **Flashcards** and **Settings** stay pinned top-right by default while **AI Study, AI Chat, Global Search, Favorites, Study Stats, Sync, Recording, Layout, Theme, Action History**, and **Data History** live inside **`…`** (pin and drag-reorder per device);
  - Context menus, submenus, and popovers clear top bars and soft keyboards automatically, paginating whole items (`‹ 1 / N ›`) on short screens so nothing gets clipped; floating windows (Search, Shared Library, Favorites) collapse to title bars, reset size on edge double-click, and nudge via arrow keys when focused.

<a id="mobile"></a>
## 4. Phone & Tablet Controls and Touch Gestures

Designed for one-handed phones and stylus tablets, KineX tucks heavy toolbars away into a bottom Home tab bar, a slim top strip, a tap-to-reveal **Reading Bar**, an edge float dock, and **1:1 finger-tracking horizontal drawers**.

<div class="gd-phone-videos">
  <figure>
    <video class="phone" controls preload="none" playsinline poster="assets/en/v08-mobile-gestures.webp">
      <source src="assets/en/v08-mobile-gestures-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"'>
      <source src="assets/en/v08-mobile-gestures-h264.mp4" type="video/mp4">
    </video>
    <figcaption>Mobile gestures in action: top-strip horizontal flip, long-press action customization, and 1:1 left/right reader drawers.</figcaption>
  </figure>
  <figure>
    <video class="phone" controls preload="none" playsinline poster="assets/en/v05-phone.webp">
      <source src="assets/en/v05-phone-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"'>
      <source src="assets/en/v05-phone-h264.mp4" type="video/mp4">
    </video>
    <figcaption>On-the-go reading & review: highlight to whiteboard, scrub pages smoothly, and grade due FSRS cards.</figcaption>
  </figure>
</div>

### Immersive Fullscreen & Smart Auto-Hide

- **Immersive Fullscreen**: Entering a theme or whiteboard hides system status and navigation bars automatically (pull from the top edge to peek), adapting cleanly across tablets, standard screens, and camera cutouts (**Settings › Appearance**).
- **Auto-Hide on Scroll & Ink**: Scrolling pages or writing on the canvas tucks away 7 chrome layers—including top bar, reader bars, edge dock, and board badges (individually toggleable); tap the center of a reading page anytime to reveal the title bar and bottom progress scrubber.
- **Layered Back Navigation**: On Android, hardware/gesture Back dismisses modals → drawers → settings sub-pages one layer at a time before exiting your reading theme to Home.

### Top Slim Strip: Instant Fullscreen Flip & Long-Press Customization

![Top Slim Strip controls: swipe sideways 48px to toggle 100% Reader and 100% Whiteboard, tap or pull down to reveal actions](assets/en/p13a-mobile-strip-swipe.webp)

*On phones and collapsed tablet headers, the top bar condenses into a slim strip with **Home**, **Notifications**, and a gesture-ready center bar.*

- **Swipe Sideways for Instant Flip**: Swipe left or right across the top strip (even while hidden) to jump straight between **100% Reader ⇄ 100% Whiteboard** without stepping through a narrow phone split; swipe back to return (customizable under **Settings › Touch Gestures**).
- **Tap or Pull Down**: Opens the `Reader / Split / Board` layout switcher and action grid. During active voice recording, the center bar turns into a live red timer pill—tap it to open the recorder.

![Long-press drag reorder inside the Top Strip menu: hold 0.3s to float a glass preview tile, replace center targets, or squeeze items into More](assets/en/p13b-mobile-strip-reorder.webp)

*The top row holds your 5 primary tools while the rest live in **More**: press and hold any tile ~`0.3 s` to lift a frosted drag preview with haptic feedback—drop onto a button's **center** to swap places, drop onto a **gap** to insert and push the last tile into **More**, or drag downward to store in **More**. Custom layouts save independently per device.*

### Bidirectional 1:1 Reader Swipe Drawers

![Bidirectional 1:1 reader swipe drawers: Left-to-Right opens Materials/Outline/Notes, Right-to-Left opens AI Study/Chat Hub](assets/en/p13c-mobile-swipe-drawers.webp)

*In **100% Reader** view, swipe horizontally across the page body to pull open side drawers with 1:1 finger tracking:*

- **Left → Right Swipe (Materials / Outline / Notes)**: Restores your last active tab while staying clear of the far-left system/Home back edge.
- **Right → Left Swipe (Unified AI Study & Chat Hub)**: Tapping any inline citation automatically closes the drawer and flashes the cited sentence. From any view—including 100% Whiteboard—swiping left from the **upper-right screen edge** also summons the AI Hub without colliding with lower-edge OS back gestures.
- **Stylus & Zoomed-Page Safeguards**: Stylus tablets (with Touch Ink off) allow 1-finger or 2-finger drawer swipes across all 7 PDF tools. Finger-only devices allow immediate 1-finger drawer swipes across `T / A / H / R / M` (`R` and `M` initiate selection via a ~`0.26 s` long press), while zoomed-in PDF pages, Eraser, and Touch-Ink Pen dedicate 1-finger drags to smooth panning/inking and use **2-finger horizontal swipes** for drawers.

### Phone & Tablet Gesture Reference

![Mobile and tablet adaptive layout with Home feed, split tablet pane, and overflow customization](assets/en/p13-phone.webp)

| Device | Touch Gesture | Result |
| :--- | :--- | :--- |
| **Phone** | Top strip **Left / Right Swipe** | Instant **100% Reader ⇄ 100% Whiteboard** toggle |
| **Phone / Foldable** | Strip menu **0.3 s Long-Press Drag** | Customize top 5 primary actions (swap, insert, or move to More) |
| **Phone / Tablet** | Reader **Center Tap** | Reveal or hide title bar and bottom page scrubber |
| **Phone / Tablet** | Reader **Left → Right** / **Right → Left Swipe** | 1:1 drawer for **Materials·Outline·Notes** or **AI Study·Chat** (use 2 fingers when zoomed in) |
| **Phone / Tablet** | Reader **2-Finger Parallel Drag** | Scroll or turn pages while annotation tools are active, separate from pinch-zoom |
| **Phone / Tablet** | **Far-Left Edge Right Swipe** / **Upper-Right Edge Left Swipe** | `<` bubble back to Home / Open AI Hub from any workspace view |
| **Tablet** | Header **`↑` Collapse** / **`…` › Customize Top Bar** | Collapse desktop header into a slim strip; pin up to 6 header icons |
| **Split View** | Divider **Over-Drag / Edge Pull-Back / Double-Tap** | Snap into 100% fullscreen / Pull inward to restore split / Double-tap for 50:50 |
| **Android / Mobile** | **Volume-Key Paging** & **LAN AI Relay** | Turn pages with hardware volume keys; share desktop local models or API channels over Wi-Fi |
