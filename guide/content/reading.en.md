# Themes, Materials & Reading

Manage all document and image formats, Shared Material Library, batch web extraction with site rules, 14-platform online video cards, multi-column typography & paper textures, plus highlights, comments, drag-to-board trees, and cross-surface links.

<a id="materials"></a>
## 1. Importing Materials, Formats, Folders & Shared Library

![Import Materials menu in the left sidebar](assets/en/p03-add-menu.webp)

*Click **+** in the **Materials** sidebar or drag files and folders straight into KineX to import them.*

| Import Method | Supported Formats & Best Use |
| :--- | :--- |
| **Import Materials** | **Documents & E-books**: `PDF`, `EPUB`, `MOBI`, `AZW3`, `FB2`, `TXT`, `HTML/HTM`, `Markdown`<br/>**Standalone Images**: `PNG`, `JPG/JPEG`, `WebP`, `GIF`, `SVG`, `BMP`, `AVIF`<br/>**Local Media**: `MP4`, `M4V`, `WebM`, `MKV`, `MOV`, `AVI`, `OGV` / `MP3`, `M4A`, `AAC`, `WAV`, `FLAC`, `OGG`, `OPUS`<br/>*(Note: DRM-protected books are not supported; `.cbz` is not enabled yet.)* |
| **Import Markdown Folder** | Preserves nested subfolder hierarchy alongside local image attachments |
| **Add Web Page** | Batch-extracts clean offline articles with customizable source headers |
| **Add Media Source** | Local files/folders (up to 2,000 files), public video/stream URLs, or **OpenList** cloud drives |
| **Content Importer Plugins** | Installed importer plugins (e.g., Podcast RSS) appear automatically at the bottom of the `+` menu |

- **Smart Duplicate Detection**: Re-importing a file with matching hash opens the existing material right away, with an option to **Import Another Copy** if needed.
- **Local `.html` Import Choice**: Choose between **Import as Web Page** or **Convert to Markdown Article** (supports dragging companion `_files` asset folders; conversion requires membership).
- **Shared Material Library**: Reuse textbooks, dictionaries, or courses across multiple themes without duplicating storage. Search, switch List/Cover/Grid views with scale sliders, filter by theme/status/tag, manage cross-theme mounts, export Markdown bundles, or globally purge.
- **Batch Relink Missing Files**: When referenced files move on disk, KineX flags missing paths so you can pick the parent folder once and batch-relink by filename.

<details class="gd-fold">
<summary>Expand: Views, Context Menu, 4 Custom Cover Methods, Library Tags & Batch Web Import</summary>
<div class="gd-fold-body">

- **Views, Resize Sliders & Sidebar Shortcuts**: Switch between **List**, **Cover**, and **Grid** views (clicking the active Cover/Grid icon opens a size slider; double-click to reset). Rows show reading/incremental-reading progress, `AI` studied badges, and missing/remote indicators. Drag any material row onto the reader pane to open or split. Use `←` / `→` arrow keys when focused on the Materials / Outline / Notes tabs to switch quickly; **right-click the theme title header** at the top of the sidebar to rename, export, create subfolders, import files/web pages, or manage tags.
- **Full Material Context Menu**: Open in Reader, AI Study (Companion / Summary / Roadmap—folders support AI Summary too), Place on Board, Set Cover, Add to Incremental Reading, Edit Tags, Convert HTML to Markdown, Rename, Relink, Reveal Path, and Delete (desktop workspace folders move files to the 30-day `.kinex/trash` bin).
- **4 Ways to Set Custom Covers**: Choose **Set Cover…** to ① Upload an image, ② **Capture from Content** (draw a crop box directly over the reader pane), ③ **Use Current Page** (PDF), or ④ Right-click any video frame → **Set as Video Cover**.
- **Outline Tab (`Alt+O`)**: Expand/collapse all headings, locate current section, generate a Reading Path from TOC, and distinguish built-in (`In`) vs. external AI-generated (`Ext`/`AI`) chapters; **right-click any chapter** to launch chapter-level **AI Companion** or **AI Summary**, or click **AI Generate External Outline** when a document has no embedded TOC.
- **Library-Wide Hierarchical Tags**: Organize nested tags (`CS/Systems/Compilers`), drag-reorder or reparent tags, rename/delete across every theme, and share the same tag tree across materials and favorites.
- **Batch Web Import & Task Center**:
  - Paste up to **50 URLs** at once, toggle **Incremental Reading**, pick target theme & nested folder, customize filename patterns (`*`, `{n}`, `{host}`) and **Provenance Header templates** (`{title}`, `{url}`, `{added}`, `{author}`, `{site}`, `{published}`);
  - **Mobile Defer-to-Desktop**: Choose `Auto / Process Here / Defer to Desktop` so your computer fetches heavy pages via sync;
  - **Per-Site Extraction Rules**: Under **Settings → Reading → Advanced**, enter `domain | content selector | remove selectors` rules (includes 8 built-in presets such as WeChat, Zhihu, GitHub, Medium, etc.).

</div></details>

<a id="pasted-video-cards"></a>
## 2. Built-In Web Reader & 14-Platform Online Video Cards

![Add Media Source dialog showing Public Media URL tab for online videos](assets/en/p07b-online-video-card.webp)

*Paste links from supported streaming platforms or direct MP4/WebM/MP3 streams to turn online lectures into searchable KineX materials and whiteboard cards.*

- **14 Built-In Video Platforms (Free for All Users)**:
  - **Direct Embedded Players**: **YouTube, Bilibili, Vimeo, Douyin, TikTok, AcFun, Xinpianchang, TED, Loom, Youku, Tencent Video**;
  - **Built-In WebView Playback**: **Dailymotion, iQIYI, Xigua Video** (plus desktop TikTok, generic `VideoObject` detection, and plugin video matchers such as **Jellyfin/Emby** or **Podcast RSS**).
- **Online Video Toolbar**: Locate card on board, **Timestamp Excerpt** (auto-synced clock where supported or manual `mm:ss` with `±5s` nudge, 3 placement targets: `Follow Board / Video Tree / Into Group`, `Ctrl+Enter` send), **`16:9 ⇄ 9:16`** aspect toggle, local `.srt/.vtt` companion transcript upload (click cue to seek), and switch to built-in Web Reader or external browser.
- **Built-In Web Reader**:
  - Browse web pages side-by-side inside KineX with Back/Forward/Refresh, in-page Find (`Ctrl+F`), and **Anti-Tracking & Popup Blocking** enabled by default;
  - Click **Download Locally** to save a clean offline Markdown copy and **automatically rebind AI Chat and whiteboard citations** to the local file;
  - Desktop users can **Pop Out** the WebView into a companion OS window (external links carry `# :~:text=` quote highlights).

<a id="reading"></a>
## 3. Multi-Format Readers, Highlights, Drag-to-Board & Cross-Surface Links

### PDF & Reflowable Document Engines (EPUB / MOBI / AZW3 / FB2 / TXT / Markdown / Images)

- **PDF Reader & Ink**:
  - Click the bottom-right page pill (`Ctrl+G`) to jump to a page, double-click blank margin to fit width, zoom `25%–400%` (`Ctrl+Wheel` snaps cleanly at fit-width, and **`Ctrl+Stylus Drag` continuously zooms around the contact point in any reader tool mode**), pan with `Space+Drag` / middle-drag / right-drag, and arrange **1–4 pages/columns**;
  - **Dark-Mode Original Image Protection**: Inverts page text gently while overlaying true-color canvases over embedded photographs and figures;
  - **PDF Ink, Hold-to-Shape & Batch Marks**: Write continuously across page seams with **Gel Pen (Free) / Fountain Pen / Pencil HB** (even in **Text Select (`T`)**, a hardware stylus writes directly without switching tools); pause at the end of a stroke to auto-form crisp vector lines and shapes via **Hold-to-Shape** (ON by default, toggleable in the pen bar; drag horizontally to scale or vertically to rotate before lifting with `15°` snapping, `Ctrl`/`Alt` for free angle, `Esc` to cancel, and one-tap **Revert to freehand**), or hold **`Shift`** to draw 45°-snapped straight lines; **`Ctrl + Left-Drag`** temporarily highlights and **`Alt + Left-Drag`** temporarily erases; use **Selection (`M`)** or **`Shift + Click`** to multi-select highlights or `2×` HiDPI **Rectangle (`R`)** crops for batch recoloring or `Delete` (`Esc` clears selection), and right-click highlight color swatches in the popup menu to customize colors;
  - **Smart Paragraph Copy & Footnotes**: Strips PDF line-wrap breaks and stray figure labels automatically; hover footnotes for inline popovers; auto-reconstructs missing PDF highlights from surviving board excerpt cards.
- **EPUB / TXT / Markdown / HTML / Image Readers**:
  - **Per-Book Typography & Paper Textures**: Size, tracking, line height, and paragraph spacing remember per book (up to 400 books; double-click sliders or click Reset to restore publisher CSS). Configure global margins, alignment, smart CJK/Latin indent, and **1-column scroll vs. 2–4 column paginated spreads** (**mouse wheel turns pages** in paginated mode while `Ctrl/Cmd+Wheel` or pinch scales font size anchored to your reading spot); **double-clicking blank space fits width** here too (if double-tap is set to **Select Whole Sentence**, double-clicking in Auto-Excerpt `A` excerpts the sentence immediately); choose from **9 paper tints + 4 paper textures** (right-click custom paper swatches to edit/remove; double-click texture intensity slider to reset);
  - **TXT Encoding & 12 Regex Chapter Rules**: Auto-detects UTF-16/UTF-8/GB18030/Big5 with 900-line fallback splits; define up to 12 regex rules in **Settings → Reading → Advanced** (7 ZH / 6 EN one-click presets);
  - **Temporary Modifier Keys & Draggable Toolbar**: **`Ctrl + Left-Drag`** temporarily highlights and **`Alt + Left-Drag`** temporarily erases in both PDF and EPUB/reflow readers (in Text Select `T` mode, click any existing highlight directly to edit, recolor, or drag it onto the whiteboard); drag the reader toolbar's **Text Select** button to dock horizontally/vertically, or long-press the collapsed edge arrow to reposition it;
  - **Interactive Code Blocks & Long-Image Slicing**: Switch syntax languages, toggle per-block word wrap, use sticky Copy buttons, and **drag code blocks or images directly to the whiteboard**; ultra-tall images auto-tile for smooth memory usage;
  - **External-Edit Re-Anchoring & Cross-Theme Overlays**: Edits to underlying EPUB/MD/TXT files re-anchor existing highlights by context (preserving unmatched ones in an `Unplaced` appendix); shared materials can toggle read-only annotations from other themes.
<a id="pdf-touch"></a>
- **Smart Stylus / Finger-Only Adaptation & Misfire-Free Pinch**:
  - **Stylus-Equipped Tablets (including battery-free, non-Bluetooth EMR pens)**: Once KineX sees a hardware stylus for the first time on a device (hover or contact), it remembers this device-local stylus profile across documents and restarts (never synced to pen-free phones). As long as **Mouse/Touch Ink** is off, the **stylus directly drives every annotation tool**, while **your fingers keep 1-finger scroll, 1-finger/2-finger horizontal drawer swiping, long-press word selection, and 2-finger pinch-zoom across all 7 tools**—eliminating accidental finger crops or erasures even before the pen hovers near a newly opened PDF. If you travel without your pen, toggle **Mouse/Touch Ink** on to operate tools by finger using Table 2 below.
  - **Finger-Only Devices (no stylus) or with Touch Ink Enabled**: Text tools (`T / A / H`) keep smooth 1-finger scrolling, 1-finger horizontal drawer swiping, and long-press word selection. **Rectangle (`R`) and Selection (`M`) start finger boxes/marquees via a ~0.26s long press + drag**, leaving immediate 1-finger vertical scrolling and horizontal drawer swiping completely smooth and conflict-free; only **Eraser (`E`)** and **Pen (`B` with Touch Ink ON)** reserve immediate 1-finger drags directly for erasing/inking. Across **all 7 tools**, **2 fingers can pinch-zoom, parallel-scroll, or swipe drawers anytime**—even if a brief draft stroke starts before the second finger lands, KineX cancels the draft cleanly. Custom **2-Finger Left/Right Swipe** bindings under **Settings → Touch Gestures** still take priority.
  - **Mobile Reader Single- & Two-Finger Drawer Swipes**: Open the left sidebar (Materials / Outline / Notes, remembering the last tab) with a **Swipe Right** and collapse it with a **Swipe Left**; open the right AI Hub (AI Study / AI Chat, remembering the last tab) with a **Swipe Left** and collapse it with a **Swipe Right** (tapping the scrim or pressing Back also closes). On stylus tablets, both **1-finger and 2-finger** swipes work across **all 7 PDF tools**; on finger-only devices, **1-finger** swipes work across **`T / A / H / R / M`** (`B` when Touch Ink is OFF), while **2-finger** swipes work across **all 7 PDF tools** and even when zoomed in (custom **Settings → Touch Gestures** bindings for `2-Finger Left/Right Swipe` take priority; scrolling inside drawer lists never dismisses the drawer).

  **Table 1: Stylus-Equipped Tablets (Stylus Profile Active, Mouse/Touch Ink OFF)**

| PDF Tool | Stylus Action | 1-Finger Action | 2-Finger Action |
| :--- | :--- | :--- | :--- |
| **Text Select (`T`)** | Instant direct ink (no tool switch needed) | Scroll page, **swipe right/left to open/close Sidebar & AI**, tap highlight, long-press words | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (custom bindings take priority) |
| **Auto-Excerpt (`A`)** | Drag across text to highlight & auto-excerpt to board | Scroll page, **swipe right/left to open/close Sidebar & AI**, tap highlight, long-press words | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Highlighter (`H`)** | Drag across text to highlight | Scroll page, **swipe right/left to open/close Sidebar & AI**, tap highlight, long-press words | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Pen / Ink (`B`)** | Draw ink & Hold-to-Shape (pen-tail eraser supported) | Scroll page, **swipe right/left to open/close Sidebar & AI** | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Eraser (`E`)** | Erase ink, highlights, or rectangle boxes | Scroll page, **swipe right/left to open/close Sidebar & AI** (prevents accidental finger erasing) | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Rectangle (`R`)** | Drag to draw rectangle or crop-excerpt to board | Scroll page, **swipe right/left to open/close Sidebar & AI** (prevents accidental finger crops) | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Selection (`M`)** | Marquee-select, move, resize, recolor, or delete marks | Scroll page, **swipe right/left to open/close Sidebar & AI**, or tap existing marks | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |

  **Table 2: Finger-Only Devices (No Stylus) or with Mouse/Touch Ink ON**

| PDF Tool | 1-Finger Action | 2-Finger Action |
| :--- | :--- | :--- |
| **Text Select (`T`)** | Scroll page, **swipe right/left to open/close Sidebar & AI**, tap highlight, long-press (`0.3 s`) words | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (custom bindings take priority) |
| **Auto-Excerpt (`A`)** | Scroll page, **swipe right/left to open/close Sidebar & AI**, long-press/drag text to auto-excerpt | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Highlighter (`H`)** | Scroll page, **swipe right/left to open/close Sidebar & AI**, tap highlight, long-press/drag to highlight | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** |
| **Pen / Ink (`B`)** | Draw directly with finger when Touch Ink is ON (scrolls & swipes drawers when OFF) | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (auto-cancels brief draft stroke on 2nd finger) |
| **Eraser (`E`)** | Drag to erase ink, highlights, or rectangle boxes (1-finger erases directly; 2 fingers scroll, zoom, or swipe Sidebar & AI) | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (cancels draft erase on 2nd finger) |
| **Rectangle (`R`)** | **Long-press ~`0.26 s` (haptic tick) then drag** to draw rectangle or crop-excerpt (tapping existing boxes or dragging handles stays instant); immediate drag still scrolls or swipes drawers | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (auto-discards brief draft box on 2nd finger) |
| **Selection (`M`)** | **Long-press ~`0.26 s` (haptic tick) then drag** to marquee-select (tapping/dragging existing marks stays instant); immediate drag still scrolls or swipes drawers | Pinch-zoom / parallel-scroll · **Swipe Right/Left = Open/Close Sidebar, Swipe Left/Right = Open/Close AI** (auto-discards brief draft marquee on 2nd finger) |

### Selection, Dictionary, Comments, Drag-to-Board & Cross-Surface Links

![Reader highlight context menu](assets/en/p04-highlight-menu.webp)

*Tap or click any highlight to change styles/colors, excerpt, comment, or read aloud; text selection offers flashcard creation, AI actions, copy, and Dictionary lookup.*

- **0.3s Hold-to-Select & Live Handles**: On touchscreens/stylus, hold `0.3 s` to select cleanly by word and adjust with circular drag handles; tap existing reflow highlights to resize start/end handles in place.
- **Dictionary Lookup (`查词`)**: Prioritizes enabled **Lookup Plugins** with an inline definition card, falling back to **Bing**, **Youdao**, or a custom `https://...{q}` URL configured under **Settings → Reading**.
- **4 Highlight Styles, Remembered Choice & Margin Stripes**: Style marks as **Fill / Half-Height / Underline / Wave** (**Auto-Excerpt and Highlight style choices are remembered automatically**); attach comments that stay synced with whiteboard comment cards (`Ctrl+Enter` / `Cmd+Enter` submits, `Esc` closes); click colored margin stripes to jump back to board cards (or pick from a card selector when linked to multiple boards; right-click comment badges to edit/delete threads).
- **Excerpt Target Chip & Offline Queue**: Pick per board via **Target** whether auto-excerpts extend an **Outline Tree** or enter a chosen **Excerpt Group** (or create a new group inline). Excerpts made in 100% Reader mode queue locally (up to 500) and land chronologically as soon as the board opens.
- **Drag Highlights, Images & Code Blocks into Board Trees**: Drag onto a structure card using 3 vertical zones (**top 26%** = sibling before, **middle 48%** = child, **bottom 26%** = sibling after) or drop into an Excerpt Group column.
- **Cross-Surface Hand-Drawn Bidirectional Link**: Draw a pen stroke directly across the split divider between Reader and Whiteboard to connect an exact passage with a board card via a two-way portal link.
- **Reader Wake Lock**: On by default; keeps screen awake while actively reading and releases automatically after 10 minutes of inactivity.

### Sidebar Notes Tab

![Sidebar Notes tab listing highlights and annotations](assets/en/p14-notes.webp)

*Switch to **Notes (`Alt+N`)** in the left sidebar to filter by **Unexcerpted (default) / Excerpted / All**, jump back in one click, send missed highlights to the board, or run installed export plugins.*

- **Save web images locally**: Imported `.md` clippings display external images directly, and you can right-click any Markdown document in **Materials** and choose **Save web images locally** to batch-download external images into local WebP files for permanent offline reading.
