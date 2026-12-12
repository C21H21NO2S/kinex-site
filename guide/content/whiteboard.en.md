# Whiteboard & Ink

Infinite multi-board canvas, **`Alt` / touch structure-tree drag**, **block-mode Markdown editor**, **Hold-to-Shape vector ink & lossless stroke width**, Paper cards with 6 brush families (9 pen types), 4 linking systems, smart alignment guides, and smart 7-format exports.

<a id="whiteboard"></a>
## 1. Multi-Board Workspace, Split Panes & Canvas Shortcuts

<video controls preload="none" playsinline poster="assets/en/v02-board.webp">
  <source src="assets/en/v02-board-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v02-board-h264.mp4" type="video/mp4">
</video>

*Arrange excerpt cards, Markdown notes, paper sheets, media cards, and sub-boards across an infinite GPU-accelerated canvas.*

- **Open 2–4 Simultaneous Boards, Fullscreen & Detached Windows**: Open sibling, child, or reference boards side-by-side or stacked top-to-bottom (configure limit in **Settings → General**), or click the path bar's fullscreen icon to hide toolbars; multi-board pane headers let you switch split axis, maximize/restore a pane, or close it. Dragging cards across open panes moves them; **holding `Alt` while dragging copies them**. Desktop users can also pop the whiteboard into a standalone secondary-monitor window.
- **Board Manager Panel (`Alt+W`) & Blank Canvas Context Menu**:
  - Create nested **Sub-boards** (leaves an entry card on parent—press `Enter` or double-click to enter, `Alt+↑` to go up), **Standalone Boards**, or **Cross-Theme Reference Boards** (live edits write back to the original theme with no duplication);
  - Assign 8 board colors, duplicate a single board or **Duplicate (incl. N sub-boards)**, choose on delete whether to promote or delete children;
  - Drag rows to reparent/reorder, or **drag a board row straight onto the canvas** to replace a pane (center) or split a new pane (edges); **right-click (or touch long-press) blank canvas** to Paste, New Sub-board, Add Material…, New Excerpt Group, Generate Learning Path, or Start Hand-Drawn Link.

### Essential Mouse, Keyboard & Modifier Tricks

| Goal | Mouse / Keyboard / Touch Action | Notes |
| :--- | :--- | :--- |
| **Pan Canvas** | `Hold Space + Drag` / **Middle-drag** / **Right-drag (>4 px)** / 2-finger pan | Works from any active tool (short right-clicks still open menus); click the active **Move (`V`)** tool icon again to toggle 1-finger vs. 2-finger pan |
| **Zoom & Return to Origin** | Vertical wheel zoom / Horizontal wheel pan / **`Ctrl/Cmd + Left-Drag`** / **`Z` or Double-click blank** | `Ctrl+Drag` gives continuous drag-zoom; `Ctrl+=` / `-` / `0` zooms around the cursor; press **`Z`** or double-click blank to toggle Fit Canvas / Reset Zoom; click the bottom-right center button to return to origin at 100%; scrolling over tall cards scrolls card text |
| **Quick Marquee & Lasso (Any Tool)** | **`Alt + Drag`** (Rectangle) / **`Ctrl/Cmd + Alt + Drag`** (Freehand Lasso) | Press `Alt+Delete` right after an Alt-marquee; in Move tool, `Alt+Drag` on blank canvas selects while `Alt+Drag` on cards performs structure drag; the **Select (`M`)** drawer filters Cards vs. Ink independently; `Shift` appends |
| **Select Whole Tree / Fold Body** | **Slow second click (>0.42s)** on selected structure card / **`Shift + Click`** (or 2-finger double-tap) | Slow 2nd click selects the entire connected node tree; `Shift+Click` toggles card body folding |
| **Resize, Reset & Open Target** | Drag edge/corner directly / Selection Rail **Resize** / **Double-click border** / **`Enter`** | Corners **lock aspect ratio by default**—hold **`Shift`** for free aspect; on touch, tap **Resize** for 8 handles and double-tap selection to reset; press `Enter` on a single card to open a Material, enter a Sub-board, or edit text |
| **Nudge, Bypass Guides & Cancel** | **`Arrow` (1 unit) / `Shift + Arrow` (10 units)** / **`Esc`** | Hold **`Ctrl / Cmd / Alt`** while dragging or resizing to disable Smart Guide snapping; press **`Esc`** to dismiss Hold-to-Shape preview, Quick Link, Image Viewer, Board Search, drawers/menus, or clear selection |
| **Reposition Floating Toolbar** | Press-and-hold or drag the **Move** button | Dock the toolbar anywhere; drawers automatically flip upward near the bottom edge |

<a id="structure-drag"></a>
## 2. Structure Tree Drag & Reorganization (`Alt`-Drag & Touch)

For hierarchical outline trees built from excerpts or structure cards, KineX separates four distinct drag behaviors:

| Drag Gesture | Target | Result |
| :--- | :--- | :--- |
| **Plain Drag (Unselected)** | Any unselected structure node | Moves the **entire descendant subtree** rigidly together |
| **Click to Select, Then Drag** | A single pre-selected structure card | Nudges **only that single card** while keeping parent/child links intact |
| **`Shift + Drag`** | An unselected child node | **Detaches** that node from its parent and moves only it |
| **`Alt + Drag`** | **Any card or structure node** (even while typing—dragging >5 px auto-commits edit) | Enters **live whole-tree layout preview** to reparent, reorder siblings, bridge-insert, or detach |

### Four Drop Intents with `Alt + Drag`

1. **Become Child (incl. Bridge-Insert)**: Drop onto the **middle 80%** of a target card to attach as its child—if the target already had direct children, your card bridge-inserts and adopts them one column to the right.
2. **Reorder Siblings / Combine Roots**: Drag into the **top/bottom 10% edges** or sibling lane to push neighbors aside live and reveal a blue drop slot. Dropping two independent root cards as siblings automatically creates a **temporary parent node** uniting them.
3. **Become Parent**: Drag to the **left** of a target card past the horizontal threshold to become its new parent.
4. **Detach Node + Subtree**: Drag away past the detach threshold (dashed bridge disappears) to split the node and its entire subtree off as an independent tree.
- **Compact Proxy & Auto-Pan**: Large screenshots and multi-node subtrees collapse into a compact blue proxy with a miniature tree badge while dragging; moving near the outer `15%` viewport edges pans the canvas smoothly.

### Touch Structure Drag & Toolbar Moves

- **Touch Finger Structure Drag**: Long-press any card until the context menu opens, then **keep holding and drag `≥12 px`**—the menu cancels and Touch Structure Drag activates (card preview lifts `56 px` above your finger, a dashed **Become Parent** frame appears left of targets, and haptic ticks confirm slot changes).
- **4-Way `+` Handles & Selection Rail**: Selecting a structure card reveals 4 directional `+` buttons (Parent / Sibling Before / Sibling After / Child). Use Selection Rail **Structure** (`Move Up / Move Down / Promote / Demote`) or Right-click **Size & Layout** (`Fit Height / Reset Size / Fold Descendants / Reset Node / Reset Subtree / Detach Subtree / Delete Subtree`).

<a id="cards-groups"></a>
## 3. Card Types, Paper Cards, Groups & Selection Rail

![Whiteboard multi-selection rail for grouping, borders, transparency, folding, and structure moves](assets/en/p05-board-selection.webp)

*Selecting one or more cards reveals the floating Selection Rail with visual, structural, layout, and flashcard actions.*

### Paper Cards & Specialized Card Types

- **Paper Cards (`Text / Paper` tool, or Right-click plain text card → `Convert to Paper Card`)**:
  - **Exclusive Host for Watercolor & Crayon**: Watercolor and Crayon write **only inside Paper cards** (clipped cleanly to paper bounds, excluded from hand-drawn links). Double-click a Paper card or right-click **Add Text Box** to layer transparent editable text boxes (ink passes through to the paper).
  - **8 Patterns & Textures**: `Blank / Dot / Lined / Grid` (`12–72 px` spacing) + 4 realistic textures (`Fiber / Speckle / Speckle 2 / Speckle 3` with `0–100%` intensity) + paper tint presets and 4 custom colors; right-click to **Copy** or **Export Paper Image (PNG)**.
  - **Scaling Rule**: Resizing ordinary cards scales attached ink along with them; resizing **Paper cards and Groups** adjusts only the outer frame without distorting internal notes or ink.
- **Images, PDF Rectangles & Video Frames**:
  - Ordinary image cards show **4 hover corner-radius handles** (double-click dot to reset);
  - Double-click images or PDF rectangle excerpts to open the **Original Image Viewer** (`0.1×–8×` pan/zoom). On video frame cards, double-click the image for original size or double-click the note below to edit text; click `▶` timestamp chips to jump straight to media.
- **Custom Fold Titles, Comment Management, Context Actions & External Drop/Paste**:
  - Folded card bodies (`Ctrl+Alt+Enter`) remember custom widths; right-click **Edit Fold Title…** to replace the default first-line preview; `Ctrl+Alt+[` / `]` folds or expands all descendant bodies; right-click any text/excerpt card → **Size & Layout** to **Fit Height to Content** or **Reset Card Size**;
  - Comment cards (`Ctrl+Enter` to submit) include a left source stripe back to the original card, and **right-clicking a card's comment badge** opens the full comment thread popover for inline editing/deletion; right-click Material cards to **Open / Set Cover / Refresh Cover**, Sub-board cards to **Open Side-by-Side / Rename**, or any card for **Tags**, **AI Study / Send to MCP**, and **Learning Path**;
  - Pasting copied cards or strokes automatically avoids overlap (repeated `Ctrl+V` arranges copies neatly in order); drop or paste external URLs, images, HTML, or files onto blank canvas to auto-create online video cards, web materials, Markdown cards (text >3,000 chars imports as `.md` with a one-click toast to convert to a text card), or image grids.

### Groups, Selection Layout Tools & Board Settings (`⋯`)

| Area | Key Capabilities |
| :--- | :--- |
| **Groups & Excerpt Pin** | Press `Ctrl+G` on a single card, multiple cards, pure ink strokes, or mixed card+ink selections (freehand ink attaches automatically; or use **Box Group** / right-click blank canvas → **New Excerpt Group**). Supports **No Border / Solid / Dashed**, weights `1–8`, 7 presets + Transparent + 6 custom colors, height presets or Fit Content, layout-safe collapse, **Ungroup (Keep Members)** in Selection Rail, and **Pin as Excerpt Target** (routes new excerpts into that group; click the title-bar pin to clear). |
| **Selection Rail Layout & Share** | 6 Align modes, Distribute H/V (≥3 cards), **Auto Layout** (`Row / Column / Grid` with `0–400` gap & columns), single/batch exact sizing (aspect lock), **No Background / Restore Default Color** & tree-node tinting, layer order (`Ctrl+]`/`[`), Lock, Star Favorite, Play Linked Recording, **Move / Copy to Adjacent Board** in multi-board splits, and **Card Share** (single-row `Markdown` default / `KineX` / `Compact` / `HTML` / `Custom` templates + `kinex://` / `web+kinex://` schemes, one-click Board Link, Source Link, or **Copy Original / Copy Image**; single or multi-card selections containing images support `WebP` default / `PNG` / `JPG` quality-matched transcoding with automatic PNG clipboard fallback). |
| **Board Settings (`⋯`)** | 4 canvas patterns + spacing, 15 presets + 14 custom background colors + Follow System, default card font size (`10–28 px`), stylus hover ring, double-click zoom %, **Infinite Print Guides** (`A4/A3` portrait/landscape + opacity), and collapsible **Links & Performance** thresholds. |
| **Board Favorites Drawer** | Pinnable floating drawer supporting boolean + `tag:` search, rating/type/category filters, and direct drag-and-drop of multi-selected favorites as independent clones onto any board. |

<a id="markdown-editor"></a>
## 4. In-Card Block-Mode Markdown Editor, Block Menu & `/` Slash Commands

Double-click any text card to edit in **Block-Mode WYSIWYG Markdown**, or click `</>` top-right to toggle **Live-Styled Markdown Source mode** (rendering heading sizes, bold, highlights, code blocks, and math right alongside raw Markdown syntax).

- **Block Editing, List Dragging & Shortcuts**:
  - Edit mode matches the rendered card layout and keeps an empty trailing paragraph at the bottom (pressing `↓` at the end of a trailing code block, table, math block, or divider also inserts a new paragraph below); press `Esc` to save and exit card editing (or cancel a comment card / block drag); press `Tab` / `Shift+Tab` in plain paragraphs or source mode to indent/outdent by 2 spaces (supports multi-line selections in source mode);
  - Lists and nested sub-lists expose left block handles: hover a handle to insert an empty line above or below, drag to **move whole lists, nest items, split into a standalone list, or merge with neighboring lists**, or press **`Alt+Shift+↑ / ↓`** to move the current block up or down;
  - **Markdown Typing Shortcuts & Chinese Full-Width IME**: Supports `==highlight==`, `++underline++`, `^^superscript^^`, `,,subscript,,`, `$inline math$` (ignores currency like `$5`), `$$`+Enter for math blocks, `1) ` numbered lists, `~~~lang` code fences, CJK-adjacent `**bold**` / `*italic*` / `~~strike~~` without spaces, and typing `[ ] ` or `【】 ` inside an existing list item to convert it to a todo item; in Chinese IME, supports `【】 ` for tasks, `— ` / `· ` for bullets, `1、 ` / `1。 ` for numbered lists, `＃ `..`＃＃＃＃＃＃ ` for H1–H6, `》 ` for quotes, `——— ` for dividers, `···` / `｀｀｀` for code fences, and inline `＊＊bold＊＊`, `～～strike～～`, `＝＝highlight＝＝`, `＋＋underline＋＋`, and `【label】（url）`.
- **Block Action Menu**: Click any block handle to open the block menu for **Turn into** (Paragraph / H1–H6 / Bullet / Numbered / Todo / Quote / Code), list indent/split/merge, insert empty line above/below, move up/down, copy (Markdown or plain text), duplicate, cut, and delete.
- **14 `/` Slash Commands & Floating Format Bar**:
  - Type `/` at line start (searchable by English, Chinese, or pinyin initials; navigate with `↑/↓`, `PageUp/PageDown`, `Home/End`, confirm with `Enter` or `Tab`) to insert **H1–H6, Bullet List, Numbered List, Todo List, Blockquote, Code Block, Math Block (`$$`), Table, and Divider**;
  - Selecting text opens a floating format bar with text color, 4 highlight styles (`Fill / Half / Underline / Wave`), Bold/Italic/Underline/Strikethrough/Inline Code/Clear Format, plus **Superscript, Subscript, `<kbd>`, Inline Math, and `H1–H6`**;
  - Text color and background highlights use compact syntax `{{fg:#HEX|...}}` / `{{bg:#HEX|...}}` in source mode and convert automatically on export.
- **Quick Links & Rich Paste**:
  - Pressing **`Ctrl+K`** when your clipboard contains a valid URL (`http/https/mailto/kinex:` or `www.`) applies the link immediately without a popover (opening the edit dialog only when no URL is on the clipboard);
  - **`Ctrl/Cmd + Click`** any link while editing to open it directly; **right-click any link on a text card**—whether editing or directly on the canvas—to open **Edit Link**;
  - **Pasting a URL onto selected text** wraps it as `[text](url)`; rich HTML pasted from web/Word converts cleanly to Markdown.
- **Direct Non-Edit Canvas Interactions**: Without entering edit mode, rendered whiteboard text cards let you **check/uncheck task checkboxes in place**, **copy code**, click the **code language badge** to switch syntax highlighting, or toggle **Word-Wrap** via `⋯`; hovering inside tables reveals row/column controls (`Tab` / `Shift+Tab` navigates cells, `Tab` in the last cell adds a row), and clicking any formula opens a live-preview LaTeX edit popover (inline submits with `Enter`, block with `Ctrl+Enter`, `Esc` cancels).

<a id="quick-link"></a>
## 5. Four Linking Systems & Smart Alignment Guides

![Quick Knowledge Link mode (hotkey L) and smart alignment/spacing guides](assets/en/p05b-board-quicklink-guides.webp)

*Press **`L`** or right-click empty canvas → **Start quick hand-drawn link** to connect cards in two clicks (press **`Backspace`** after picking the start card to re-pick without exiting, `Esc` to exit), while Smart Guides (`Alt+Shift+G`) snap edges, centers, equal spacing, and equal dimensions.*

- **Direct Pen-Stroke Linking & Cross-Board Badges**: With **Hand-Drawn Bidirectional Links** enabled in the Pen drawer, drawing a freehand stroke from one card (or blank point) to another converts it into a clickable bidirectional link—a **3-second toast offers "Keep as Ink"** to undo conversion. Drawing across split panes creates **Reader ⇄ Whiteboard** portal links or **Cross-Board / Cross-Theme** links (target cards show incoming link badges even when the source theme is closed; click any badge to **Locate**, **Open Side-by-Side**, or delete).
- **Curve Handles, Endpoints, Rebinding & Notes**:
  - Click any **hand-drawn link, structure-tree edge, or comment edge** (in Move/Select tool) to customize **9 endpoint styles** (None, Hook, Chevron, Stealth, Solid/Open Triangle, Solid/Open Diamond, Bar), **Swap Ends**, and **6 line styles** (Solid, Dotted, Short Dash, Long Dash, Dash-Dot, Dash-Dot-Dot);
  - Select any hand-drawn link to drag its **2 Bézier control points** (double-click to reset), **Locate Both Ends**, or **Rebind Endpoint** to another card or blank space without redrawing;
  - Double-click a hand-drawn or structure-tree link (or click Note) to add an inline label up to 200 chars and **drag the note anywhere along the curve (12%–88%)**.

<a id="ink"></a>
## 6. Six Brush Families (9 Pens), Pressure Curve & Eraser

### Pen Types & Paper-Card Rules

| Family | Concrete Pen(s) | Material Behavior & Scope |
| :--- | :--- | :--- |
| **Gel Pen** | `Gel Pen` | **Free basic tier**; opaque smooth vector ink (`#000000` auto-contrasts to light ink in dark theme). |
| **Pencil (4 grades)** | `3H`, `HB`, `6B`, `Colored Pencil` | Graphite grain & pressure shading from crisp pale `3H` to lifted soft `6B` and rich `Colored Pencil` (keeps true shading in dark theme). |
| **Fountain Pen** | `Fountain` | Oblique nib (`oblique-nib-v2`) with expressive stroke-width variation. |
| **Calligraphy Pen** | `Calligraphy` | Flat chisel nib (`chisel-nib-v1`)—hairline along the nib edge, broad strokes across it. |
| **Crayon** | `Crayon` | Procedural wax tooth. **Paper cards only** (clipped to paper bounds; excluded from links). |
| **Watercolor Brush** | `Watercolor` (7 presets) | Translucent rim-pooling wash with 7 presets (`Standard / Wash / Wet / Dry / Smooth Wet / Smooth Dry / Granulated`) and `Wetness (0–100%)` slider. **Paper cards only**. |
| **Highlighter** | Dedicated tool (`H`) | Semi-transparent emphasis with independent palette, thickness (`1–40 px`), and free/straight modes. |

### Workflow, Pressure & Customization

- **Hold-to-Shape Vector Ink (`0.1.0`)**: With **Shape** enabled in the Pen drawer (ON by default), pausing at the end of a pen or highlighter stroke converts it into crisp vector geometry—lines (`15°` snapping; hold `Shift` to force 15° snap, `Ctrl`/`Alt` for free angle, `Esc` to cancel), arrows, waves, rectangles, circles, polygons, and stars; drag horizontally to scale or vertically to rotate before lifting, with a one-tap **Revert to freehand** toast. Select any shape to move, snap endpoints, resize/rotate (`Ctrl/Alt` scales from center, `Shift` unlocks aspect ratio; `Shift` snaps / `Ctrl/Alt` frees angle during rotation and vertex dragging), drag on-canvas **diamond handles** (corner radius on rectangles, inner radius on stars, amplitude on waves), or drag individual polygon vertices with live angle/length readouts and right-angle/symmetry snapping; the Selection Rail's **Vector Shape** panel supports switching across 15 shapes, exact angle input or `-15° / 0° / +15°` steps, wave period/amplitude controls, dash/fill/flip toggles, and one-click **Regularize**.
- **Lossless Stroke Width (`0.1.0`)**: Select any whiteboard stroke or vector shape and adjust thickness in the selection rail's **Stroke width** drawer (slider, `-20% / +25%` steps, **Uniform**, **Proportional**, and **Reset original width**) without losing pressure detail.
- **Straight Lines & `Shift` 45° Snap**: Toggle Free vs. Straight in the Pen/Highlighter drawer, or hold **`Shift`** while drawing to snap straight lines to **45° increments**.
- **Mouse/Touch Ink Toggle & 500ms Palm Rejection**: Kept OFF by default so your stylus writes immediately (even from Move tool) while fingers drag cards, pan, or box-select without switching tools; stray single touches within `500 ms` of pen activity are ignored.
- **Pinned Compact Bar & Wheel Sizing**: Pin the Pen or Highlighter drawer for a persistent quick strip with **3 customizable quick-size dots** (click an active dot again to adjust & save), switch between horizontal and vertical layouts with scrollable brush selection, and drag freely to reposition; **scroll the mouse wheel over Pen / Highlighter / Eraser toolbar icons** to resize directly.
- **Pressure Curve Editor & 14 Custom Swatches**: Expand **Pressure Settings** for 5 presets or a **3-handle cubic-Bézier editor** plus Floor & Smoothing sliders; **right-click any color swatch** to edit, reset, or remove custom colors (up to 14 per tool).
- **Dual-Mode Eraser & Side Buttons**: Independent sizes for **Pixel Erase** vs. **Whole-Stroke Erase** (also erases touched hand-drawn links; 85ms finger guard prevents 2-finger tap accidents). Customize stylus side buttons and pen tail under **Settings → Stylus**.

<a id="export"></a>
## 7. Board Export Workbench (4 Scopes × 7 Formats × 4 Presets)

Click **Export** in the top-right menu (`⋯`) for a resizable/maximizable split Export Workbench (remembered window & splitter geometry, custom saved presets, and **4 one-click presets**: `Clean Document MD`, `Obsidian Package`, `Printable Handout PDF`, `HD Long Image`) with live previews (Rendered / Source / Reading Order / Wireframe; pan via `Space+Drag` or middle-drag, **double-click preview** or press `Z` to toggle Fit Page / 100%, `Esc` to close) and issue diagnostics:

- **4 Scopes**: `Current Board`, `Selection`, `Entire Node Tree`, or `Multiple Boards` (across themes).
- **7 Formats & Smart Document Typography**:
  - **Semantic Document Formats (Subscription)**: `Markdown + Assets`, `Obsidian Package` (with `^blockId` anchors & internal links), and `SiYuan Markdown Package` (split by group, optional text alongside paper/ink images, reorder reading sequence in preview); Markdown supports **Smart Document Layout** (headings, excerpt citation blockquotes, optional YAML frontmatter, TOC, and tags) alongside Hierarchical Outline lists;
  - **Pro Visual / Print Formats (Membership)**: `PDF (Searchable Text)` (embeds offline CJK text layer, auto-expands folded cards, clickable backlinks, outline bookmarks, and internal card-to-card PDF jumps; 128 MiB limit), `Paged Print Images`, `Content Image`, and `Full Board Long Image` (`96 / 150 / 192 / 288 DPI` presets, custom DPI & outer padding).
- **Print Pagination, Backlinks & Interactive Ink Grouping**:
  - Configure `A4 / A3 / Letter / B5` portrait/landscape, custom page margins, header/footer presets (Standard / Book / Centered / Page Only) with independent divider toggles, `36–600 DPI` resolution, **Avoid Cutting Cards** vs. **Along Print Guides**, preview wheel zoom/pan + **`Z` fit-page**, apply print scale back to board guides, keep blank pages, merge multi-board PDFs, or export image-only PDFs (Android saves directly to Downloads);
  - Insert customizable **`kinex://`** (desktop/mobile app) or **`web+kinex://`** (browser) backlinks per card/group/board plus hand-drawn/cross-board target backlinks;
  - Interactively **merge or split loose handwriting image clusters** in preview and click **Retry Failed Items** if any tile fails.

### Groups, Lock Protection & Blank-Card Overview Movement

- **Group & Ungroup**: Select multiple cards or strokes and press `Ctrl + G` (`⌘ + G` on macOS) to create a group; select a group and press `Ctrl + Shift + G` (`⌘ + Shift + G` on macOS) or choose **Ungroup** from the context menu or selection rail to remove the group frame while keeping all member cards in place (customizable in **Settings → Shortcuts**). Non-transparent groups render a subtle soft drop shadow for clearer spatial layering.
- **Lock Protection & One-Click Unlock**: Once a card, group, or stroke is **Locked**, it (including member cards and strokes inside a locked group) cannot be hit by clicks, marquee/lasso selection, or `Ctrl / ⌘ + A` Select All, preventing accidental shifts while arranging nearby content. To unlock, **right-click (or touch long-press) → Unlock**, or click the **lock icon** directly on a locked group header.
- **Real-Time Move in Blank-Card Overview (≤ 38% Zoom)**: At far overview zoom where cards render as clean blank blocks, normal dragging pans the canvas; hold `Shift` and drag on desktop—or **press and hold ~0.3 s then slide** on phones and tablets—to move any unlocked card or group (with all group member cards following smoothly in real time; continuing to hold stationary opens the context menu).
