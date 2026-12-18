# Flashcards, Incremental Reading & Writing

Turn passive rereading into measurable active recall: FSRS-6 memory scheduling, 4 rich card body types (including multi-group cloze and polygon occlusion), stay-on-source extraction with independent Reading Points, automatic 30-day backlog distribution, incremental writing, a Study Analytics Dashboard, and batch tree management.

<a id="flashcards"></a>
## 1. Learning Science, Rich Card Types & FSRS-6 Review

### Why Active Recall Works

KineX Flashcards combine three proven cognitive-science principles: **spaced repetition**, **the testing effect**, and **incremental reading / writing**.

![Illustrative FSRS forgetting curve showing interval growth on timely reviews](assets/en/fsrs-forgetting-curve.svg)

*Reviewing right near your forgetting threshold (90% default target retention) maximizes memory stability (`S`) growth with minimal effort. Solid curve: reviewed on time; dashed curve: unreviewed.*

- **Topics vs. Items**:
  - **Topics**: Schedule *what passage to read or draft next* with no hidden answer—grade directly via **Reread / Interested / Normal / Later (`1`–`4`)**;
  - **Items**: Test *whether you can retrieve a fact or mechanism*—think of the answer first, press **Show Answer (`Space`)**, and grade **Again (`1`) / Hard (`2`) / Good (`3`) / Easy (`4`)** under the 21-parameter **FSRS-6** engine.

```mermaid
flowchart LR
    A["Highlight<br/>(Low utility)"] --> B["Send to Whiteboard<br/>Self-explain (Moderate)"]
    B --> C["Create Item<br/>Testing effect (High)"]
    C --> D["Review on Schedule<br/>Spacing effect (High)"]
```

<details class="gd-fold">
<summary>Expand: Dunlosky (2013) Utility Ratings for 10 Common Study Techniques</summary>
<div class="gd-fold-body">

From Dunlosky et al. (2013, *Psychological Science in the Public Interest*), mapped to daily workflows in KineX:

| Empirical Utility | Technique | Best Practice in KineX |
| :--- | :--- | :--- |
| **High** | **Distributed Practice** | Grade Items on FSRS schedule; break heavy books into incremental Topics across days |
| **High** | **Practice Testing** | Build Q&A, multi-group Cloze, and Image-Occlusion Items; recall before revealing |
| **Moderate** | **Interleaved Practice** | Review cards from multiple subjects and books in one unified queue |
| **Moderate** | **Self-Explanation** | Explain *why* a step holds in your own words on whiteboard note cards |
| **Moderate** | **Elaborative Interrogation** | Frame *"Why does X happen?"* prompts or probe with Socratic AI Companion |
| **Low** | **Summarization / Highlighting / Rereading** | Use highlights and outlines as raw scaffolding—convert core claims into Items |

</div></details>

### Four Rich Card Carriers & Creation Paths

<video controls preload="none" playsinline poster="assets/en/v03-make-item.webp">
  <source src="assets/en/v03-make-item-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v03-make-item-h264.mp4" type="video/mp4">
</video>

*Extract an Item from a passage → define your cloze or answer → reveal → grade in four calibrated steps.*

![Flashcard editor supporting rich text, math, cloze deletions, and source backlinks](assets/en/p06-item-editor.webp)

*Every card preserves an exact backlink to its source book page or media timestamp.*

- **4 Card Body Types**:
  1. **Rich Text, Mixed Figures & Multi-Group Cloze Cards**: Renders LaTeX math, syntax-highlighted code blocks, tables, excerpted book figures, and pasted clipboard images (click any image for lightbox zoom, `Esc` closes); supports **`c1` / `c2` / `c3` multi-group cloze splitting** and `±1` character boundary sliders;
  2. **Image & Polygon Occlusion Cards**: Draw and drag-adjust multiple **rectangle** and **polygon occlusions** (with per-vertex fine-tuning and single-point undo) for anatomy, maps, diagrams, and tables;
  3. **Whiteboard Node-Tree Cards**: A single whiteboard text card creates a two-way synced Text Topic; multi-card or tree selections build collapsible outline trees with one-click **One Item per Node** batch generation;
  4. **Whole-Material Topics & Media Clip Cards**: Whole books and lectures open a live embedded Reader or Media Player right inside Review; media clip cards play exact `[start, end]` intervals with loop, replay, and local autoplay (Items hide the player until answer reveal to prevent spoilers).
- **Every Way to Create & Import**:
  - Press `⌥X` / `⌥Z` (macOS) or `Alt+X` / `Alt+Z` (Windows) from Reader, Whiteboard, or inside Review (supports mixed text+image selections and direct single-image occlusion capture);
  - Harvest directly from **AI Study** (FAQs, Summaries, unlocked Self-Tests, Mastery Graph weak concepts), **AI Inbox**, and **Learning Paths**;
  - Import or export **Anki-compatible UTF-8 CSV / TSV text decks** (Basic Q&A and `{{c1::answer::hint}}` cloze with diff preview) and **Full JSON Backups**.

### Review Shortcuts, AI Leech Split & 30-Day Backlog Distribution

| Flashcard Action | macOS | Windows | Touch & Review Behavior |
| :--- | :--- | :--- | :--- |
| **Show Answer / Grade 1–4** | `Space` / `1` – `4` | `Space` / `1` – `4` | Tap the answer bar and 4 interval-preview grade cards |
| **Skip This Round / Snooze** | `N` / `S` | `N` / `S` | `N` skips for this session without altering FSRS state; `S` returns after 5 other cards |
| **Undo Last Rating** | `⌘Z` | `Ctrl+Z` | **2-Finger Tap** on touchscreens; restores model state while keeping any text edits |
| **Derive Topic / Item** | `⌥X` / `⌥Z` | `Alt+X` / `Alt+Z` | Stays on your source passage silently by default; hold `⇧` / `Shift` to open the full editor |
| **Mark / Jump to Reading Point** | `M` | `M` | Pins or returns to an explicit reference anchor on long texts and materials |
| **Exclude Card from Review** | `⌘D` | `Ctrl+D` | Topics can also be marked **Digested** (whole-course episodes advance on **Finished**) |
| **Toggle Left Organizer Tree** | `⌥T` | `Alt+T` | Hover the left-edge trigger strip on desktop, or drag/tap the top-left float button on mobile |

- **Leech ("Needs Rewrite") Alert & AI Split Assist**: Stubborn Items with repeated lapses flag **Needs Rewrite** (never auto-deleted or silently buried) and offer **AI Split Assist** to break complex cards into crisp atomic prompts.
- **Anti-Spoiler Source Pane**: Locks the right-side source context on Items until you reveal the answer; cards merged from multiple sources expose a quick source-switcher dropdown.
- **Interleaved Queue & 30-Day Backlog Distribution**: Interleaves **5 Items : 1 Topic** while burying same-day sibling Items; overdue backlogs distribute smoothly across up to **30 days** prioritized by recall urgency so post-vacation queues stay manageable.

<a id="incremental-reading"></a>
## 2. Incremental Reading: Stay-on-Source Extracts & Reading Points

![Spaced repetition review view showing FSRS intervals, priority, and inline actions](assets/en/p06-review.webp)

*Queue dense textbooks and papers together—read a short slice when due, extract key passages in place, and let comprehension compound across weeks.*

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

1. **Enqueue & Course Sequences**: Right-click any material → **Add to Incremental Reading**; enable **Ordered Incremental Sequence** on multi-part video courses so subsequent episodes unlock automatically as you mark each one **Finished**.
2. **Priority (`0–100`) & Priority-Scaled Retention**: Click `Priority N` to inspect active percentile rank and tune priority; high-priority cards automatically receive tighter target retention (`±5%`).
3. **Stay-on-Source Silent Extraction & Dual Coverage Highlights**: Extracting a child Topic or Item keeps your exact place in the passage with quick **View Card** and **Undo** actions while rendering live **dual Topic / Item coverage highlights** in the source margin.
4. **Independent Reading Point (`M`) & Navigation History**: Press **`M`** (or click the header Reading Point button) inside long articles or whole-material Topics to mark or jump back to an explicit **Reading Point**—completely independent of automatic scroll progress, so looking up earlier chapters never loses your spot, paired with Back/Forward history and bookmarks.

<a id="incremental-writing"></a>
## 3. Incremental Writing: Grow Notes into Finished Essays

*Schedule outlines and rough drafts directly inside your review queue so essays mature paragraph by paragraph over days.*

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

- **Tighter Writing Cadence**: Click **Writing** on any text Topic for tighter review intervals, track **`Draft → Revise → Final`** stages, and see net character deltas after each session.
- **Provenance-Safe Merging**: Click **Merge…** to append related Topics as `H3` sections into one draft while preserving original provenance on every Item previously derived from them; once **Final**, mark as **Digested** or return to low-frequency reading review.

<a id="management-settings"></a>
## 4. Study Analytics Dashboard, Batch Organizer & Review Settings

- **Study Analytics Dashboard**: Open the header analytics view to inspect **30 / 90-day review heatmaps, true retention vs. target retention, median answer speed, card maturity funnels**, and your **top leeches** list.
- **Organizer Tree Quick Toggle & Batch Multi-Select**:
  - Toggle the organizer tree anytime via `⌥T` (macOS) / `Alt+T` (Windows), the left-edge hover trigger strip on desktop (right-click to switch to a floating button), or the draggable edge-snapping float button on mobile;
  - Filter in one compact bar by review status, card type, or flags, and sort by Outline Tree, Due Date, Priority, Lapses, or Created Date;
  - Hold `⌘` / `⇧` (macOS) or `Ctrl` / `Shift` (Windows) to multi-select cards and batch-update branch priorities, exclude/restore, preview date-range distribution, tag up to 64 concepts, or launch **Related Roaming** sessions (up to 300 connected cards).
- **Workspace Layout & 6 Review Settings Tabs**:
  - Swap left/right Organizer and Source panes, resize borders, and lock **11 customizable toolbar slots** (`More › Customize Toolbar…`);
  - Configure **Display** (`14–36 px` type & 5 palettes), **Schedule** (study-day cutoff hour & desired retention), **Optimization**, **30-Day Workload Forecast**, **Local FSRS Parameter Optimizer** (unlocks at 1,000+ cross-day reviews), and **Shortcuts**.
- **Source Rebinding & Paragraph-Level Conflict Merge**: Rebind moved book files by quote search, and resolve simultaneous multi-device card edits via **paragraph-by-paragraph conflict diff & merge** without losing a single sentence or grade.
