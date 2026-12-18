# Themes, Materials & Reading

Organize books, papers, and media across themes, share heavy textbooks from a single Shared Library, batch-clip web articles, and study 14-platform online video cards—paired with flicker-free 600 MB PDF rendering, customizable e-book typography, pinned excerpt targets, and cross-pane links.

<a id="materials"></a>
## 1. Importing Materials, Supported Formats & Shared Library

![Import Materials menu in the left sidebar](assets/en/p03-add-menu.webp)

*Click **+** in the **Materials** sidebar or drag files and folders anywhere into KineX to import them.*

| Import Entry | Supported Formats & Best Use |
| :--- | :--- |
| **Import Materials** | **Documents & E-books**: `PDF`, `EPUB`, `MOBI`, `AZW3`, `FB2`, `TXT`, `HTML/HTM`, `Markdown`<br/>**Standalone Images**: `PNG`, `JPG/JPEG`, `WebP`, `GIF`, `SVG`, `BMP`, `AVIF`<br/>**Local Media**: `MP4`, `M4V`, `WebM`, `MKV`, `MOV`, `AVI`, `OGV` / `MP3`, `M4A`, `AAC`, `WAV`, `FLAC`, `OGG`, `OPUS`<br/>*(Note: DRM-encrypted books are unsupported; `.cbz` is not enabled yet.)* |
| **Import Markdown Folder** | Preserves nested subfolder hierarchy alongside relative local images |
| **Add Web Page** | Batch-extracts clean offline articles with customizable provenance headers |
| **Add Media Source** | Local files/folders (up to 2,000 files), public video/stream URLs, or **OpenList** drives |
| **Content Importer Plugins** | Enabled importer extensions (such as Podcast RSS) appear automatically at the bottom of `+` |

- **Automatic Duplicate Check**: Importing a file whose content hash already exists in the current theme opens the existing material right away, with an option to **Import Another Copy** when needed.
- **Two-Mode Local `.html` Import**: Choose **Import as Web Page** or **Convert to Markdown Article** (supports companion `_files` asset folders; conversion requires a subscription).
- **Shared Material Library**: Mount reference textbooks, dictionaries, or lecture series across multiple themes without duplicating disk space. Search across your entire workspace, switch List/Cover/Grid views with scale sliders, filter by status or tags, and export Markdown bundles.
- **Batch Relink Missing Files**: If referenced local files move on disk, KineX flags broken links at the top of the sidebar—point to the new parent folder once to relink everything by filename.

<details class="gd-fold">
<summary>Expand: Views, 4 Custom Cover Methods, Outline Tab, Tag Tree & Batch Web Import</summary>
<div class="gd-fold-body">

- **Views & Drag-to-Split**: Switch between **List**, **Cover**, and **Grid** (click the active Cover/Grid icon again for a size slider; double-click slider to reset). Drag any material row onto the Reader pane to open or split side by side. **Right-click the theme title header** at the top of the sidebar to rename the theme, create subfolders, import files, or manage tags.
- **4 Ways to Set Custom Covers**: Right-click a material → **Set Cover…** to ① Upload an image, ② **Capture from Content** (crop directly over the Reader), ③ **Use Current Page** (PDF), or ④ Right-click a video frame → **Set as Video Cover**.
- **Outline Tab (macOS `⌥O` / Windows `Alt+O`)**: Expand or collapse all chapters, jump to your current section, generate a Learning Path from TOC, and distinguish built-in (`In`) vs. AI-generated external (`Ext`/`AI`) chapters; right-click any chapter to run chapter-scoped **AI Companion** or **AI Summary**.
- **Workspace-Wide Hierarchical Tags**: Build nested tag trees (e.g., `CS/Systems/Storage`), drag to reparent, and rename globally across themes, materials, and favorites.
- **Batch Web Import & Per-Site Rules**:
  - Paste up to **50 URLs** at once, optionally enqueue straight into Incremental Reading, and customize filename templates (`*`, `{n}`, `{host}`) plus provenance headers (`{title}`, `{url}`, `{added}`, `{author}`, `{site}`, `{published}`);
  - **Mobile Defer-to-Desktop**: Choose `Auto / Process Here / Defer to Desktop` so your desktop fetches complex pages over sync and sends back clean offline copies;
  - **Per-Site CSS Selectors**: Configure `domain | content selector | remove selectors` under **Settings › Reading › Advanced** (includes 8 one-click presets for Medium, GitHub, WeChat, Zhihu, and more).

</div></details>

<a id="pasted-video-cards"></a>
## 2. Built-In Web Reader & 14-Platform Online Video Cards

![Add Media Source dialog showing Public Media URL tab for online videos](assets/en/p07b-online-video-card.webp)

*Paste a video page link or direct media stream URL to place a cover card on your whiteboard, play inline beside your notes, and capture timestamped excerpts.*

- **14 Built-In Video Platforms (Free Core Feature)**:
  - **Direct Embedded Players**: `YouTube`, `Bilibili`, `Vimeo`, `Douyin`, `TikTok`, `AcFun`, `Xinpianchang`, `TED`, `Loom`, `Youku`, `Tencent Video`;
  - **Built-In WebView Playback**: `Dailymotion`, `iQIYI`, `Xigua Video` (plus generic desktop `VideoObject` detection and Open Media Plugin connectors such as **Jellyfin / Emby** and **Podcast RSS**).
- **Streamlined Companion Dock**: Maximizes video height by consolidating controls into the bottom dock—**Locate Card on Board**, **Timestamp Excerpt** (auto-synced clock or manual `±5s` nudge, routing to `Follow Board / Video Tree / Group`, `⌘↩` / `Ctrl+Enter` to send), **Companion Sidebar (local `.srt/.vtt` & plugin subtitles / AI Study)**, plus `⋯` overflow options for **`16:9 ⇄ 9:16` aspect toggle**, Web Reader, and Open Media Plugins.
- **Built-In Web Reader**:
  - Browse reference pages side by side inside KineX with Back/Forward/Refresh, in-page Find (`⌘F` / `Ctrl+F`), and default **Anti-Tracking & Popup Blocking**;
  - Click **Download Locally** to convert a live web page into an offline Markdown material and **automatically rebind every AI Chat and Whiteboard citation** pointing to that URL; desktop builds can also pop the WebView out into a standalone window.

<a id="reading"></a>
## 3. Flicker-Free Large PDFs, Reflow Typography & Handwritten Ink

### Reader Tools & Cross-Platform Shortcuts

Pressing an already active Reader tool shortcut toggles back to your previous tool. In **Text Select (`T`)**, you can click existing highlights directly to recolor, comment, or drag them to the whiteboard without switching tools.

| Reader Action | macOS | Windows | Touch & Stylus Gesture |
| :--- | :--- | :--- | :--- |
| **Text Select / Auto-Excerpt** | `T` / `A` | `T` / `A` | Hold `0.3 s` on touch to select words; hardware stylus writes directly in `T` |
| **Pen / Highlighter / Eraser** | `B` / `H` / `E` | `B` / `H` / `E` | Stylus side-button click undoes, hold-write erases, pen tail erases |
| **Rectangle Crop / Mark Select** | `R` / `M` | `R` / `M` | Stylus drags immediately; finger-only holds ~`0.26 s` (haptic tick) then drags |
| **Temporary Highlight** | `⌘ + Left-Drag` | `Ctrl + Left-Drag` | Stylus Side Button 2 hold-write (configurable in **Settings › Stylus**) |
| **Temporary Eraser** | `⌥ + Left-Drag` | `Alt + Left-Drag` | Stylus Side Button 1 hold-write or pen-tail eraser |
| **Continuous Zoom at Point** | `⌘ + Stylus Drag` / `⌘ + Wheel` | `Ctrl + Stylus Drag` / `Ctrl + Wheel` | 2-finger pinch-zoom (snaps gently as you pass fit-width) |
| **Zoom In / Out / Fit Width** | `⌘=` / `⌘-` / `⌘0` or `Z` | `Ctrl+=` / `Ctrl+-` / `Ctrl+0` or `Z` | Double-tap blank margin to fit page width |
| **Jump to Page (PDF)** | `⌘G` | `Ctrl+G` | Click bottom-right page badge; scrub bottom bar on mobile |
| **Pan Page (PDF)** | `Space + Drag` / Middle / Right-Drag | `Space + Drag` / Middle / Right-Drag | **1-finger horizontal pan** when zoomed past width; **2-finger parallel drag** scrolls |
| **Multi-Select / Delete Marks** | `⇧ + Click` / `Delete` | `Shift + Click` / `Delete` | Drag marquee with **Selection (`M`)** to batch-recolor or delete |
| **Make Topic / Item** | `⌥X` / `⌥Z` | `Alt+X` / `Alt+Z` | Tap **Make Card** in the selection or image popover |
| **Undo / Redo Annotation** | `⌘Z` / `⌘⇧Z` (or `⌘Y`) | `Ctrl+Z` / `Ctrl+Shift+Z` (or `Ctrl+Y`) | **2-Finger Tap** Undo · **3-Finger Tap** Redo |

### Instant Large-PDF Rendering, Zero-Flicker Zoom & Hold-to-Shape Ink

- **100 MB–600 MB Large-PDF Performance**: Sparse chunk loading and multi-core scan decoding make heavy textbooks and scanned monographs open, reopen, and page rapidly; high-zoom buffers release automatically once you zoom back to reading scale.
- **Resident Tabs & Flicker-Free Zoom**: Large PDFs stay sharp and resident when switching between Reader, Whiteboard, and Flashcards; highlights, rectangle crops, margin rails, flashcard coverage bars, and dark-mode scans remain rock-steady throughout pinch-zoom and split-divider resizing.
- **Clean Spreads & Dark-Mode Image Protection**: Tight inter-page spacing with zero blue page-click outlines; Dark Mode gently inverts page text while keeping photos and figures in true original color; supports `1–4` page spreads, automatic line-wrap hyphen cleanup, and inline footnote hover cards.
- **Cross-Page Ink & Hold-to-Shape**: Write across page boundaries with **Gel Pen (Free) / Fountain Pen / Pencil HB**; pause briefly at the end of a stroke to snap into clean vector lines or shapes (drag horizontally to scale or vertically to rotate before lifting; hold `⇧` / `Shift` for `15°` snap, `⌘`/`Ctrl` or `⌥`/`Alt` for free angle, or tap **Revert to freehand**).

### Reflowable E-Books (EPUB / MOBI / AZW3 / FB2 / TXT / Markdown / Images)

- **Per-Book Typography & Paper Textures**: Font size, tracking, line height, and paragraph spacing remember per book (double-click sliders or click Reset to restore publisher defaults). Switch between **1-column vertical scroll and 2–4 column paginated spreads** (wheel turns pages in paginated mode while `⌘/Ctrl + Wheel` scales text), paired with **9 paper tints + 4 paper textures**.
- **TXT Encoding & Chapter Rules**: Auto-detects UTF-16 / UTF-8 / GB18030 / Big5 and supports up to 12 custom regex chapter rules under **Settings › Reading › Advanced**.
- **Code Blocks, Tall-Image Tiling & Auto Re-Anchoring**: Code blocks offer language switching, per-block word wrap, sticky Copy buttons, and direct drag-to-board; tall infographics auto-tile smoothly; if an underlying file is edited externally, existing highlights re-anchor by surrounding context automatically.

<a id="pdf-touch"></a>
### Smart Stylus vs. Finger-Only Touch Adaptation

- **Stylus-Equipped Tablets (including battery-free EMR pens)**: As soon as KineX detects a hardware stylus on a device, it remembers that local stylus profile. While **Mouse/Touch Ink** is off, **your stylus drives all 7 annotation tools directly**, while **your fingers always keep 1-finger scrolling, horizontal drawer swiping, long-press word selection, and 2-finger pinch-zoom**—preventing stray finger boxes or accidental erasures. Toggle **Mouse/Touch Ink** on anytime you travel without your pen.
- **Finger-Only Devices (or when Touch Ink is ON)**: `T / A / H` use immediate 1-finger scrolling and drawer swipes; **Rectangle (`R`) and Selection (`M`) start boxes via a ~`0.26 s` long press (with haptic tick)** so ordinary single-finger scrolling never misfires. When a PDF is zoomed wider than the pane—or while using Eraser (`E`) / Touch-Ink Pen (`B`)—1-finger horizontal drags pan or ink smoothly while **2-finger horizontal swipes** open and close drawers across all 7 tools.

**Table 1: Stylus-Equipped Tablets (Stylus Profile Active, Mouse/Touch Ink OFF)**

| Reader Tool | Stylus Action | 1-Finger Touch | 2-Finger Touch |
| :--- | :--- | :--- | :--- |
| **Text Select (`T`)** | Write ink directly on contact (no tool switch) | Scroll, swipe left/right drawers, tap marks, hold words | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Auto-Excerpt (`A`)** | Drag text to highlight & send straight to board | Scroll, swipe left/right drawers, tap marks, hold words | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Highlighter (`H`)** | Drag across text to highlight | Scroll, swipe left/right drawers, tap marks, hold words | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Pen (`B`)** | Pressure ink & Hold-to-Shape (pen tail erases) | Scroll & swipe drawers (prevents stray finger ink) | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Eraser (`E`)** | Erase ink, highlights, or rectangle crops | Scroll & swipe drawers (prevents accidental erasing) | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Rectangle (`R`)** | Drag to crop figures or excerpt to board | Scroll & swipe drawers (prevents stray crop boxes) | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Selection (`M`)** | Marquee-select marks to move, resize, or recolor | Scroll, swipe drawers, or tap existing marks to adjust | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |

**Table 2: Finger-Only Devices (No Stylus) or with Mouse/Touch Ink ON**

| Reader Tool | 1-Finger Touch | 2-Finger Touch |
| :--- | :--- | :--- |
| **Text Select (`T`)** | Scroll, swipe drawers (pans page when zoomed in), tap marks, `0.3 s` hold words | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Auto-Excerpt (`A`)** | Scroll, swipe drawers, hold & drag text to auto-excerpt on release | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Highlighter (`H`)** | Scroll, swipe drawers, tap mark to restyle, hold & drag to highlight | Pinch-zoom / parallel scroll / swipe Sidebar & AI drawers |
| **Pen (`B`)** | Draws ink with Touch Ink ON; scrolls & swipes drawers when OFF | Pinch-zoom / scroll / swipe drawers (2nd finger cancels brief stray stroke) |
| **Eraser (`E`)** | Drag directly to erase ink, highlights, or rectangle crops | Pinch-zoom / scroll / swipe drawers (2nd finger cancels draft erase) |
| **Rectangle (`R`)** | **Hold ~`0.26 s` (haptic tick) then drag** to crop; immediate swipe scrolls | Pinch-zoom / scroll / swipe drawers (2nd finger discards draft box) |
| **Selection (`M`)** | **Hold ~`0.26 s` (haptic tick) then drag** marquee; immediate swipe scrolls | Pinch-zoom / scroll / swipe drawers (2nd finger discards draft marquee) |

## 4. Pinned Excerpt Targets, Mixed-Media Drag-to-Tree & Notes Tab

![Reader highlight context menu](assets/en/p04-highlight-menu.webp)

*Every highlight, comment, illustration, and rectangle crop connects seamlessly back and forth with your whiteboard.*

- **Live "Excerpt to ▾" Target Pill & Offline Queue**:
  - The Reader's **"Excerpt to ▾"** pill stays synced in real time with your active whiteboard—route excerpts into the book's **Outline Tree**, a specific **Excerpt Group** (or create one inline), or switch among your **6 most recent Pinned Excerpt Parent nodes** with one-click Locate and Unpin;
  - In 100% Reader mode, excerpts queue safely on device (up to 500 items) and mount in order the moment you open the whiteboard.
- **4 Highlight Styles, Synced Comments & Lookup Dictionaries**:
  - Choose **Fill / Half-Height / Underline / Wave** (your preferred style is remembered automatically), attach comments synced two-way with whiteboard comment cards (`⌘↩` / `Ctrl+Enter` submits, `Esc` closes), and click margin stripes to jump straight to board cards;
  - **Look Up** prioritizes installed **Lookup Plugins** with an inline definition card, falling back to **Bing**, **Youdao**, or a custom `{q}` dictionary URL.
- **Drag Highlights, Mixed Text+Images & Crops into Structure Trees**:
  - **Tree-Aware Drop Zones**: Drag the **Drag to Board** handle beside any highlight (or drag a rectangle crop, illustration, or code block) onto a whiteboard card—dropping near a card's **top or bottom edge** inserts as a sibling (pairing standalone cards automatically), while dropping onto its **center or right side** attaches as a child. PDF rectangle screenshot cards preserve intrinsic page proportions regardless of how narrow your split pane is;
  - **Unified Mixed Text+Image Excerpts**: Selecting across paragraphs and inline figures merges them in reading order into a single rich excerpt card sharing one clean margin stripe, ready for `⌥X` / `⌥Z` (macOS) or `Alt+X` / `Alt+Z` (Windows) flashcard creation;
  - **Localize External Markdown Images**: Dragging remote `http(s)` images from clipped `.md` files prompts to save them locally as offline WebP assets (or right-click the Markdown file in **Materials** → **Save web images locally** anytime).
- **Cross-Pane Hand-Drawn Bidirectional Links**: In split view, draw a pen stroke directly across the divider from a passage onto a whiteboard card (or back) to create a clickable two-way portal link.

### Sidebar Notes Tab & Cropped Image Previews

![Sidebar Notes tab listing highlights and annotations](assets/en/p14-notes.webp)

*Open **Notes (macOS `⌥N` / Windows `Alt+N`)** in the left sidebar to filter all highlights, comments, and PDF rectangle boxes (including image-only crops, rendered directly as crisp cropped image previews) by **Unexcerpted (default) / Excerpted / All**—jump back to the page, excerpt to the board, delete, or run export plugins in one click.*
