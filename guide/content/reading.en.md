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

- **Views, Resize Sliders & Badges**: Switch between **List**, **Cover**, and **Grid** views (clicking the active Cover/Grid icon opens a size slider; double-click to reset). Rows show reading/incremental-reading progress, `AI` studied badges, and missing/remote indicators. Drag any material row onto the reader pane to open or split.
- **Full Material Context Menu**: Open in Reader, AI Study (Companion / Summary / Roadmap—folders support AI Summary too), Place on Board, Set Cover, Add to Incremental Reading, Edit Tags, Convert HTML to Markdown, Rename, Relink, Reveal Path, and Delete (desktop workspace folders move files to the 30-day `.kinex/trash` bin).
- **4 Ways to Set Custom Covers**: Choose **Set Cover…** to ① Upload an image, ② **Capture from Content** (draw a crop box directly over the reader pane), ③ **Use Current Page** (PDF), or ④ Right-click any video frame → **Set as Video Cover**.
- **Outline Tab (`Alt+O`)**: Expand/collapse all headings, locate current section, generate a Reading Path from TOC, and distinguish built-in (`In`) vs. external AI-generated (`Ext`/`AI`) chapters.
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
  - Click the bottom-right page pill (`Ctrl+G`) to jump to a page, double-click blank margin to fit width, zoom `25%–400%` (`Ctrl+Wheel` snaps cleanly at fit-width), pan with `Space+Drag` / middle-drag / right-drag, and arrange **1–4 pages/columns**;
  - **Dark-Mode Original Image Protection**: Inverts page text gently while overlaying true-color canvases over embedded photographs and figures;
  - **PDF Ink & Rectangles**: Write continuously across page seams with **Gel Pen (Free) / Fountain Pen / Pencil HB**, move/resize/recolor strokes with **Selection (`M`)**, capture `2×` HiDPI figures with **Rectangle (`R`)**, and erase by **Stroke** or **Pixel** with per-type filters (Highlights/Ink/Rectangles);
  - **Smart Paragraph Copy & Footnotes**: Strips PDF line-wrap breaks and stray figure labels automatically; hover footnotes for inline popovers; auto-reconstructs missing PDF highlights from surviving board excerpt cards.
- **EPUB / TXT / Markdown / HTML / Image Readers**:
  - **Per-Book Typography & Paper Textures**: Size, tracking, line height, and paragraph spacing remember per book (up to 400 books; double-click sliders or click Reset to restore publisher CSS). Configure global margins, alignment, smart CJK/Latin indent, and **1-column scroll vs. 2–4 column paginated spreads**; `Ctrl+Wheel` or pinch scales font size anchored to the exact word under your cursor; choose from **9 paper tints + 4 paper textures** (Fiber / Speckle 1–3 + intensity);
  - **TXT Encoding & 12 Regex Chapter Rules**: Auto-detects UTF-16/UTF-8/GB18030/Big5 with 900-line fallback splits; define up to 12 regex rules in **Settings → Reading → Advanced** (7 ZH / 6 EN one-click presets);
  - **Temporary Modifier Keys**: In reflow/EPUB readers, **`Ctrl + Left-Drag`** temporarily highlights and **`Alt + Left-Drag`** temporarily erases without switching tools;
  - **Interactive Code Blocks & Long-Image Slicing**: Switch syntax languages, toggle per-block word wrap, use sticky Copy buttons, and **drag code blocks or images directly to the whiteboard**; ultra-tall images auto-tile for smooth memory usage;
  - **External-Edit Re-Anchoring & Cross-Theme Overlays**: Edits to underlying EPUB/MD/TXT files re-anchor existing highlights by context (preserving unmatched ones in an `Unplaced` appendix); shared materials can toggle read-only annotations from other themes.

### Selection, Dictionary, Comments, Drag-to-Board & Cross-Surface Links

![Reader highlight context menu](assets/en/p04-highlight-menu.webp)

*Tap or click any highlight to change styles/colors, excerpt, comment, or read aloud; text selection offers flashcard creation, AI actions, copy, and Dictionary lookup.*

- **0.3s Hold-to-Select & Live Handles**: On touchscreens/stylus, hold `0.3 s` to select cleanly by word and adjust with circular drag handles; tap existing reflow highlights to resize start/end handles in place.
- **Dictionary Lookup (`查词`)**: Prioritizes enabled **Lookup Plugins** with an inline definition card, falling back to **Bing**, **Youdao**, or a custom `https://...{q}` URL configured under **Settings → Reading**.
- **4 Highlight Styles, Comments & Margin Stripes**: Style marks as **Fill / Half-Height / Underline / Wave**; attach comments that stay synced with whiteboard comment cards; click colored margin stripes to jump back to board cards (or pick from `ExcerptCardPicker` when linked to multiple boards; right-click comment badges to edit/delete threads).
- **Excerpt Target Chip & Offline Queue**: Pick per board via **Target** whether auto-excerpts extend an **Outline Tree** or enter a chosen **Excerpt Group** (or create a new group inline). Excerpts made in 100% Reader mode queue locally (up to 500) and land chronologically as soon as the board opens.
- **Drag Highlights, Images & Code Blocks into Board Trees**: Drag onto a structure card using 3 vertical zones (**top 26%** = sibling before, **middle 48%** = child, **bottom 26%** = sibling after) or drop into an Excerpt Group column.
- **Cross-Surface Hand-Drawn Bidirectional Link**: Draw a pen stroke directly across the split divider between Reader and Whiteboard to connect an exact passage with a board card via a two-way portal link.
- **Reader Wake Lock**: On by default; keeps screen awake while actively reading and releases automatically after 10 minutes of inactivity.

### Sidebar Notes Tab

![Sidebar Notes tab listing highlights and annotations](assets/en/p14-notes.webp)

*Switch to **Notes (`Alt+N`)** in the left sidebar to filter by **Unexcerpted (default) / Excerpted / All**, jump back in one click, send missed highlights to the board, or run installed export plugins.*
