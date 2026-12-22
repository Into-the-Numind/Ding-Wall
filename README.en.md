# Ding Wall · 钉一钉

**A cut-paper shared wall for small teams — as a DeepSeek Harness panel plugin.**

The page is now two rows: the to-do matrix (wide) beside the booking calendar (narrow), then ideas and the anonymous mailbox split exactly in half; team pulse runs full-width below. Cream paper, visible fibre and torn edges; Chillax rounded type and pressed card-stock controls. Pear for actions, blue for links, one coral moment, mint for growth. Ideas, to-dos, anonymous notes and bookings share the same workbench, synced in real time.

The plugin connects to the team wall by default: enter the team access code once on first open. You can switch back to a local-only wall if you prefer.

**English** · [简体中文](README.md) · [Install with an agent](#install-with-an-agent) · [Manual install](#manual-install) · [Screenshots](#screenshots) · [Features](#features)

![Ding Wall panel](screenshots/panel-wide.png)

## Install with an agent

If you'd like an agent to install it, send the one-liner below to an AI agent that can work on your computer — DeepSeek Harness, Claude Code, Codex, or any agent with shell/file access:

### One-line install

> Install the DeepSeek Harness plugin at **https://github.com/Into-the-Numind/Ding-Wall** — clone it, add it as a local plugin bundle, tell me to fully restart DeepSeek Harness, then remind me to enter the team access code in the panel.

### What “done” looks like

- `dsh-ding-wall` appears as an installed plugin bundle and is enabled;
- after a **full app restart**, the sidebar shows a red pin **钉一钉**;
- on first open the panel asks for a **team access code**; after connecting, the footer shows “Shared wall”;
- after that, the first visit asks you to claim a team card and the team content appears;
- prefer a local wall? Set `serverUrl` to empty (see [Local-only wall](#local-only-wall-optional)).

> If the plugin manager in your DSH build cannot install a local directory, install it the same way you install any other local plugin bundle and point it at the cloned folder. If the icon does not appear, make sure you fully restarted Harness, not just reloaded the window.

## Screenshots

| Wall: to-dos + booking calendar in row 1 | Row 2: ideas + anonymous mailbox in equal halves |
| --- | --- |
| ![Wall](screenshots/panel-wide.png) | ![Row 2](screenshots/ideas-echo-row.png) |

| Morning paper |
| --- |
| ![Morning paper](screenshots/morning-mode.png) |

| Composer | Claim a card |
| --- | --- |
| ![Composer](screenshots/composer.png) | ![Identity](screenshots/identity.png) |

| Note detail | Letter detail |
| --- | --- |
| ![Note detail](screenshots/note-detail.png) | ![Letter detail](screenshots/letter-detail.png) |

| Idea edit (3× height) | To-do edit (3× height) |
| --- | --- |
| ![Idea edit](screenshots/edit-idea.png) | ![To-do edit](screenshots/edit-todo.png) |

| My to-do matrix | Another member's matrix |
| --- | --- |
| ![To-do matrix](screenshots/todo-matrix.png) | ![Member matrix](screenshots/todo-matrix-person.png) |

| Dragging a to-do item to another quadrant | Adding in a quadrant |
| --- | --- |
| ![Quadrant drop target](screenshots/todo-drag.png) | ![Quadrant picker](screenshots/todo-quadrant-composer.png) |

| Hidden list | Editing an item (quadrant too) |
| --- | --- |
| ![Hidden list](screenshots/todo-hidden.png) | ![Edit to-do](screenshots/todo-edit.png) |

| Team pulse | Booking calendar |
| --- | --- |
| ![Team pulse](screenshots/team-pulse.png) | ![Booking calendar](screenshots/booking-calendar.png) |

| Booking form | Narrow panel |
| --- | --- |
| ![Booking form](screenshots/booking-form.png) | ![Narrow panel](screenshots/panel-narrow.png) |

| To-do context menu at the pointer |
| --- |
| ![To-do context menu](screenshots/todo-menu.png) |


## Features

- **Avatars** — 50 new playful faces (animals, food, nature, objects and expressions) join the original 12 for 62 choices; the identity card scrolls on short windows.
- **Booking calendar** — a Monday-first month grid to the right of the to-do matrix, with conflict warnings, 30-minute time dropdowns and 2,000-character bookings.
- **Ideas as index cards** — one click to put a thought on the desk; click any note to open a larger detail card for full reading, reactions, pinning, editing or removal.
- **To-do matrix** — urgency on the horizontal axis and importance on the vertical. **Every member has their own independent matrix**, switched with member cards at the top (your own board always opens by default with a Me badge; reloading or changing the local identity returns to it). The four quadrants scroll independently; on your own matrix each quadrant has its own ＋ to add a to-do there, and the composer and edit mode also let you pick a quadrant.
- **To-dos are individual items — no more to-do cards**: each quadrant is a list that grows downward, one to-do per row. **Drag any item directly to another quadrant**; the target lights up and shows “Drop into this quadrant”. Tap the status circle to cycle Not started / In progress / Done; hover to edit (text and quadrant) or delete; right-click to tuck an item into the Hidden list and bring it back from the toggle at the top of the to-do area. Sort order is local; the hidden list syncs through the wall via `⟦DW-HIDE/1⟧`. Pasting multiple lines in the composer splits them into separate to-dos.
- **Legacy migration** — upgrading to 0.8.0 splits old multi-line to-do cards into individual to-dos, keeping author, per-line statuses, quadrant and the hidden list; the old card’s fire reaction goes to its first item. The server migrates and backs up the data once on startup.
- **Anonymous mailbox** — opinions are posted without an author; the server does not store who wrote them. Click a letter to open its detail sheet, then like or delete it (team moderation; still no author stored).
- **Real-time team pulse** — presence, activity bars and a hand-drawn weekly rhythm.
- **Morning paper** — a broadsheet view for stand-ups, refreshed daily.
- **HUM visual system** — cream paper with grain and fibre, torn edges, Chillax rounded type, card-stock controls; pear for actions, blue for links, one coral moment, mint for growth. Chillax 500/600 (Fontshare) is embedded; no external font requests.
- **Bookings share the wall data** — they are stored as `⟦DW-BOOK/1⟧`-tagged records and filtered out of the ideas board; the shared wall service needs no changes. The web version does not show the calendar yet, but filters the tagged records so they never appear as raw notes.
- **Draggable top bar** — in the desktop app, hold the empty part of the plugin header to move the window; header controls stay clickable.
- **2,000-character limit** — ideas, to-dos and anonymous notes all allow 2,000 characters, with a live counter in the composer and both editors.
- **Team wall by default** — installation connects to the team wall; enter the access code once and it stays on this machine. A local-only wall is still available.
- **Bilingual UI** — 简体中文 / English, following the Harness locale.

## Requirements & compatibility

- DeepSeek Harness Desktop with the Web UI. Built and tested against the **DSH 0.2.1** series (November 2026).
- The plugin uses Harness client slot APIs (`sidebar.panellist`, main panel, locale, layout); these APIs are not frozen, so a future DSH major version may need small adjustments.
- No build step and no runtime npm dependencies: the client is a prebuilt ESM bundle, the host uses Node built-ins only.
- macOS / Windows / Linux wherever Harness Desktop runs.

## Manual install

1. Clone the repo somewhere permanent:

   ```bash
   git clone https://github.com/Into-the-Numind/Ding-Wall.git ~/dsh-plugins/dsh-ding-wall
   ```

   Windows (PowerShell):
   ```powershell
   git clone https://github.com/Into-the-Numind/Ding-Wall.git "$env:USERPROFILE\dsh-plugins\dsh-ding-wall"
   ```

2. In DeepSeek Harness, open **Plugins → Add plugin → local directory** and select the cloned folder (the one containing `package.json`). Enable the plugin.

3. **Fully quit and restart DeepSeek Harness.** (Host-side plugin code is loaded at startup; a page refresh only reloads the UI.)

4. Click the red pin **钉一钉** in the sidebar. On first open, enter the team access code, then claim your team card.

### Update

```bash
cd ~/dsh-plugins/dsh-ding-wall
git pull
```

Then fully restart Harness. If the panel still says “Local wall” after updating, reinstall this folder in Plugin Manager (so the new bundle defaults apply) or check whether your profile patch overrides `serverUrl`.

### Uninstall

Remove the plugin in Plugin Manager. Your wall data stays in `$DSH_HOME/ding-wall/`; delete that folder if you want a clean slate. (On macOS, `$DSH_HOME` is usually `~/.dsh`.)

## Data, privacy & network

- **Team wall by default:** wall data lives on the team's self-hosted shared service; team members share one wall.
- **Access code stays local:** after the first connection it is stored in `$DSH_HOME/ding-wall/connection.json` (mode 600), never sent to the browser and never committed to this repo.
- **Anonymous opinions:** no author ID is persisted for mailbox entries.
- **No telemetry or analytics;** the update check reads the public version from GitHub and sends no personal data.
- The host plugin runs with your user permissions — like any Harness plugin, read the source before installing if you need to.
- In local-only mode (`serverUrl` empty), data stays in `$DSH_HOME/ding-wall/wall.json` on this machine.

## Update the plugin

From v0.2.4, the panel checks for a newer version automatically and shows a small “New version · x.y.z” strip with an **Update** button.

- If only the client bundle changed, the panel reloads automatically after updating;
- If host code or the bundle patch changed, it asks you to **fully quit and restart DeepSeek Harness**;
- Auto-update requires the **git clone installation** described above; zip installs fall back to a manual download link from GitHub Releases;
- The check only reads the public `package.json` version from GitHub and sends no personal data.

> Users still on v0.2.3 or older do not have this button yet: run `git pull` once and restart Harness to get v0.2.4, then future updates appear in the panel.

## Team wall (default) and local-only mode

The plugin points at the team wall (`https://139.155.129.13`) by default. On first open, enter the team access code once — it is stored only on this machine (`$DSH_HOME/ding-wall/connection.json`, mode 600), never in the repo or the browser.

### Local-only wall (optional)

To use the wall on this computer only, without the team service, set `serverUrl` to empty in your profile patch:

```yaml
- id: ding-wall
  name: dsh-ding-wall
  config:
    serverUrl: ""
```

Data then lives in `$DSH_HOME/ding-wall/wall.json` and no network requests are made.

### Point at another wall service (advanced)

The wall server itself is not included in this repository; the plugin speaks a small JSON + SSE API. To use a self-hosted wall, override `serverUrl` / `serverToken` (and `serverCa` for self-signed deployments):

```yaml
- id: ding-wall
  name: dsh-ding-wall
  config:
    serverUrl: "https://your-wall.example.com"
    serverToken: "your-team-access-code"
    # serverCa: |
    #   -----BEGIN CERTIFICATE-----
    #   ...
    #   -----END CERTIFICATE-----
```

Teammates joining the default team wall only need to install/update the plugin, fully restart Harness, and enter the access code in the panel — no manual config editing.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl`/`⌘` + `Enter` | Submit the open composer |
| `Esc` | Close composer / modal |

## Development

```bash
npm test
# or: node --test test/host.test.mjs test/client.test.mjs
```

No dependencies to install — tests run on plain Node.js 20+.

| Path | What it is |
| --- | --- |
| `package.json` | DSH bundle manifest (`dsh.bundle` + `dsh.client`) |
| `cordis.patch.yml` | Bundle patch: sidebar panel + main panel entries |
| `lib/index.js` | Host plugin: local store, shared-mode proxy, `/api/ding-wall/*` routes |
| `lib/store.js`, `lib/api.js`, `lib/sse.js` | Local API, atomic JSON persistence, SSE hub |
| `lib/proxy.js` | Shared-mode reverse proxy (including SSE, token and CA pinning) |
| `client.js` | Prebuilt client bundle: React panel, CSS, zh/en dictionaries |
| `test/` | Host and client contract tests |

## License

[MIT](LICENSE) © Into the Numind
