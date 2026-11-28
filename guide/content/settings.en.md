# Account, Settings, Shortcuts & FAQ

Manage your account and activation codes, feedback & feature roadmap, version updates, 14 settings tabs, Developer Diagnostics, touch gestures, shortcuts, and FAQ.

<a id="account"></a>
## 1. Account & Activation Codes

<video controls preload="none" playsinline poster="assets/en/v07-account.webp">
  <source src="assets/en/v07-account-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"'>
  <source src="assets/en/v07-account-h264.mp4" type="video/mp4">
</video>

*Passwordless email verification and cross-device slot management.*

![Settings -> Account pane showing sign-in, activation code redemption, and linked devices](assets/en/p18-account.webp)

*Sign in under **Settings → Account** to activate beta entitlements and KineX Cloud Sync. Offline workspaces, WebDAV, LAN Sync, BYOK models, and local MCP also work cleanly without cloud sign-in.*

<a id="feedback"></a>
## 2. Feedback & Public Roadmap

![Feedback dialog for submitting diagnostics and issue reports](assets/en/p19-feedback.webp)

*Submit bug reports directly from **Settings → Feedback** with optional redacted diagnostic context.*

![Feature suggestions and public product roadmap inside KineX](assets/en/p19-roadmap.webp)

*Upvote community suggestions and track upcoming milestones in real time.*

<a id="updates"></a>
## 3. Version Info & Automatic Updates

![Settings -> General tab showing language switcher, simultaneous boards limit, and app version](assets/en/p20-version.webp)

*Desktop builds check periodically for updates and let you configure interface language and simultaneous whiteboard limits (`2–4`).*

<a id="settings"></a>
## 4. All 14 Settings Panes & Developer Diagnostics

Open **Settings (`Ctrl+,`)** to configure **General, Reading, Read-Aloud, Appearance, Shortcuts, Pen, Touch Gestures, Search Index, AI & Agent, Plugins & Extensions, Sync, Data, Account, and Feedback**.

### Plugin Quickstart & Developer Diagnostics (`0.1.0-beta.8`)

![Settings -> General -> Developer & Diagnostics showing toggle and redacted diagnostic export](assets/en/p27-developer-diagnostics.webp)

*Expand **Developer & Diagnostics** (off by default) at the bottom of **Settings → General**:*

- **Developer Mode Toggle**: Enables desktop DevTools (`F12` / `Ctrl+Shift+I` on Windows, `Cmd+Option+I` on macOS); mobile and web platforms expose one-click inspection inside the pane.
- **One-Click Redacted Diagnostic Reports**: Automatically strips API keys, bearer tokens, auth headers, URL credentials, and OS usernames before exporting or copying logs.

<div class="gd-signpost">
  <div>
    <small>PLUGINS & API · DEVELOPERS</small>
    <strong>Looking for <code>.kxplugin</code> installation, Plugin API v1.1, or Local MCP docs?</strong>
    <p>Visit the Developers Hub to install official example plugins or connect Claude Desktop / Cursor / Codex via MCP.</p>
  </div>
  <a class="gd-btn" href="../../developers/">Open Plugins & API Docs →</a>
</div>

<a id="gestures"></a>
## 5. Touch Gestures & Stylus Barrel Mapping

![Settings -> Touch Gestures configuration](assets/en/p21-gestures.webp)

*In **Settings → Touch Gestures**, customize whiteboard pan mode (**two-finger pan / one-finger marquee** vs. **one-finger pan**), multi-finger tap mode (**repeated two-finger undo** vs. **separate two/three-finger shortcuts**), **Top Strip Horizontal Swipe**, **Left-Edge Swipe**, Android **Volume-Key Paging**, gesture feedback pills, and stylus barrel-button mapping. See [Overview → Phone & Tablet Exclusive Controls & Gestures](../#en-mobile).*

<a id="shortcuts"></a>
## 6. Keyboard Shortcuts Reference

| Context | Shortcut | Action |
| :--- | :--- | :--- |
| **Global / View** | `Ctrl + ,` / `Ctrl + F` | Open Settings / Global Search |
| **Global / View** | `Alt + 1` / `Alt + 2` / `Alt + 3` / `Alt + Q` | 100% Reader / Split / 100% Board / Switch to Other Area (`Alt+\` flips axis) |
| **Whiteboard** | `L` / `Alt + Shift + G` | Start/exit **Quick Hand-Drawn Link** / Toggle **Smart Alignment Guides** |
| **Whiteboard** | `Shift + 1` / `Shift + 2` / `Ctrl + G` | Fit All ↔ Preset Zoom / Fit Selection / Group Selected Cards |
| **Canvas Tools** | `T` / `A` / `B` / `H` / `E` / `R` / `M` | Text Select / Auto Excerpt / Pen / Highlighter / Eraser / Rectangle / Select |
| **Flashcards** | `Space` / `1–4` | Reveal answer / Grade Again, Hard, Good, Easy |
| **Developer Mode** | `F12` (`Ctrl+Shift+I`) | Toggle Desktop DevTools (when enabled) |

<a id="faq"></a>
## 7. Frequently Asked Questions (FAQ)

- **Can I use core reading, whiteboards, flashcards, LAN transfer, BYOK, and local MCP without signing in?**
  Yes. Local libraries, WebDAV, LAN sync, self-hosted `kinex-sync`, BYOK keys, and loopback MCP operate fully locally without mandatory cloud sign-in.
- **Can an external MCP client leak my unrevealed quiz answers or API keys?**
  No. Unrevealed quiz keys live inside encrypted `.kxa` vaults and API credentials live inside the OS Keychain—neither is exposed over MCP.
- **How do I migrate an entire library to a new laptop or tablet?**
  Use zero-config LAN Sync on the same Wi-Fi, export a full `.kinex` archive under **Settings → Data**, or sync via KineX Cloud / WebDAV.
