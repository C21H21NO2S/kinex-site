# Whiteboard & Ink

An infinite GPU-accelerated multi-board canvas featuring smart structure-tree auto-reflow with manual placement protection, 1-based multi-level outline folding, a block-mode Markdown editor, top-right quick connectors with collapsed proxy anchors, 6 pressure brush families, and 7-format exports with bidirectional clickable links.

<a id="whiteboard"></a>
## 1. Multi-Board Workspace, Canvas Navigation & Action History

<video controls preload="none" playsinline poster="assets/en/v02-board.webp">
  <source src="assets/en/v02-board-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v02-board-h264.mp4" type="video/mp4">
</video>

*Arrange excerpt cards, Markdown notes, paper sheets, and media cards across an infinite canvas; nest sub-boards inside any theme, compare 2–4 boards side by side, or pop a board out onto a second monitor.*

- **Open 2–4 Simultaneous Boards & Detached OS Windows**:
  - Split multiple boards side by side or top-to-bottom from the Boards list or path bar (set the pane cap in **Settings › General**), or click the path bar's fullscreen icon to hide chrome;
  - Drag cards across open board panes to move them, or hold `⌥` (macOS) / `Alt` (Windows) while dragging to copy them;
  - Desktop builds can pop any whiteboard into a native OS window on a secondary display (syncing Light/Dark window chrome automatically and returning to the main window with zero delay when closed).
- **Resizable Boards List (macOS `⌥W` / Windows `Alt+W`) & Blank-Canvas Menu**:
  - Drag the **left edge of the floating Boards list** to resize its width (**double-click the left edge** to reset default width);
  - Create nested **Sub-boards** (places an entry card on the parent—double-click or press `↩` / `Enter` to enter, `⌥↑` / `Alt+↑` to go up), **Standalone Boards**, or **Cross-Theme Reference Boards** (edits write live to the original theme with zero duplication);
  - Drag any board row onto the canvas center to replace a pane or onto an edge to split; right-click (or long-press) blank canvas to Paste, create a Sub-board, Add Material, create an Excerpt Group, Generate Learning Path, or start a Hand-Drawn Link.
- **Visual Action History Panel (macOS `⌥H` / Windows `Alt+H`)**:
  - Every whiteboard and reading document maintains its own step timeline—click any entry to jump directly to that state, expand or collapse grouped handwriting strokes, and click **Locate** to center on changed cards;
  - Stepping back multiple actions prompts a one-click **Save snapshot** guard before branching over redo history; undo history survives in-session theme switches and retains recent milestones locally across restarts (never synced or exported; configure `30 / 50 / 100 / 200` max steps and retention policy under **Settings › General › Action History & Undo**).

### Canvas Navigation, Multi-Select & Lock Protection Reference

| Canvas Goal | macOS | Windows | Touch, Stylus & Pointer Details |
| :--- | :--- | :--- | :--- |
| **Switch Core Tools** | `V / T / B / H / E / M` | `V / T / B / H / E / M` | Move / Text(Paper) / Pen / Highlighter / Eraser / Select (press active key again for previous tool) |
| **Pan Canvas** | `Space + Drag` / Middle or Right-Drag | `Space + Drag` / Middle or Right-Drag | 2-finger pan (tap active **Move `V`** icon again to toggle 1-finger pan) |
| **Smooth Zoom & Center View** | `⌘ + Left-Drag` / `⌘=` `-` `0` | `Ctrl + Left-Drag` / `Ctrl+=` `-` `0` | 2-finger pinch-zoom; click bottom-right **Center View** to recenter; wheel over long cards scrolls text |
| **Canvas Overview ↔ Prior View** | `Z` (overview) / `⇧Z` (toggle back) | `Z` (overview) / `Shift+Z` (toggle back) | **Double-click blank canvas** for full overview + return pill; `⇧2` / `Shift+2` zooms to selection |
| **Click-Toggle Multi-Select** | `⌘ + Left-Click` (or `⇧ + Click`) | `Ctrl + Left-Click` (or `Shift + Click`) | On touchscreens, toggle **Multi-select** on the selection rail to tap cards in or out continuously |
| **Quick Marquee / Lasso** | `⌥ + Drag` / `⌘⌥ + Drag` | `Alt + Drag` / `Ctrl+Alt + Drag` | In Move tool, `⌥/Alt + Drag` on blank canvas box-selects while `⌥/Alt + Drag` on a card restructures trees |
| **Move in Far Overview** | `⇧ + Drag` card or group | `Shift + Drag` card or group | Plain drag at far blank-card overview pans safely; on touch, **hold ~`0.3 s` then slide** to move cards/groups live |
| **Nudge, Resize & Bypass Snap** | `Arrows` / `⇧ + Arrows` | `Arrows` / `Shift + Arrows` | Corner resize locks aspect by default (hold `⇧`/`Shift` for free ratio); hold `⌘`/`Ctrl`/`⌥`/`Alt` to bypass Smart Guides |
| **Lock / Unlock / Unlock All** | `⌘2` / `⌘⇧2` / `⌘⌥U` | `Ctrl+2` / `Ctrl+Shift+2` / `Ctrl+Alt+U` | Locked items ignore clicks, marquees & Select All; `⌘⇧2` / `Ctrl+Shift+2` also unlocks hovered locked items |
| **Lock / Unlock Entire Board** | `⌘⌥L` | `Ctrl+Alt+L` | Also available via the lock badge beside the board title; blocks accidental edits while keeping pan, zoom, copy & source jumps |

<a id="structure-drag"></a>
## 2. Smart Structure Trees, Keyboard Mind-Map Flow & Outline Folding

When cards connect into hierarchical structure trees, KineX balances **instant automatic tidiness** with **manual layout freedom**—giving you full keyboard mind-map expansion without ever disturbing branches you arranged by hand.

### Four Distinct Drag Gestures

| Drag Mode | macOS | Windows | Touch Gesture & Behavior |
| :--- | :--- | :--- | :--- |
| **Move Entire Subtree Rigidly** | Plain drag an **unselected** node | Plain drag an **unselected** node | Moves the node and all descendants together while preserving spacing |
| **Nudge a Single Node** | **Click once to select**, then drag | **Click once to select**, then drag | Moves only that card (marking it as manually placed) while keeping parent/child links |
| **Detach Child Node** | `⇧ + Drag` unselected child | `Shift + Drag` unselected child | Disconnects the parent link and pulls that single card free |
| **Live Tree Restructuring** | `⌥ + Drag` (single or multi-select) | `Alt + Drag` (single or multi-select) | **On touch, long-press until menu opens, then keep holding and drag**: drop on target **center** for child, **top/bottom edges** for sibling (pairs two standalone roots under a new parent), **left** for new parent, or pull away to detach |

### Smart Auto-Reflow, Manual Placement Protection & Zero-Overlap Reset

- **Automatic Sibling Compaction**: Deleting, detaching, merging, folding card bodies, or grouping sibling cards smoothly compacts remaining ungrouped, unmoved siblings with instant responsiveness even on 1,000+ node trees.
- **Manual Node Protection**: Any node you dragged manually—or positioned via Align, Distribute, or Auto Layout—keeps its exact coordinates and parent connector untouched during sibling reflows, while its own unmoved children continue to auto-layout neatly to its right.
- **Two Zero-Overlap Reset Actions** (Right-click card › **Size & Layout**):
  - **Reset Node Position**: Returns just that card to its automatic sibling column, opening a clean slot and stepping past manual cards with zero overlap while leaving direct children in place;
  - **Reset Subtree Position**: Re-tidies the card and its entire ungrouped descendant branch with zero card overlap.

### 3-Step Tree Selection & Cross-Platform Structure Shortcuts

You never need an existing outline tree first—**any standalone plain card** or multi-selected branch can grow and reorganize directly from the keyboard (new nodes display clean placeholder hints ready for immediate typing with zero leftover text, and inserting a parent automatically shifts around nearby board content):

- **3-Step Slow-Click Selection**: Click once to select a card → click a second time slowly for **its subtree** → click a third time slowly for **the entire connected tree** (rapid double-clicks still edit text or open original images as usual).

| Structure Action | macOS | Windows | Notes |
| :--- | :--- | :--- | :--- |
| **Demote / Promote Node** | `Tab` / `⇧Tab` | `Tab` / `Shift+Tab` | Supports multi-selected branches with ancestor deduplication and single-step undo |
| **Move Sibling Up / Down** | `⌘↑` / `⌘↓` | `Ctrl+↑` / `Ctrl+↓` | Reorders single or multi-selected siblings (also on Selection Rail **Structure**) |
| **Insert Child / Insert Parent** | `⌘↩` / `⌥↩` | `Ctrl+Enter` / `Alt+Enter` | Selected cards also expose 4 directional `+` handles around their edges |
| **Insert Sibling Below / Above** | `↩` / `⇧↩` | `Enter` / `Shift+Enter` | Disable `Enter` in **Settings › Shortcuts** if you prefer `Enter` to edit cards |
| **Collapse / Expand Subtree** | `⌘/` (or `⌥ + Click`) | `Ctrl+/` (or `Alt + Click`) | Hovering a stylus near a collapse handle lets you tap to fold without leaving stray ink |
| **Select Node & Subtree** | `⌘⇧A` | `Ctrl+Shift+A` | Matches a slow 2nd click or context-menu **Select Subtree** |
| **Select Whole Tree** | `⌥⇧⌘A` | `Ctrl+Alt+Shift+A` | Matches a slow 3rd click while skipping locked nodes |

### Pinned Excerpt Parent & 1-Based Multi-Level Outline Folding

- **Pinned Excerpt Parent**: Pin any card so Reader auto-excerpts and menu excerpts mount directly underneath it while keeping the parent stationary and connectors uniform; a matching pin pill appears immediately left of **Center View** at the bottom-right, synced live with the Reader's **"Excerpt to ▾"** pill (which remembers your last 6 pinned parents).
- **1-Based Multi-Level Outline Folding & Exact Position Restore**: Anchored with **Level 1 as the target node itself** (applies across all trees on the board when nothing is selected), fold or expand to any depth via Selection Rail **Outline** (supports continuous single-finger horizontal scrubbing on touch), context menu, **right-clicking any collapse dot**, or keyboard shortcuts. **Pressing the same active level shortcut a second time expands the outline right back**, restoring every card to its exact pre-collapse coordinates.

| Pin & Outline Action | macOS | Windows | UI & Touch Entry |
| :--- | :--- | :--- | :--- |
| **Pin / Unpin Excerpt Parent** | `⌘⌥P` | `Ctrl+Alt+P` | Selection Rail push-pin (**Excerpt Here**), card context menu, bottom-right pin pill |
| **Collapse to Level 1 (fold current node)** | `⌘⌥1` (press again to expand) | `Ctrl+Alt+1` (press again to expand) | Selection Rail **Outline › Level 1** or right-click a card's collapse dot |
| **Expand to Outline Levels 2 – 6** | `⌘⌥2` – `⌘⌥6` | `Ctrl+Alt+2` – `Ctrl+Alt+6` | Pressing the active level shortcut again expands all levels; touch scrubs across the level bar |
| **Expand All Outline Levels** | `⌘⌥~` | `Ctrl+Alt+~` | Selection Rail **Outline › All** |

<a id="cards-groups"></a>
## 3. Card Types, Paper Cards, Group Collapse & Selection Layout

![Whiteboard multi-selection rail for grouping, borders, transparency, folding, and structure moves](assets/en/p05-board-selection.webp)

*Selecting cards or ink brings up the floating Selection Rail for grouping, alignment, styling, sharing, and flashcard creation.*

### Paper Cards, Media Cards & Body Folding

- **Paper Cards**:
  - Switch the `Text / Paper` tool or right-click a plain text card → **Convert to Paper Card**; **Watercolor and Crayon draw exclusively inside Paper cards** (clipped cleanly to paper edges and excluded from link recognition), and double-clicking adds layered transparent text boxes;
  - Choose `Blank / Dot / Lined / Grid` patterns plus 4 realistic paper grain textures, copy or export crisp PNGs from the context menu, and resize outer bounds without distorting internal handwriting.
- **Images, PDF Crops & Video Frames**:
  - Hover ordinary image corners to drag rounded corner radii (double-click to reset square corners); double-click any image or PDF rectangle excerpt to open the **Original Image Viewer** (`0.1×–8×` zoom);
  - On video frame cards, double-click the upper frame for full-size viewing, double-click the lower caption to edit notes, or click `▶` timestamp pills to seek playback.
- **Body Folding & External Drop/Paste**:
  - Toggle card body folding via `⌘⌥↩` (macOS) / `Ctrl+Alt+Enter` (Windows) or `⇧ + Click` (`Shift+Click`), batch-fold descendant bodies via `⌘⌥[` / `]` (`Ctrl+Alt+[` / `]`), and customize collapsed summaries via **Edit Fold Title…**;
  - Drop or paste URLs, images, or files onto blank canvas to auto-create online video cards, web material cards, Markdown notes, or clean image grids—repeated pastes tile automatically without overlap.

### Group Minimap Collapse, Layout Tools & Board Settings (`⋯`)

| Feature Area | Key Capabilities |
| :--- | :--- |
| **Groups & Collapsed Layout Minimap** | Press `⌘G` (macOS) / `Ctrl+G` (Windows) on cards or ink to group, and `⌘⇧G` / `Ctrl+Shift+G` to **Ungroup (Keep Members)**. Customize border styles, fills, and **Pin as Excerpt Target**; **`⇧ + Click` (`Shift+Click`)** a group's frame or header to collapse it—rendering a **proportional pastel layout minimap** inside the collapsed tile with independent collapsed resizing (double-click border to reset). |
| **Align, Distribute, Layers & Share** | 6 alignment modes, horizontal/vertical equal distribution (≥3 cards), **Auto Layout** (`Row / Column / Grid`), exact W×H inputs, transparent background toggle, layer ordering (`⌘]` / `⌘[` or `Ctrl+]` / `Ctrl+[`), one-click move/copy across split boards, and **Card Share** (`Markdown / KineX / Compact / HTML / Custom` templates, `kinex://` deep links, and `WebP / PNG / JPG` image copy). |
| **Board Settings (`⋯`)** | 4 canvas patterns, 15 background tints + Follow System, **layout-preserving card font size** (adjusting font size preserves all card dimensions, trees, and groups while long text scrolls smoothly inside cards), **Infinite Print Guides** (`A4 / A3` portrait/landscape), and connector performance controls. |
| **Pinnable Favorites Drawer** | Dock beside any whiteboard to filter starred items by boolean queries, `tag:`, ratings, or categories, and drag multiple favorites onto the canvas as independent clones. |

<a id="markdown-editor"></a>
## 4. Block-Mode Markdown Editor, Block Menu & `/` Slash Commands

Double-click any text card for **Block-Mode WYSIWYG Markdown**, or click `</>` at the card's top-right corner for **Live-Styled Markdown Source mode**—keeping raw syntax visible alongside live heading scales, bolding, highlights, code blocks, and math.

- **Block Handles & Full-Width CJK Typing**:
  - Click or drag the left block handle on paragraphs and lists to reorder whole lists, nest sub-items, split lists, or convert block types (Paragraph, `H1–H6`, Bullet / Numbered / Todo List, Quote, Code);
  - Supports `==highlight==`, `++underline++`, `^^superscript^^`, `,,subscript,,`, `$inline math$`, `$$` math blocks, and direct full-width Chinese IME triggers (`【】 `, `— `, `1、 `, `＃ `, `》 `, `···`) without switching keyboard layouts.
- **14 `/` Slash Commands & Direct Canvas Interactions**:
  - Type `/` at line start to insert headings, lists, checklists, quotes, code fences, math blocks, tables, or dividers;
  - **Without entering edit mode**, click rendered cards directly on the canvas to toggle todo checkboxes, copy code, switch syntax languages or word-wrap, or click formulas to edit live LaTeX; on mixed text+image cards, **double-click any inline image** (with no modifier keys held) to open full-screen viewing (`←` / `→` flips across multiple images).

| Card Editor Action | macOS | Windows | Notes |
| :--- | :--- | :--- | :--- |
| **Bold / Italic / Underline / Strike** | `⌘B` / `⌘I` / `⌘U` / `⌘⇧X` | `Ctrl+B` / `Ctrl+I` / `Ctrl+U` / `Ctrl+Shift+X` | Also available on the floating selection format bar |
| **Inline Code / Clear Inline Style** | ``⌘` `` / `⌘Space` | ``Ctrl+` `` / `Ctrl+Space` | Strips inline formatting while keeping block structure |
| **Text Color / Highlight** | `⌘⌥C` / `⌘⌥H` | `Ctrl+Alt+C` / `Ctrl+Alt+H` | Highlights support Fill, Half, Underline, and Wave styles |
| **Superscript / Subscript / `<kbd>` / Math** | `⌘⌥=` / `⌘⌥-` / `⌘⌥K` / `⌘⌥M` | `Ctrl+Alt+=` / `Ctrl+Alt+-` / `Ctrl+Alt+K` / `Ctrl+Alt+M` | Live inline LaTeX preview |
| **Insert or Edit Link** | `⌘K` | `Ctrl+K` | Applies clipboard URL instantly; pasting a URL onto selected text wraps `[text](url)`; right-click any link to edit |
| **Move Block Up / Down** | `⌘⌥↑` / `⌘⌥↓` | `Ctrl+Alt+↑` / `Ctrl+Alt+↓` | Reorders paragraphs and list items cleanly |
| **Save & Exit / Submit Math or Comment** | `Esc` / `⌘↩` | `Esc` / `Ctrl+Enter` | Hold `⌘` / `Ctrl` + Click to open links while editing; `Tab` in last table cell adds a row |

<a id="quick-link"></a>
## 5. Quick Connectors, Hand-Drawn Bidirectional Links & Smart Guides

![Quick Knowledge Link mode (hotkey L) and smart alignment/spacing guides](assets/en/p05b-board-quicklink-guides.webp)

*KineX pairs a lightweight **Top-Right Quick-Link Handle** for clean node diagrams with expressive **Hand-Drawn Bidirectional Links** across panes and boards—backed by **Smart Alignment Guides** (`⌘⌥G` on macOS / `Ctrl+Alt+G` on Windows).*

- **Top-Right Quick-Link Handle (Node Connectors)**:
  - **One-Drag Connect & Blank-Canvas Card Creation**: Hovering or selecting a card/group reveals a quick-link dot at the top-right (protected by a steady diagonal aim corridor so moving toward it never flickers). Drag to any card or group to draw an arrowed connector remembering your last color, dash style, and curved / orthogonal / straight route; **drop onto blank canvas to create and type a new linked card on the spot**; click once to pick a target across panes, or right-click anytime to cancel cleanly;
  - **4-Side Magnetic Anchors & Curve Control**: Select any connector to slide endpoints along all 4 card borders with midpoint snapping, reconnect to another card, or detach to open canvas (double-click anchor to reset), and drag Bezier curve handles to shape the arc; double-click any line to add a draggable inline note.
- **Hand-Drawn Bidirectional Links & Cross-Pane Portals**:
  - Press **`L`** and click two cards (`Backspace` re-picks the start card), or enable **Hand-Drawn Bidirectional Links** in the Pen drawer and draw a stroke straight from one card to another (a 3-second toast offers **Keep as Ink**);
  - Drawing across split dividers creates **Reader ⇄ Whiteboard** portal links or **Cross-Board / Cross-Theme** links (target cards display incoming link count badges with one-click **Locate** or **Open Side-by-Side**).
- **Tangent Arrowheads, Zoom Decluttering & Collapsed Proxy Anchors (`+N anchors`)**:
  - Connector lines stay neatly beneath card bodies while tangent-aligned arrowheads sit crisply above card edges, fading in graded steps at distant zoom levels so overviews stay uncluttered;
  - **Collapsed-Tree Proxy Anchors**: Collapsing a structure-tree branch routes hidden descendants' external connectors and hand-drawn links cleanly to the visible parent's edges (never pulling grouped child cards out of their groups); dense connections bundle automatically into a **`+N anchors`** pill for instant **Jump to Target** or **Expand & Locate**.

<a id="ink"></a>
## 6. Six Pressure Brush Families, Hold-to-Shape & Lossless Stroke Width

### Pressure Brush Matrix & Paper Rules

| Brush Family | Pen Types | Feel & Scope |
| :--- | :--- | :--- |
| **Gel Pen** | `Gel Pen` | **Free core brush**; smooth opaque vector ink (pure black auto-inverts cleanly between light and dark themes) |
| **Pencil (4 grades)** | `3H` / `HB` / `6B` / `Colored Pencil` | Realistic graphite tooth and pressure shading from pale `3H` to rich `6B`, preserving true sketch shading in dark theme |
| **Fountain Pen** | `Fountain` | Angled oblique nib with expressive stroke-weight modulation |
| **Calligraphy Pen** | `Calligraphy` | Flat chisel nib—crisp hairlines along the edge, broad strokes across |
| **Crayon** | `Crayon` | Textured wax grain; **writes exclusively inside Paper cards** (auto-clipped to paper edges) |
| **Watercolor Brush** | `Watercolor` (7 presets) | Translucent edge-pooling wash with 7 wet/dry/granulated presets and Wetness slider; **Paper cards only** |
| **Highlighter** | Dedicated tool (`H`) | Semi-transparent emphasis with independent palette, width, and straight-line mode |

### Hold-to-Shape Vector Geometry, Lossless Width & Palm Rejection

- **Hold-to-Shape Vector Ink**: Pause briefly at the end of a pen or highlighter stroke to snap into vector lines, single/double arrows, waves, rectangles, circles, polygons, or stars (drag horizontally to scale or vertically to rotate before lifting; drag on-canvas diamond handles for corner radius, star depth, or wave amplitude, drag individual polygon vertices, or switch across 15 shapes and **Regularize** from the Selection Rail). Hold `⇧` / `Shift` while drawing for instant `45°`-snapped straight lines.
- **Lossless Stroke Width**: Select any handwritten stroke or vector shape to scale thickness proportionally or uniformly from **Stroke Width**, with one-click reset to original pressure data.
- **Zero-Switch Stylus Flow & Quick Sizing**: **Mouse/Touch Ink** defaults to OFF so a hardware stylus writes immediately while fingers pan, drag cards, or marquee-select (with automatic palm rejection right after pen lift). Pin the Pen or Highlighter drawer for 3 customizable quick-size dots, **scroll the mouse wheel directly over Pen / Highlighter / Eraser toolbar icons** to resize on the fly, tune a 3-point Bezier pressure curve, and right-click color swatches to save up to 14 custom colors per tool.

<a id="export"></a>
## 7. Export Workbench & Bidirectional Clickable Links

Open `⋯` › **Export** at the top-right of the whiteboard for a resizable split Export Workbench featuring **4 one-click presets** (`Clean Document MD`, `Obsidian Package`, `Printable Handout PDF`, `HD Long Image`) and interactive live preview (double-click preview or press `Z` to toggle Fit Page / 100%, and merge or split loose ink clusters interactively):

- **4 Export Scopes**: `Current Board`, `Selection`, `Entire Node Tree`, or `Multiple Boards` (across themes).
- **7 Export Formats**:
  - **Structured Documents (Subscription)**: `Markdown + Assets` (**Smart Document Layout** or hierarchical outline), `Obsidian Package` (with `^blockId` anchors), and `SiYuan Markdown Package` (split by group and reorder reading sequence in preview);
  - **Print & High-DPI Visuals (Subscription)**: `PDF (Searchable Text)` (embeds offline CJK searchable text layer, auto-expands folded cards, and builds outline bookmarks), `Paged Print Images`, `Content Image`, and `Full Board Long Image` (`96–288 DPI` presets and up to `600 DPI` custom print resolution).
- **Bidirectional Clickable Connectors Outside the Board**:
  - **Markdown Bidirectional Jumps**: Card connectors and hand-drawn links automatically generate intra-document two-way jump links at the end of card passages—supporting cross-file relative links in split exports, direction arrows, link notes, block references, and `kinex://` (`web+kinex://`) deep-link fallbacks for out-of-scope targets;
  - **Searchable PDF Cross-Page Portals**: Same-page links use subtle outer-edge hotspots so card text stays freely selectable for copy-pasting, while cross-page and merged multi-board links place clickable page-number jump pills at both ends alongside full-text searchable link notes.
