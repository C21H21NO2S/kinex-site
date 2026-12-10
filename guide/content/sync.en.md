# Workspace, Sync & Backup Recovery

Desktop workspace folders with readable JSON mirrors, E2EE cloud sync (S3, WebDAV, KineX Realtime), zero-config LAN direct sync, `.kinex` theme & `.zip` full-library archives, and 7-tier incremental Data History.

<a id="workspace-sync"></a>
## 1. Desktop Workspace Folders & Multi-Workspace Management

A **Workspace** (previously called *Library*) holds a complete set of themes, materials, whiteboards, flashcards, and study records. Desktop apps let you mount any local folder; **phones and tablets use a single workspace** synced across devices.

- **Folder Layout & Readable JSON Mirrors**:
  - `Themes/<Theme>/`: Original materials plus `Notes.json` and `AI-Study.json` (auto-splits above 1 MB);
  - `Flashcards/<Theme>.json`: Readable flashcard exports;
  - `.kinex/`: Internal metadata, checkpoints (`history/`), local history, and the **`.kinex/trash` 30-day recycle bin** (restore deleted materials along with highlights and board links via **Settings → Data → Trash**).
  - *Note*: Readable JSON files are read-only mirrors for inspection or Git diffing—**external edits do not sync back into KineX**, and copying only JSON files cannot replace a full backup.
- **Never Place Inside Third-Party Sync Folders**: Real-time cloud drives (OneDrive, Dropbox, iCloud Drive, Google Drive, Baidu Netdisk, Nutstore, Aliyun, Syncthing, Resilio Sync—20+ tools) modify files mid-write and risk corruption; KineX detects and locks these directories automatically. Use KineX Sync across devices (read-only backup tools like Kopia or restic are safe).
- **Create, Open, Switch, Pin & Remove**: Manage workspaces under **Settings → Data**. Switching workspaces takes 1–2 seconds via isolated local storage; pin frequent workspaces to the top; installed desktop apps let you optionally wipe local cached data on removal without touching the folder itself.
- **Auto-Save Cadence & Recovery Dialog**: Saves to disk after `2 min` idle (at least `15 min` apart) and on close (up to `3s`). If a bound folder is missing on startup, the **Repository Recovery Dialog** lets you **Retry**, **Rebind Folder**, or **Use Local Cache This Session Only**.

| Folder Has a Newer Version — Choice | Result |
| :--- | :--- |
| **Keep This Device's Version** | Writes local state into the folder; moves the older folder version into Data History |
| **Use Folder's Version** | Loads folder state; preserves this device's prior state in Data History |
| **Decide Later** | Leaves both untouched and asks again next launch (pauses folder saves meanwhile) |

<a id="sync"></a>
## 2. E2EE Cloud Sync, S3/WebDAV & Zero-Config LAN Sync

<video controls preload="none" playsinline poster="assets/en/v06-realtime-sync.webp">
  <source src="assets/en/v06-realtime-sync-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v06-realtime-sync-h264.mp4" type="video/mp4">
</video>

*Synchronize themes, boards, materials, flashcards, reading positions, AI Chat/Study artifacts (incl. `.kxa`), tags, and pronunciation dictionaries across desktop, tablet, and phone.*

![Sync settings pane showing KineX Cloud Sync, S3, and WebDAV options](assets/en/p16-sync-settings.webp)

*KineX does not operate a public cloud drive—store your encrypted data on your own server, S3/WebDAV storage, or local network, encrypted locally with your `KX2-` key before upload.*

### Four Sync & Transfer Modes

| Mode | Details & Best Use |
| :--- | :--- |
| **KineX Real-Time Sync** | Instant SSE push + Yjs delta sync with live online-device status, quota readout, and Realtime / Manual schedules. |
| **S3-Compatible Storage** | MinIO, Cloudflare R2 (auto `auto` region), Aliyun OSS, Qiniu, AWS S3, etc., with Auto, Start/Close (`Bookends`), or Fully Manual schedules. |
| **WebDAV** | **InfiniCLOUD** and personal NAS WebDAV servers (auto-creates `/kinex`; **Nutstore is blocked** due to rate-limiting incompatibility; use `https://` over public internet). |
| **Zero-Config LAN Direct Sync** | Auto-discovery on Wi-Fi (port `9471`) with Host toggle, approval prompts or **6-digit 3-minute pairing PINs**, remembered auto-reconnect, and `Merge / Host Replaces Local / Local Replaces Host` modes. Under S3/WebDAV, **LAN Sync Acceleration** fetches verified encrypted chunks directly from LAN peers and powers LAN media streaming & AI Relay. Advanced LAN settings also include read-only **LAN Saved Cuts**. |

### Four Keys / Accounts & Joining New Devices

| Name | What It Is | Where Used |
| :--- | :--- | :--- |
| **Sync Key (`KX2-...`)** | Local E2EE key (~100 chars with checksum) | Paste the identical key in **Settings → Sync** on every device (lost keys cannot decrypt cloud data) |
| **Storage Credentials** | S3 Access/Secret Key or WebDAV username/password | Settings → Sync (S3 / WebDAV) |
| **Sync Service Account** | Username & password on KineX Sync Service | Settings → Sync (KineX Sync Service) |
| **KineX Account** | Email OTP login for beta activation, feedback & leaderboard | Settings → Account (never stores your notes) |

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

- **What Syncs vs. Stays Local**: Themes, boards, imported materials, highlights, flashcards, study logs, reading anchors, tags, pronunciation dictionaries, OpenList connections (without login tokens), and AI settings/billing sync. Split layouts, review toolbar preferences, file handles, TTS engine choice/cache, and referenced large media originals stay local.

### Sync Center, Conflict Resolution & Advanced Tools

![Library Sync Center comparing local and remote theme domains](assets/en/p11-sync-center.webp)

*Open **Library Sync** from the header tray to inspect per-theme diffs and resolve conflicts.*

```mermaid
flowchart TD
    A["Two devices edited data"] --> B{"Same item edited?"}
    B -->|No| C["Auto-merged"]
    B -->|Yes| D{"Auto-mergeable?"}
    D -->|Yes| C
    D -->|No| E["Sync Center: Needs Decision"]
    E --> F["Compare both versions and keep one"]
```

- Sync Center handles **9 conflict categories** (theme/folder deletions & renames, file edits, board edits, and flashcard body/history conflicts) and warns if device clocks differ by `>2 min`. Use Merge Sync by default; **Overwrite Local with Cloud** auto-saves a Data History recovery point first, while **Overwrite Cloud with Local** preserves the replaced cloud snapshot locally under **Recoverable Candidates**.
- **Settings → Sync → Advanced** offers **Inspect Sync Diff** (paginated Pending Upload / Pending Download / Conflicts / Errors + deduplicated byte estimate), **Download Only**, **Recoverable Candidates**, **Clean Flashcard Conflict Copies**, **Cloud Pending Uploads**, **Deactivate Encrypted Space**, and **Reclaim Unused Cloud Objects**.

<a id="self-hosted-sync"></a>
## 3. Self-Hosted Docker Sync Server (Not Yet Available)

The self-hosted Docker sync server (`kinex-sync`) is **currently not available**. To keep your data under your own storage or local network, use **S3-Compatible Storage**, **WebDAV**, or **Zero-Config LAN Sync** described above.

<a id="backup"></a>
## 4. Incremental Data History & Archive Backups

### Choosing the Right Export or Backup

| Purpose | Recommended Option |
| :--- | :--- |
| Share notes or move to Obsidian / SiYuan | Whiteboard Export (`Markdown / Obsidian / SiYuan`) |
| Preserve layout for print or reading | Whiteboard Export (`Searchable PDF` or `Images`) |
| Back up a single complete theme | `.kinex` Theme Package (`512 MiB` max / `256 MiB` per entry) |
| Full-workspace archive & device migration | `.zip` Workspace Archive (keeps sync config & study logs) |
| Recover from recent mistakes | Data History (local 7-tier incremental snapshots) |

- **`.kinex` Theme Packages & Safety Backups**: Importing from **Settings → Data** creates a new theme; using **Replace** or **Merge** from a theme's context menu/Inspector runs pre-import checks and preserves your last **3 local safety backups**.
- **Custom Copy Templates (`Settings → Data → Advanced`)**: Customize copy format (`{content} [@](<{link}>)` default, supporting `{content}/{link}/{title}/{type}` and `kinex://` links), batch separators, headings, and numbering.

### Data History (7-Tier Retention & Selective Restore)

![Data History dialog displaying tiered snapshots, search, filters, and Storage & Maintenance](assets/en/p12-data-history.webp)

*Open **Data History** from the header tray. Compacted automatically across 7 tiers within a `2 GiB` default budget: **`12×5m / 12×30m / 24×1h / 30×1d / 12×1wk / 24×1mo / 10×1yr`**.*

- **Protected Checkpoints, Pre-Upgrade Auto-Protection & Selective Restore**:
  - Manual backups (press `Ctrl+Enter` to save version notes; in-progress manual backups can be cancelled anytime), starred checkpoints, and 30-day pre-restore protection points stay protected from routine thinning. Search with `&` / `|` / `-`, verify integrity, inspect net diffs, choose **Keep Newer Flashcards vs. Rollback**, **Restore Missing Annotations Only**, or save an independent copy; after restoring, a **Pending Verification** banner lets you jump back to the pre-restore point or dismiss once verified;
  - Use **Select Versions** for batch deletion (click **Select Auto Versions** to select only unstarred auto snapshots safely), and **Storage & Maintenance** to tune the storage budget or manage history trash and independent copies;
  - **Pre-Upgrade Auto-Protection**: Before in-app updates, manual overwrite upgrades, or schema migrations, KineX automatically saves a version-tagged, deduplicated **Pre-upgrade backup** (without duplicating large media). It auto-cleans after **14 days** by default—configurable under **Settings → Data → Advanced → Version history** (`7 / 14 / 30 days` or off)—and starring any point in **Data History → Protected** keeps it forever.

<div class="gd-callout info">
  <strong>Safest Way to Upgrade</strong>
  <span>① <strong>For regular updates, install directly over the app or use in-app updates—never uninstall first</strong> (KineX auto-creates a 14-day pre-upgrade restore point and prevents older builds from overwriting newer formats); ② <strong>On desktop</strong>, bind a local Workspace Folder (outside real-time cloud drives) or enable sync so your library stays independent of the app binary; ③ <strong>On phones & tablets</strong>, uninstalling clears private storage—always export a <code>.zip</code> archive or sync before uninstalling or downgrading; ④ Android debug builds stay isolated from release data.</span>
</div>

![Settings -> Data tab for full-library archive export and maintenance](assets/en/p12-settings-data.webp)

*Use **Settings → Data** to export/import `.zip` full-workspace archives, inspect the 7-bucket storage breakdown, or clean unreferenced data.*
