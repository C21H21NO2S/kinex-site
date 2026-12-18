# Workspace, Sync & Backup Recovery

Mount desktop workspace folders with readable JSON mirrors, synchronize across devices via end-to-end encrypted Cloud Sync (KineX Realtime, S3-compatible object storage, WebDAV) or zero-config LAN Direct Sync, archive `.kinex` themes and `.zip` workspaces, and roll back safely with 7-tier incremental Data History.

<a id="workspace-sync"></a>
## 1. Desktop Workspace Folders & Multi-Workspace Switching

A **Workspace** holds an entire library of reading themes, materials, whiteboards, flashcards, and study logs. Desktop builds let you bind a workspace to any local folder and switch across multiple independent workspaces in a second or two; **phones and tablets run a single workspace** connected via encrypted sync or LAN sync.

- **Directory Structure & Readable JSON Mirrors**:
  - `Themes/<Theme>/`: Original material files alongside `Notes.json` and `AI-Study.json` readable mirrors;
  - `Flashcards/<Theme>.json`: Human-readable flashcard mirror;
  - `.kinex/`: Internal database metadata, snapshot history (`history/`), and the **`.kinex/trash` 30-day recycle bin** (restore deleted materials along with all highlights and board links under **Settings › Data › Trash**).
  - *Note*: Readable JSON files are one-way mirrors for external browsing or Git diffs—**editing JSON files externally does not write back into KineX**, and copying only JSON mirrors does not replace a full backup.
- **Keep Outside Real-Time Third-Party Cloud Drives**: Sync folders managed by OneDrive, Dropbox, iCloud Drive, Google Drive, Baidu Netdisk, Nutstore, Syncthing, or Resilio Sync lock and overwrite active files mid-transaction; KineX detects and blocks these paths automatically to prevent corruption. Store workspaces on a regular local disk and sync devices through KineX Sync (read-only backup tools like Kopia or restic work fine).
- **Auto-Save & Startup Version Choice**: KineX writes changes to your bound folder after `2 min` idle and on app exit. Whenever the folder contains a newer state on launch, KineX asks clearly how to proceed:

| "Folder Has a Newer Version" Option | What Happens |
| :--- | :--- |
| **Keep This Device's Version** | Writes your current device state to the folder while archiving the folder's previous state in Data History |
| **Use Folder's Version** | Loads the folder's newer state while preserving this device's prior state as a protected Data History point |
| **Decide Later** | Leaves both copies untouched and asks again next launch (pausing folder writes until decided) |

<a id="sync"></a>
## 2. E2EE Cloud Sync, S3 / WebDAV & Zero-Config LAN Sync

<video controls preload="none" playsinline poster="assets/en/v06-realtime-sync.webp">
  <source src="assets/en/v06-realtime-sync-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v06-realtime-sync-h264.mp4" type="video/mp4">
</video>

*Synchronize reading themes, whiteboards, imported materials, flashcards, reading positions, AI Chat & Study vaults (`.kxa`), tags, and pronunciation dictionaries across desktop, tablet, and phone.*

![Sync settings pane showing KineX Cloud Sync, S3, and WebDAV options](assets/en/p16-sync-settings.webp)

*KineX never runs a plaintext public cloud drive—every byte is encrypted on device with your `KX2-` Sync Key before upload, and local master keys reside in app-private secure storage (eliminating repeated OS Keychain prompts on macOS).*

### Four Sync & Transfer Modes

| Sync Mode | Supported Providers & Setup Notes |
| :--- | :--- |
| **KineX Real-Time Sync** | Sub-second SSE delta push with live online-device indicators, quota display, and Realtime or Manual schedules. |
| **S3-Compatible Storage** | Native support for **AWS S3, Cloudflare R2, Tencent Cloud COS, Alibaba Cloud OSS, Qiniu Kodo, Huawei OBS, Volcengine TOS, Baidu BOS**, and self-hosted **MinIO / RustFS / Ceph**.<br/>• **Smart Endpoint Normalization**: Paste a bucket or service URL and KineX automatically splits regions and bucket names, trims accidental credential whitespace, and offers an **Addressing Style** toggle for self-hosted S3.<br/>• **Tencent Cloud COS Tip**: Uses native COS XML signing and atomic conditional writes—choose a **Standard single-AZ bucket without Bucket Versioning** (native desktop/mobile apps need zero CORS configuration; browser direct connections require exposing `ETag, x-cos-object-type, x-cos-next-append-position, Content-Range` in CORS headers). |
| **WebDAV Storage** | Works with **InfiniCLOUD** and personal NAS WebDAV servers (auto-creates `/kinex`; **Nutstore is unsupported** due to strict request-rate throttling; always use `https://` over public networks). |
| **Zero-Config LAN Direct Sync** | Auto-discovers devices on the same Wi-Fi via approval prompts or **6-digit pairing PINs** (`Merge / Host Replaces Local / Local Replaces Host`). Under S3/WebDAV, optional **LAN Sync Acceleration** (opt-in on macOS to avoid unsolicited OS network prompts) pulls verified encrypted chunks directly from nearby peers and powers LAN media streaming & AI Relay. |

### Four Keys / Accounts & Connecting Additional Devices

| Credential | What It Does | Where Entered |
| :--- | :--- | :--- |
| **Sync Key (`KX2-...`)** | ~100-character end-to-end encryption key with checksum | Paste the exact same key in **Settings › Sync** on each device (keep a safe backup; lost keys cannot decrypt cloud data) |
| **Storage Credentials** | S3 Access/Secret Key or WebDAV username & password | **Settings › Sync** (S3 or WebDAV panel) |
| **Sync Service Login** | Username & password for KineX Real-Time Sync | **Settings › Sync** (KineX Sync Service) |
| **KineX Account** | Email OTP sign-in for entitlements, device seats & feedback | **Settings › Account** (never stores notes or files) |

```mermaid
flowchart LR
    subgraph S1["First Device"]
        direction TB
        A1["Settings → Sync<br/>Choose target & test"] --> A2["Generate KX2 Sync Key"]
        A2 --> A3["Save key safely outside KineX"]
        A3 --> A4["Complete initial upload"]
    end
    subgraph S2["Additional Devices"]
        direction TB
        B1["Empty workspace<br/>Same sync target"] --> B2["Join with Existing Key"]
        B2 --> B3["Paste identical KX2 key"]
        B3 --> B4["Join & Download"]
    end
    S1 -->|After initial upload| S2
```

- **Synced vs. Device-Local State**: Themes, boards, imported materials, highlights, flashcards, study logs, reading positions, tags, pronunciation dictionaries, and AI billing sync across devices; split-pane ratios, review toolbar order, local-path video references, and local TTS audio caches stay per device.

### Sync Center & Conflict Merging

![Library Sync Center comparing local and remote theme domains](assets/en/p11-sync-center.webp)

*Open `…` › **Sync** to inspect per-theme status and trigger manual pulls or pushes.*

```mermaid
flowchart TD
    A["Two devices edited data"] --> B{"Same item edited?"}
    B -->|No| C["Auto-merged"]
    B -->|Yes| D{"Auto-mergeable?"}
    D -->|Yes| C
    D -->|No| E["Sync Center: Needs Decision"]
    E --> F["Compare both versions and keep one"]
```

- Concurrent edits across separate cards or passages merge automatically; if two offline devices modify the exact same item incompatibly, Sync Center surfaces a side-by-side comparison (including paragraph-by-paragraph diff & merge on flashcards). Full overwrites always save a local Data History restore point or **Recoverable Candidate** first so data is never lost silently.

<a id="self-hosted-sync"></a>
## 3. Self-Hosted Docker Sync Server (Not Publicly Available)

The self-hosted Docker sync daemon (`kinex-sync`) is **not publicly available**. To keep every encrypted object on your own infrastructure, NAS, or bucket, use **S3-Compatible Storage**, **WebDAV**, or **Zero-Config LAN Sync** above.

<a id="backup"></a>
## 4. Archive Backups & 7-Tier Incremental Data History

### Choosing the Right Export, Backup, or Undo Tool

| Goal | Recommended Tool |
| :--- | :--- |
| Share notes or move to Obsidian / SiYuan | **Whiteboard Export** (`Markdown / Obsidian / SiYuan`, with bidirectional jump links) |
| Print handouts or share visual layouts | **Whiteboard Export** (`Searchable PDF` or high-DPI paged/long images) |
| Back up or transfer one complete reading theme | **`.kinex` Theme Package** (import as new, replace, or merge into an existing theme) |
| Full-workspace cold backup or machine migration | **`.zip` Workspace Archive** (import/export under **Settings › Data**) |
| Step backward or compare recent canvas/reader edits | **Action History Panel** (macOS `⌥H` / Windows `Alt+H`, per board & document) |
| Recover items deleted hours, days, or weeks ago | **Data History** (7-tier incremental local snapshots with selective restore) |

### Data History: 7-Tier Snapshots & Pre-Upgrade Protection

![Data History dialog displaying tiered snapshots, search, filters, and Storage & Maintenance](assets/en/p12-data-history.webp)

*Open `…` › **Data History** to browse automatic incremental snapshots compacted across 7 time horizons (**5 min → 30 min → 1 hr → 1 day → 1 week → 1 month → 1 year**) within a configurable `2 GiB` default budget.*

- **Protected Snapshots & Selective Restore**:
  - Manual backups (`⌘↩` / `Ctrl+Enter` saves notes), starred snapshots, and 30-day pre-restore checkpoints are never thinned automatically;
  - Inspect net changes before restoring, choose **Keep Newer Flashcards** (rolling back notes without losing recent review progress) or **Restore Missing Annotations Only**, or extract a snapshot as a separate theme copy.
- **Automatic Pre-Upgrade Backups**: Before in-app updates, manual overwrite installs, or database migrations, KineX automatically records a deduplicated **Pre-upgrade backup** (retained for 14 days by default without duplicating heavy media; star any entry to keep forever).

<div class="gd-callout info">
  <strong>Safest Upgrade Practice</strong>
  <span>① <strong>Always install updates directly over your existing app or use in-app updates—never uninstall first</strong>; ② <strong>On desktop</strong>, bind a local Workspace Folder (outside real-time cloud drives) or enable sync; ③ <strong>On phones and tablets</strong>, uninstalling wipes app-private storage—export a <code>.zip</code> archive or finish syncing before uninstalling or downgrading.</span>
</div>

![Settings -> Data tab for full-library archive export and maintenance](assets/en/p12-settings-data.webp)

*Open **Settings › Data** to inspect your 7-category storage breakdown, restore items from the 30-day Trash, clean unreferenced blobs, or export/import `.zip` full-workspace archives.*
