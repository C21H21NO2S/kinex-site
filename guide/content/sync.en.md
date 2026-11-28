# Workspace, Sync & Backup Recovery

Mount desktop workspace folders with readable JSON mirrors, configure zero-knowledge E2EE cloud sync or WebDAV, self-host with Docker, and restore confidently from incremental Data History.

<a id="workspace-sync"></a>
## 1. Desktop Workspace Folders & Readable JSON Mirrors

On Windows and macOS, KineX can mirror your study repository to any chosen local folder:

- **Readable Mirror Files**: Whiteboard graphs, notes, and AI Study artifacts automatically mirror alongside your database so you can track diffs with Git or back up plain JSON cleanly.
- **Multi-Library Switching**: Create isolated workspaces for school, research, and personal reading without mixing sync state.

<a id="sync"></a>
## 2. E2EE Cloud Sync, S3/WebDAV & Zero-Config LAN Sync

<video controls preload="none" playsinline poster="assets/en/v06-realtime-sync.webp">
  <source src="assets/en/v06-realtime-sync-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v06-realtime-sync-h264.mp4" type="video/mp4">
</video>

*Synchronize boards, reading positions, AI Chat threads, and FSRS review schedules continuously across desktop, tablet, and phone.*

![Sync settings pane showing KineX Cloud Sync, S3, and WebDAV options](assets/en/p16-sync-settings.webp)

*Choose KineX Sync, S3, or WebDAV under **Settings → Sync** and protect payloads locally with your E2EE passphrase.*

| Mode | Best For |
| :--- | :--- |
| **KineX Real-Time Cloud Sync** | Instant SSE + Yjs delta sync across 6 encrypted domains (themes, boards, materials, flashcards, AI Study/Chat + `.kxa`). |
| **S3 / WebDAV** | Connect your own S3-compatible bucket or WebDAV host such as InfiniCLOUD (note: Nutstore WebDAV is unsupported). |
| **Zero-Config LAN Sync** | Transfer large course videos and incremental deltas directly over local Wi-Fi at full router speed without internet bandwidth. |

![Library Sync Center comparing local and remote theme domains](assets/en/p11-sync-center.webp)

*Open **Library Sync** from the header tray to verify sync status per theme or force a manual check.*

<a id="self-hosted-sync"></a>
## 3. Self-Hosted Sync Server (`kinex-sync`)

Run your own private backend using the open-source [`kinex-sync`](https://github.com/Goffin22/kinex-sync) Docker image (built on PocketBase v0.40.5):

1. Start the `kinex-sync` container with a persistent volume behind your HTTPS reverse proxy;
2. Select **KineX / Self-Hosted Server** under **Settings → Sync** and enter your server URL (e.g. `https://sync.example.com`);
3. Sign in on each device using the same **end-to-end encryption passphrase** so the server stores only ciphertext.

<a id="backup"></a>
## 4. Incremental Data History & Archive Backups

![Data History dialog displaying tiered snapshots, search, filters, and Storage & Maintenance](assets/en/p12-data-history.webp)

*Click **Data History** in the header bar or tray to inspect automatically compacted incremental snapshots.*

- **Instant Manual Checkpoints**: Take a named snapshot before major refactors, search snapshots by date or note, and restore with built-in verification prompts;
- **Storage & Maintenance**: Review total incremental footprint in one view and prune older tiers safely.

![Settings -> Data tab for full-library archive export and maintenance](assets/en/p12-settings-data.webp)

*Export or import full `.kinex` library archives under **Settings → Data** for offline cold storage or device migration.*
