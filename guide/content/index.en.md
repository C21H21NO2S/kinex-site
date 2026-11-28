# KineX · Quick Start & User Guide

Welcome to KineX: reading, infinite whiteboards, handwritten ink, FSRS spaced repetition, and AI study in one cohesive workspace. Follow the **4 lightweight steps** below to start reading and excerpting in just a couple of minutes—explore deeper chapters whenever you need them.

> Written for **KineX 0.1.0-beta.8**. Browse chapters below; legacy URL bookmarks (such as `guide/#en-sync`) automatically redirect to their new page.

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

<a id="home"></a>
### Step 1 · Create a Reading Theme

![Home overview showing folder tree, due queue, theme cards, search, and Data History](assets/en/p01-home.webp)

*Home acts as your project bookshelf: group books, papers, notes, and lectures for one subject inside a single **Reading Theme**.*

1. On Home, click **New** to add a reading theme (or organize themes inside nested sidebar folders);
2. Give it a clear title (such as *"Cognitive Psychology"* or *"Machine Learning"*) and click **Create**;
3. Double-click the cover card (single-tap on phones) to open its integrated study workspace.

### Step 2 · Import Your Reading Materials

![Import menu and Materials sidebar showing files, folders, media sources, and web import](assets/en/p03-add-menu.webp)

*No need to set up everything upfront—start with just the one PDF, EPUB, or video you want to read today.*

1. Click **+** at the top of the left **Materials** sidebar (or drag and drop files or entire folders anywhere into the window);
2. Choose **Import materials** (**PDF, EPUB, TXT, Markdown**), **Add media source**, or **Import web article**;
3. Click any file in the left list to open it immediately in the center reader pane.

### Step 3 · Highlight & Send Excerpts to the Whiteboard

![Reader highlight action menu showing color swatches, Excerpt to Board, Comment, and Read Aloud](assets/en/p04-highlight-menu.webp)

*No manual copy-pasting needed—every excerpt card permanently remembers its exact book title and source page or timestamp.*

1. Drag across any passage with your mouse or finger—or switch the reader toolbar to **Rectangle** to crop figures, equations, or scanned pages;
2. Tap **Excerpt to Board** (or pick a highlight color) in the floating popover to drop that snippet onto your right-side whiteboard;
3. **Shortcut tip**: Switch to the **Auto-Excerpt** tool so every highlight automatically creates a linked whiteboard card the instant you release!

### Step 4 · Arrange Cards on Your Board & Jump Back Anytime

1. On the infinite **Whiteboard**, drag related excerpts together, zoom smoothly with scroll or pinch gestures, and double-click blank canvas to jot down your own quick thoughts;
2. Press `Ctrl + G` to wrap selected cards into dashed or solid groups, or press `L` and click two cards to draw quick bidirectional links;
3. Later, clicking any card's source badge immediately scrolls the reader back to that exact page and briefly flashes the original quote.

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
    <span>Multi-format import, cover grid sizing, auto-excerpt groups, built-in Web Reader, and 14-platform online video cards.</span>
  </a>
  <a class="gd-card" href="whiteboard/">
    <small>CHAPTER · 03</small>
    <strong>Whiteboard & Ink</strong>
    <span>Collapsible cards & remembered sizes, dashed group frames, structure moves, quick hand-drawn links, smart guides, and 7 brushes.</span>
  </a>
  <a class="gd-card" href="recall/">
    <small>CHAPTER · 04</small>
    <strong>Flashcards & Incremental Reading</strong>
    <span>FSRS forgetting curve, Topic vs. Item model, incremental reading & writing loops, priority scheduling, and toolbar customization.</span>
  </a>
  <a class="gd-card" href="ai/">
    <small>CHAPTER · 05</small>
    <strong>AI Study, Chat & Learning Path</strong>
    <span>AI Study (Companion, Anti-Spoiler Self-Test, 5 Summaries, Thematic, Chapters), AI Chat, Roadmap Whiteboard, MCP & Inbox.</span>
  </a>
  <a class="gd-card" href="media/">
    <small>CHAPTER · 06</small>
    <strong>Media, Read-Aloud, Recording & Stats</strong>
    <span>Audio/video & OpenList streaming, read-aloud voices, timestamped voice recordings, search & favorites, points & annual recap.</span>
  </a>
  <a class="gd-card" href="sync/">
    <small>CHAPTER · 07</small>
    <strong>Workspace, Sync & Backup</strong>
    <span>Desktop workspace folders & JSON mirrors, KineX E2EE Cloud/S3/WebDAV, zero-config LAN transfer, Docker self-hosting & Data History.</span>
  </a>
  <a class="gd-card" href="settings/">
    <small>CHAPTER · 08</small>
    <strong>Account, Settings, Shortcuts & FAQ</strong>
    <span>Activation codes, updates, 14 settings tabs, plugin quickstart, Developer Diagnostics, touch gestures, shortcuts, and FAQ.</span>
  </a>
</div>

<div class="gd-signpost">
  <div>
    <small>OPEN ECOSYSTEM · FOR DEVELOPERS & ADVANCED USERS</small>
    <strong>Looking to install plugins, connect local MCP assistants, or build custom extensions?</strong>
    <p>Visit the dedicated Developers & Plugins Hub for <code>.kxplugin</code> installation, 7 official reference plugins, Plugin API v1.1 docs, and the Local MCP Server (<code>127.0.0.1:45129/mcp</code>).</p>
  </div>
  <a class="gd-btn" href="../developers/">Open Plugins & API Docs →</a>
</div>

<a id="workspace"></a>
## 3. Three-Column Workspace & Action Tray

![Three-pane workspace: Materials sidebar, PDF reader with highlights, infinite whiteboard, and header tray](assets/en/p02-workspace.webp)

*One theme works like an integrated study desk: sources and outlines on the left, reader or video player in the center, and infinite whiteboard on the right.*

- **Flexible Splits & Windows**: Resize panes freely, flip left/right or top/bottom axes, maximize a single pane, or pop the whiteboard out into a standalone window.
- **Customizable Header & Overflow Tray (`…`)**: Common buttons stay pinned top-right while extra tools (**AI Study**, **AI Chat**, **Data History**, **Sync**, **Search**, **Stats**) live inside **`…`**, where you can pin and reorder them per device. Sync errors or pending uploads surface automatically in the header.

<a id="mobile"></a>
## 4. Phone & Tablet Exclusive Controls & Gestures

Built specifically for one-handed phones and stylus tablets, KineX tucks heavy toolbars away into an **18 px Top Slim Strip** and uses **1:1 finger-tracking horizontal swipe drawers** so you keep maximum reading space without sacrificing speed.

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

### Top Slim Strip: Swipe for 100% Reader ⇄ Whiteboard & Pull Down Panel

![Top Slim Strip controls: swipe sideways 48px to toggle 100% Reader and 100% Whiteboard, tap or pull down to reveal actions](assets/en/p13a-mobile-strip-swipe.webp)

*Phones display an 18 px slim strip across the top of a workspace with **Home** on the left, **Notifications** on the right, and an interactive center handle.*

- **Swipe Sideways (`≥48 px`) Across the Top Strip**: Flips directly between **100% Reader** and **100% Whiteboard** without stepping through a cramped phone split view; swipe back anytime to return (customizable under **Settings → Touch Gestures → Top Strip Horizontal Swipe**).
- **Tap or Pull Down (`≥14 px`)**: Drops down the layout segmented bar and action grid. While a voice recording is running, the center handle becomes a glowing live red timer pill—tap it to jump straight into the recording dialog.

### Long-Press Drag Reordering Inside the Strip Menu

![Long-press drag reorder inside the Top Strip menu: hold 0.3s to float a glass preview tile, replace center targets, or squeeze items into More](assets/en/p13b-mobile-strip-reorder.webp)

*The expanded strip menu keeps your 5 most-used primary actions on top while housing additional tools inside the expandable **More** grid.*

- **Hold ~0.3s to Lift & Drag**: Long-press any tile in either **Primary** or **More** (`320 ms`) to summon a floating frosted-glass drag tile with haptic feedback and live FLIP rearrangement.
- **Replace, Squeeze & Per-Device Memory**: Drop onto the **center** of an existing primary button to swap places cleanly; drop onto a **gap** or **More (`…`)** to insert at that slot and squeeze the trailing primary action into **More**; drag primary buttons into **More** to demote them. Layouts save independently per phone/tablet without affecting your desktop bar.

### Bidirectional 1:1 Reader Swipe Drawers (Materials & Unified AI Hub)

![Bidirectional 1:1 reader swipe drawers: Left-to-Right opens Materials/Outline/Notes, Right-to-Left opens AI Study/Chat Hub](assets/en/p13c-mobile-swipe-drawers.webp)

*When reading in **100% Reader** mode, swipe horizontally across the page body with natural iOS-style rubber-band physics and 1:1 finger tracking:*

- **Left → Right Swipe**: Smoothly pulls open the left **Materials / Outline / Notes** drawer and automatically restores your last active tab while staying clear of the `0–18 px` left screen-back edge.
- **Right → Left Swipe**: Opens the unified **AI Study / AI Chat** hub on the right; tapping any inline citation automatically dismisses the drawer and flashes the exact source paragraph. From anywhere—even inside a full whiteboard—swiping left from the **upper-right edge (top 52%)** summons the AI Hub while avoiding Android/iOS bottom system back zones.
- **Smart Gesture Conflict Guards**: Works immediately with text-select, auto-excerpt, and highlight tools active; yields automatically during active stylus inking, rectangle marquee, eraser, or multi-finger pinch gestures.

### Tablet Controls & Quick-Reference Gesture Table

![Mobile and tablet adaptive layout with Home feed, split tablet pane, and overflow customization](assets/en/p13-phone.webp)

*Tablets and unfolded foldables (`≥600 px`) keep the full desktop header beside dual-pane reading plus quick collapse/pinning controls:*

| Device | Exclusive Control | What It Does |
| :--- | :--- | :--- |
| **Phone** | **Top Strip Horizontal Swipe (≥48 px)** | Instant **100% Reader ⇄ 100% Whiteboard** flip |
| **Phone / Foldable** | **Strip Tile Long-Press (0.3s)** | Reorder, **replace**, **squeeze**, or demote primary actions per device |
| **Phone / Tablet** | **Reader Left→Right / Right→Left Swipe** | 1:1 pull-out drawer for **Materials·Outline·Notes** or **AI Study·Chat** |
| **Phone / Tablet** | **Far-Left Screen Edge (`0–16 px`) Right Swipe** | Interactive `<` back bubble returns straight to Home |
| **Phone / Tablet** | **Upper-Right Screen Edge (top 52%) Left Swipe** | Open the AI Hub from any workspace state without fighting system back |
| **Tablet** | **Collapse Header Strip & Customize Top Bar** | Collapse top bar to a slim phone strip (`↑`), or pin up to 6 icons (`3`–`4` on phones) |
| **Both** | **Split Divider Over-Drag (`40 px`) / Edge Return (`32 px`) / Double-Tap** | Drag past limits to snap full-screen, pull back from screen edge to restore split, double-tap to center |
| **Android / Mobile** | **Volume-Key Paging & LAN AI Relay** | Turn reader pages via hardware volume keys; stream local desktop models and your own API providers over Wi-Fi |
