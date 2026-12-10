# Flashcards, Incremental Reading & Writing

Turn passive re-reading into active recall with FSRS-6 spaced repetition, 4 content body types (including polygon occlusion and media clips), 30-day backlog distribution, incremental reading & writing, workload forecasting, and parameter optimization.

<a id="flashcards"></a>
## 1. Learning Science, Card Types & FSRS-6 Review

### Why It Works

KineX Flashcards combine three evidence-backed principles: **spaced repetition**, **the testing effect**, and **incremental reading / writing**.

![Illustrative FSRS forgetting curve showing interval growth on timely reviews](assets/en/fsrs-forgetting-curve.svg)

*Reviewing near the forgetting threshold (default 90% target retention) maximizes stability (`S`) growth with far fewer repetitions. Solid line: reviewed on time; dashed line: never reviewed.*

- **Topic vs. Item Distinction**:
  - **Topics**: Schedule *what to read or write next* without hiding an answer—grade immediately with **Reread / Interested / Normal / Later** (`1`–`4`).
  - **Items**: Test *whether you remember a fact or mechanism*—recall the answer before pressing **Show Answer (`Space`)**, then grade **Again (`1`) / Hard (`2`) / Good (`3`) / Easy (`4`)** under the 21-parameter **FSRS-6** engine.

```mermaid
flowchart LR
    A["Highlight<br/>(Low utility)"] --> B["Send to Whiteboard<br/>Self-explain (Moderate)"]
    B --> C["Create Item<br/>Testing effect (High)"]
    C --> D["Review on Schedule<br/>Spacing effect (High)"]
```

<details class="gd-fold">
<summary>Expand: Dunlosky (2013) Utility Ratings for 10 Learning Techniques in KineX</summary>
<div class="gd-fold-body">

From Dunlosky et al. (2013), *Psychological Science in the Public Interest*, 14(1), 4–58:

| Utility | Learning Technique | How to Apply in KineX |
| :--- | :--- | :--- |
| **High** | **Distributed Practice** | Grade Items on FSRS schedule; queue long books as Topics for multi-day reading |
| **High** | **Practice Testing** | Build Q&A, Cloze, and Image-Occlusion Items; recall actively before revealing |
| **Moderate** | **Interleaved Practice** | Mix cards across multiple books and themes in one unified review queue |
| **Moderate** | **Self-Explanation** | Summarize *why* a step holds in your own words on whiteboard cards |
| **Moderate** | **Elaborative Interrogation** | Phrase "Why does X happen?" on Item fronts or probe with AI Companion |
| **Low** | **Summarization** | Use whiteboard outlines for structure, then extract key facts into Items |
| **Low** | **Highlighting** | Treat highlights as raw input—excerpt to board or make cards to retain them |
| **Low** | **Keyword Mnemonic / Imagery / Rereading** | Use image occlusion for vocabulary/diagrams; replace passive rereading with Topics |

</div></details>

### Four Content Body Types & All Creation Methods

<video controls preload="none" playsinline poster="assets/en/v03-make-item.webp">
  <source src="assets/en/v03-make-item-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v03-make-item-h264.mp4" type="video/mp4">
</video>

*Create active-recall Items from highlights, whiteboard nodes, or Topics and grade each review with calibrated intervals.*

![Flashcard editor supporting rich text, math, cloze deletions, and source backlinks](assets/en/p06-item-editor.webp)

*Every created flashcard retains its exact source link back to the PDF page or media timestamp.*

- **4 Card Body Types**:
  1. **Text Cards (Cloze & Q&A)**: Preserves headings, lists, code blocks, and inline marks; fine-tune answer boundaries in the editor with `±1` start/end sliders.
  2. **Image & Region Occlusion Cards**: Supports PNG/JPEG/WebP/AVIF (≤12 MiB). Image Topics support sub-region crops; Image Items support multiple **rectangles** and **3–64 vertex polygons** with per-vertex coordinate editing.
  3. **Whiteboard Node Trees**: A single text card creates a **bidirectionally synced Text Topic**; multi-card/tree selections create collapsible node trees where you can edit text inline, pull descendants, or batch-run **One Item per Node**; selections containing ink, Paper cards, or Groups render to crisp PNG cards.
  4. **Whole-Material Topics & Media Clip Cards**: Whole-material Topics embed the live Reader/Media Player directly inside Review (with independent progress & screenshot capture). Media clip cards play exact `[startMs, endMs]` intervals with one-click **Loop Clip**, **Replay from start**, and per-device **Autoplay on open** (Items hide the clip player until you reveal the answer).
- **Every Way to Create & Import**:
  - `Alt+X` (Topic) / `Alt+Z` (Item) from Reader or Whiteboard (opens a lightweight floating composer without leaving your book);
  - From existing highlights/rectangles, the embedded source screenshot tool, two-click media interval capture (`±0.1s` / `Shift ±1s` + **Use Current Frame** for occlusion), or **Copy as Independent Card**;
  - Direct harvest from **AI Study** (FAQs, Summaries, Quizzes, Mastery Graph weak concepts), **AI Inbox (MCP)**, and **Learning Path (`Harvest Flashcards`)**;
  - **CSV / Anki UTF-8 Text Import & Export** (Basic Q&A + nested `{{c1::answer::hint}}` cloze with mandatory diff preview, ≤10 MiB / 10,000 rows; `.apkg` not supported) and **Full JSON Backup Import/Export**.

### Review Actions, Queue Mixing & 30-Day Backlog Distribution

- **Full Review Controls**: **Skip Round (`N`)** (click **Start a New Round** after finishing due cards to revisit skipped ones), **Snooze (`S`, returns after 5 other cards)**, **Postpone to Date**, **Undo Rating (`Ctrl+Z` / 2-finger tap)**, **Exclude (`Ctrl+D`)**, **Digest / Finished** (marks Topic done while keeping provenance; advances course sequences for whole-media Topics), **Reset Learning** inside Edit, **Leech (`Needs Rewrite`)** flag (triggers at `lapses ≥ 6` or `difficulty ≥ 9` with `lapses ≥ 3`, never auto-deletes, clears when edited), **Browse vs. Formal / Early Review**, and **Anti-Spoiler Source Context** (locks Item source preview until answer reveal; cards merged from multiple Topics/cards show a source-switcher dropdown). Non-material Topics can also push/update directly to the whiteboard.
- **Smart Queue & Automatic 30-Day Distribution**: New cards spread across days **1–7**; queue interleaves **5 Items : 1 Topic**; **Sibling Burying** (max 1 day-lane Item per parent Topic/day) and **Overload Ordering** (prioritize still-recallable Items when due > 2× daily median) are enabled by default; overdue backlogs automatically distribute across up to **30 days** with Pause/Stop controls in the Background Task Bar.

<a id="incremental-reading"></a>
## 2. Incremental Reading Across Many Books at Once

![Spaced repetition review view showing FSRS intervals, priority, and inline actions](assets/en/p06-review.webp)

*Interleave Topics and Items across multiple books and courses without burning out.*

```mermaid
flowchart TD
    A["Whole Book<br/>Enqueue to IR → Topic"] --> B["Due: Read a short slice"]
    B --> C{"How to process?"}
    C -->|Worth keeping| D["Extract → Smaller Topic"]
    C -->|Understood, memorize| E["Make Item → FSRS"]
    C -->|Low value| F["Grade Later or Digest"]
    D -->|Refine further later| C
    E --> G["Spaced repetition"]
    B -->|Grade: Reread / Interested / Normal / Later| H["Schedule next reading"]
    H --> B
```

1. **Enqueue & Course Sequences**: Right-click any material → **Add to Incremental Reading** (or enable **Ordered Incremental Sequence** when importing multi-part courses—subsequent episodes unlock only after clicking **Finished** on the current one; sidebar badges show `IR / Digested / Completed / Queued / Waiting N / N Cards`).
2. **Priority (0–100) & Priority-Scaled Retention**: Click `Priority N` to view percentile rank among all active cards; **Priority-Scaled Target Retention** (default `±5%`) automatically assigns tighter recall targets to high-priority cards.
3. **Sub-Topic Coverage & Reader Source Markers**: Extracting sub-Topics adds underlined coverage markers (and overlap counts) onto the parent Topic and blue **Source Markers** in the Reader margin so you can jump straight from book pages to Topics.

<a id="incremental-writing"></a>
## 3. Incremental Writing

*Schedule drafts and outline nodes into the review queue so half-formed essays compound steadily over multiple days.*

```mermaid
stateDiagram-v2
    state "Reading Topic" as reading
    state "Draft" as draft
    state "Revise" as revise
    state "Final" as final
    state "Digested" as digest
    reading --> draft: Toggle Writing
    draft --> revise: Write per review
    revise --> final
    final --> digest: Mark Digested
    final --> reading: Convert to Reading
    draft --> draft: Merge other Topics
```

- **Writing Mode & Stages**: Click **Writing** on any non-material text Topic to switch to tighter writing intervals (initial `1 / 1 / 2 / 5` days; caps `14 / 30` days), track stages **`Draft → Revise → Final`**, and see **`+N / -N chars`** change after each graded session.
- **Merge & Finalize**: Use **Merge…** to append related Topics under `H3` headings (marks sources as `Merged` without breaking Items derived from them). Choosing **Final** lets you either **Mark Digested** or **Convert to Reading Topic** for occasional `Later` review.

<a id="management-settings"></a>
## 4. Organizer Tree, Review Settings (6 Tabs) & Conflict Resolution

- **Organizer Tree**: Virtualized tree—double-click rows to expand/collapse, use toolbar buttons for **Expand All / Collapse All / Locate Current Card**, or swipe on touch edge handles (`›`) to toggle the drawer; supports drag-and-drop reparenting, boolean search (`&` / `|` / `-`), **Organize** modal (batch branch priorities—press `Enter` to save—batch exclude/restore, **date-range distribution with per-day preview**), up to **64 Concept Tags**, **Related Roaming** (gathers up to 300 linked cards by lineage/material/concepts), Trash restore, and plugin export.
- **Customizable Toolbar & 3 Layouts**: Swap Tree/Source panes, drag borders or focus dividers and press `←` / `→` to resize in 20 px steps, adapt cleanly across desktop, portrait phone, and landscape tablet `4×2` rails, and customize **11 fixed-slot tools** (`More → Customize Toolbar…`, reorder via drag or `↑`/`↓` keys, or toggle **Icons Only**); double-click the review font-size slider to reset to `20 px`.
- **6 Review Settings Tabs**:
  1. **Display**: Font size (`14–36 px`), **5 card palettes** (`Follow App / Warm Paper / Graphite / Mist Blue / Celadon`), Home due reminder toggle;
  2. **Schedule**: Study-day cutoff hour (default 4 AM) & timezone, desired retention (`0.70–0.99`), fixed short-term steps (`1m / 10m`), max interval;
  3. **Optimization**: Priority-scaled retention, sibling burying, priority percentile ordering, overload ordering;
  4. **Workload Forecast**: Interactive 30-day Item/Topic bar chart comparing `0.85 / 0.90 / 0.95` retention;
  5. **Parameter Optimizer**: Local FSRS parameter fitting once you have **≥1,000** long-term review records (previews log-loss & workload before applying; reset anytime);
  6. **Shortcuts**.
- **Source Rebind & Conflict Check**: Rebind missing material sources and verify quotes in place; resolve synced body or grade-history conflicts via **Check This Card**.
