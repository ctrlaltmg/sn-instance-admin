# Instance Administrator Utilities

**Technical names everywhere, the current scope and update set always in view, and a keyboard-driven command palette for ServiceNow administrators and developers.**

![The command palette on an incident form](docs/screenshots/palette.png)

A scoped application, built with the [ServiceNow SDK](https://github.com/servicenow/sdk) (Fluent). Free and open source under the [MIT license](LICENSE). Not affiliated with or endorsed by ServiceNow.

| | |
|---|---|
| **Version** | 0.1.0 (beta): try it on sub-production instances first; see [Known limits](#known-limits) |
| **Scope** | `x_<your vendor prefix>_iau`: the installer takes the prefix of the instance |
| **Tested on** | ServiceNow Brazil on a personal developer instance: Next Experience, Classic UI, Service Operations Workspace, Service Portal and Employee Center ([TESTING.md](TESTING.md)) |
| **Install** | `npm run setup`, or one update set batch: [INSTALL.md](INSTALL.md) |
| **Tests** | 30 ATF tests covering every feature, plus offline tests of the build and the installer |

## Quick start

```bash
git clone https://github.com/ctrlaltmg/sn-instance-admin.git && cd sn-instance-admin
```

```bash
npm install
```

```bash
npm run setup
```

Then open any page in the instance and press `Option/Alt + K` (or `Ctrl + /`). `Ctrl + ;` opens your settings.

## Highlights

- **162 commands** that know the page you are on: `dict`, `acl`, `xml`, `versions`, `diff`, `access` work on the open form or list.
- **Technical names** on Classic UI forms and lists, Workspace forms and lists, and portal forms and catalog items, added while the page loads so nothing shifts.
- **Scope and update set in the header**, one click to switch, with an amber dot on a Default update set.
- **Admin tools**: sys_id lookup, code search, fill a form with test data, add to update set, compare versions, impersonation and a logged script runner.
- **Your own settings**: every option is a personal preference, set in the palette's settings; copy them to another instance in one paste.
- **Polished**: follows the instance theme (or light, dark, system), Apple-style motion that respects *reduce motion*, works with any keyboard layout.

## Screenshots

| | |
|---|---|
| ![Technical names on a classic form](docs/screenshots/form-names.png) **Technical names on a form.** Field names as small pills, choice values next to their labels. | ![Field details](docs/screenshots/field-details.png) **Field details.** Double-click a label: type, value, dictionary, client scripts and UI policies. |
| ![Technical names on a list](docs/screenshots/list-names.png) **Lists.** Column names and table links. | ![Workspace](docs/screenshots/workspace.png) **Workspaces.** Field names as the same pills on Workspace forms and lists, and the palette. |
| ![Header](docs/screenshots/header.png) **Header.** Your instance label, and the update set switcher that opens from the header. | ![Access check](docs/screenshots/access.png) **Access check.** Which ACLs decide whether a user can read or write. |
| ![Portal](docs/screenshots/portal.png) **Portals.** Variable names as pills on Employee Center catalog items. | ![Settings](docs/screenshots/settings.png) **Settings.** Grouped in tabs that always fit the window; every switch is your own (`Ctrl + ;`), and you can copy them to other instances. |
| ![Compare versions](docs/screenshots/diff.png) **Compare versions.** A record against its versions, field by field. | ![Documentation](docs/screenshots/docs.png) **Documentation in the instance.** With a live demo and a Setup check. |

---

## Features

### Technical names

| Where | Example |
|---|---|
| Classic form labels | Short description `short_description` (the name as a small pill) |
| Choice options | `2 - High \| 2` |
| Classic list columns and titles | Number `number`, Incidents `incident ↗` (pills) |
| Workspace form fields, drop-downs included | Caller `caller_id` (pill) |
| Workspace choices | `New \| 1` |
| Workspace list columns | Number `number` (pill) |
| Portal forms and catalog items (Service Portal, Employee Center) | Topic `topic`, Edit Ownership Group `edit_group` (pills) |

- Names are added while the page loads, so labels do not change after the page is shown.
- Field names are the same small pills everywhere: Classic UI, Workspaces and portals. The label text itself is not changed. Choice values follow after ` | ` in the option text, because a drop-down option cannot hold a pill.
- Double-click a label (Classic UI, Workspace or portal) for field details: type, reference, value, mandatory, dictionary entry or variable definition, and links.
- On portals, an optional link to the widget editor shows at the corner of the widget under the pointer (setting *Widget links in portals*, off by default). It is drawn over the page and never changes its layout.
- `tn` hides or shows them on the current page without a reload.

### Scope and update set in the header

The current application scope and update set sit right of the search field in the Next Experience header, in place of the globe button. Click either one to switch. A Default update set is marked with an amber dot. The display refreshes as soon as you switch.

### Command palette

- 162 built-in commands: lists, dictionary, scripts, update sets, logs, integrations, CMDB, platform tools, form, list and debug tools.
- Commands use the page you are on: `dict`, `acl`, `xml`, `versions` work on the open form or list. The palette lists the commands that work on that page first; the others are greyed out below a divider and say what they need.
- Tools: fill the empty mandatory fields of a classic form, a Workspace form or a portal catalog item with test data (without saving or submitting); copy sys_id, link, table, query or a GlideRecord snippet; find the record a sys_id belongs to; code search; switch update set or scope; impersonate; a background-script runner that logs every run.
- Field details also list the client scripts and UI policies that act on the field, each with a pencil pill to open it.
- `perf` shows the app's own work on the page (time per job, requests). Every repeated job has a 16 ms budget and slows down while it is over it; the ATF suite checks heavy forms and lists of the largest tables.
- Form tools on classic forms: show hidden fields, make read-only fields editable, turn mandatory off (until the form reloads), and every field's value in one panel.
- List tools: copy the sys_ids of the selected rows, open a list with a sys_id column, count the records of a filter.
- Record details (`rec.info`) and the platform's session debug (`debug.br`, `debug.sql`, `debug.security`, `debug.log`, `debug.all`, `debug.off`).
- Access check (`access`): which ACLs and query business rules decide whether a user can read or change a table, record or field, and how each one fares for that user.
- Add to update set (`us.add`): the current record or the selected list rows, into the current update set.
- Compare versions (`diff`): a configuration record against each of its versions, field by field.
- An instance label (PROD, TEST, DEV) in a colored badge and in front of every tab title, each user's own setting (text and color).
- Commands open in a new tab; `Shift + Enter` opens them in the current tab.
- Team commands (system property) and personal commands (user preference), as validated JSON.
- Works on classic pages, in Workspaces and in portals (Service Portal, Employee Center) once an admin has run **Load in portals** in the Setup check.

### Keyboard

| Keys | Opens |
|---|---|
| `Ctrl`, `Cmd` or `Option` + `/` | The palette (default). Where `/` is `Shift + 7`, press `Ctrl + Shift + 7`. |
| `Option/Alt + K` | The palette, on every keyboard layout and browser |
| `Ctrl/Cmd + K` | The palette, if you choose it as your shortcut |
| Your own keys | The palette, after **Record keys** in the settings (matched by key position, so any layout works) |
| `Ctrl + ;` (with `Shift` if your keyboard needs it) or `Option/Alt + Shift + K` | Settings |

Safari keeps `Cmd + /` for itself; use `Ctrl` or `Option` there.

### Personal settings

Each user decides what they see (all stored as user preferences named `iau.*`, changed in the settings, never by hand). One master switch turns the whole app on or off; with it on, the palette is always available, in the Classic UI and in Workspaces.

| Setting | Default |
|---|---|
| **Instance Administrator Utilities** (master switch). Off: the standard ServiceNow experience, with the globe button back | On |
| Technical names in the Classic UI | Off |
| Technical names in Workspaces | Off |
| Technical names in portals | Off |
| Scope and update set in the header | Off |
| Links to UI actions: a small pencil pill next to form and list buttons, related links and Workspace action buttons (click: open the action; Shift + click: debug its script) | Off |
| Instance label (when you have set one) | On |
| Commands for every page. Off: the palette lists only the commands that work on the page you are on (form commands on forms, list commands on lists, plus the ones that work anywhere) | Off |
| Colors: instance theme, follow the system, light or dark | Instance theme |
| Palette shortcut: `/`, `Ctrl/Cmd + K`, `Option/Alt + K` only, or keys you record | `/` |

The settings open at any time with `Ctrl + ;` or `Option/Alt + Shift + K`, even with the master switch off. They are grouped in three tabs, like ServiceNow's own Preferences: **General** (master switch, commands for every page, privacy mode, colors, palette shortcut), **Technical names** (Classic UI, Workspaces, portals, UI action links, widget links) and **Header and label** (scope and update set, instance label, its text and color). The dialog always fits the window, only the open tab scrolls, and it reopens on the tab you used last. `:export` copies your settings and custom commands; `:import` pastes them on another instance, after checking every value.

### Documentation in the instance

**Instance Administrator Utilities > Documentation** has the full guide, a live palette demo, every command, and a **Setup check** that installs the loader and turns the settings on. The same guide is in [`docs/index.html`](docs/index.html).

---

## Install

### With the installer (recommended)

You need Node.js 20 or later and an admin login on the instance.

```bash
git clone https://github.com/ctrlaltmg/sn-instance-admin.git && cd sn-instance-admin
```

```bash
npm install
```

```bash
npm run setup
```

`npm run setup` signs in with the ServiceNow SDK (the SDK asks for your password and stores it encrypted; setup never sees it), then:

1. checks the instance: admin role, vendor prefix, earlier installs, ATF;
2. uses the scope `x_<your vendor prefix>_iau`, the instance's own prefix (on an instance that already has it, this is an upgrade);
3. builds the app for that scope and installs it;
4. creates or updates the global loader (it asks first);
5. optionally loads the palette in your portals;
6. checks the install and runs the ATF suite.

`npm run setup -- --dry-run` shows what it would do and changes nothing. `npm run setup -- --help` lists every option.

### Without the SDK

Download the files from the [latest release](https://github.com/ctrlaltmg/sn-instance-admin/releases/latest). Open `retarget.html` in a browser and enter your vendor prefix: it re-targets the update set files to `x_<prefix>_iau` without uploading anything. Import the batch file it gives you on the instance (**System Update Sets > Retrieved Update Sets > Import Update Set from XML**), then **Preview Update Set Batch** and **Commit Update Set Batch**. The files as they are install as `x_<prefix>_iau`, the scope the app was built with.

Step-by-step instructions, upgrades, removal and troubleshooting: [INSTALL.md](INSTALL.md).

### Which scope

The app always takes the vendor prefix of the instance it is installed on: `x_<prefix>_iau`. That is ServiceNow's practice for scoped apps, and every instance of a company shares the prefix, so dev, test and prod get the same app with the same ids, and every new version upgrades it. The SDK's installer also refuses an app with another prefix. With the XML files, use `retarget.html` from the release with your prefix for every release. An older copy under another prefix is not upgraded: remove it after installing.

---

## Access and security

| Role | Grants |
|---|---|
| `x_<prefix>_iau.user` | Technical names, the palette and every tool except the two below. Admins have it implicitly. |
| `x_<prefix>_iau.power` | Includes `.user`, plus impersonation and the background-script runner |

- Every check is repeated on the server: the app's REST API refuses callers without the role.
- Impersonation, the script runner, cache flush and logout ask for confirmation first.
- Every script-runner run is written to the system log (warning, source `x_<prefix>_iau`) before it runs.
- No custom tables. Output is written with `textContent`; custom command URLs must be relative paths on the instance.

See [SECURITY.md](SECURITY.md) for how to report a problem.

---

## How it works

| Part | Scope | Purpose |
|---|---|---|
| `iau_loader` (Global UI Script) | Global | Loads the palette on every classic page. ServiceNow only allows Global UI Scripts in the global scope, so it ships next to the app. |
| `x_<prefix>_iau_UpdateSets` (Global Script Include) | Global | Adds records to the current update set for `us.add`. ServiceNow allows its update set API (`GlideUpdateManager2`) only in the global scope. Checks admin and the power role itself. |
| `x_<prefix>_iau.iau_command_palette` (UI Script) | App | Technical names, the palette and the tools |
| `IAUService` (Script Include) and the Scripted REST API `/api/x_<prefix>_iau/iau` | App | Configuration, command validation, sys_id lookup, script-run audit, cache key |
| Documentation UI Page `x_<prefix>_iau_docs.do` and `iau_docs_content` UI Script | App | The guide inside the instance |
| Roles, 3 system properties, menu and modules, ATF suite | App | |

Workspaces do not load Global UI Scripts. The Next Experience shell is a single-page app, though: when a classic page opens inside it, the palette loads itself once into the shell's top window, and keeps running when you open a Workspace in the same tab. Workspace links you open in a new tab from a page where the app runs (Cmd/Ctrl-click, middle-click, links that open a new tab) go through the launcher page on their own, so they also have the app. You need nothing else for those.

Only a Workspace that is the first page of a tab without passing through such a page (an address typed or pasted in the browser, a browser bookmark, a link in an email) starts without the app. ServiceNow loads no UI Scripts in Workspaces and gives apps no hook to run in them. There, any of these loads it: open a classic page in that tab once; open the launcher link `/x_<prefix>_iau_open.do?target=/now/sow/home` instead (command `ws.link` copies one for the page you are on); or use the bookmarklet on the documentation page. None of them is required for normal use.

The same goes for **Home** right after you sign in: Home is a Next Experience page, so the palette keys do nothing there until a classic page (a list or a form) has opened in that tab. To have the palette from the first page, start your session from the launcher link `/x_<prefix>_iau_open.do?target=/now/nav/ui/home` (for example as your instance bookmark: signing in brings you back to it).

---

## Repository layout

The source uses a neutral build scope, `x_iau_app`, that no instance installs as it is: `npm run setup` builds a copy for your instance's prefix. In the table, `x_<prefix>_iau` stands for the scope on your instance.

| Path | What it is | In the instance |
|---|---|---|
| `src/fluent/*.now.ts` | The app's records in [Fluent](https://github.com/servicenow/sdk): roles, properties, menu, UI Scripts, UI Pages, ACLs, Script Include, REST API | The app's records |
| `src/fluent/generated/` | `tests.now.ts` (the ATF suite, generated from `atf/tests.js`) and `keys.ts` (every record's sys_id) | ATF suite, record ids |
| `src/client/iau_command_palette.js` | The palette, technical names and tools | UI Script `x_<prefix>_iau.iau_command_palette` |
| `src/client/iau_docs_content.js` | The documentation bundle (generated) | UI Script `x_<prefix>_iau.iau_docs_content` |
| `src/global/iau_loader.js` | The loader (global, so not part of the app) | Global UI Script `iau_loader` |
| `src/global/iau_update_sets.js` | The update set helper (global, so not part of the app) | Global Script Include `x_<prefix>_iau_UpdateSets` |
| `src/server/IAUService.js` | Server logic, also called by the docs page and the ATF suite | Script Include `x_<prefix>_iau.IAUService` |
| `src/server/modules/rest.js` | The REST handlers, as SDK server modules: `/config`, `/version`, `/sysid/{sys_id}`, `/access`, `/script_runs`, `/update_set_records` | Scripted REST API `/api/x_<prefix>_iau/iau`, protected by a REST ACL |
| `atf/tests.js` | The ATF tests, written here | ATF suite *Instance Administrator Utilities* |
| `docs/` | Documentation sources and the built `index.html` | UI Page `x_<prefix>_iau_docs.do` |
| `tools/` | Build, release, re-target and the installer (`tools/installer/`) | |
| `test/` | Offline tests of the tools and the installer | |
| `release/` | Built by `npm run release`, not committed: update set XML files, the SDK package and `retarget.html`, attached to each [GitHub release](https://github.com/ctrlaltmg/sn-instance-admin/releases) | |
| `now.config.json` | The app: scope, sys_id, name | `sys_app` |

---

## Development

Requires Node.js 20 or later.

```bash
npm install
```

```bash
npm run build
```

```bash
npm run check
```

```bash
npm test
```

| Command | Does |
|---|---|
| `npm run build` | Writes the version from `package.json` everywhere, removes template literals from the palette, rebuilds the docs and the Fluent tests, then `now-sdk build` |
| `npm run check` | Syntax and platform-rule checks of the scripts (below) |
| `npm test` | Offline tests: re-targeting, the installer's decisions and its whole flow against a simulated instance |
| `npm run setup` | Installs or upgrades on an instance (above) |
| `npm run release` | Builds and writes `release/` |
| `npm run retarget -- x_acme_iau` | Builds a copy under another scope in `.iau/builds/` (add `--release` for its release files) |

Two platform rules `check` enforces for UI Scripts:

1. **No template literals.** The `.jsdbx` processor expands a dollar sign followed by a brace before the browser sees the code.
2. **No literal script tags.** They are escaped when the record is saved.

Publishing on GitHub and making a release: [GITHUB.md](GITHUB.md). Every push runs the build, the checks and the offline tests (`.github/workflows/ci.yml`).

## Tests

The ATF suite *Instance Administrator Utilities* has 30 tests: server tests for the REST API and the Script Include, and browser tests that drive the palette with the keyboard on real forms, lists, a Service Portal catalog item and the documentation page. `npm run setup` runs it after installing; to run it by hand see [INSTALL.md](INSTALL.md#run-the-atf-suite). `npm test` runs the offline tests of the tooling.

## Changelog and roadmap

See [CHANGELOG.md](CHANGELOG.md). Planned next: translations, technical paths in the Flow Designer data panel, and a wider test matrix ([TESTING.md](TESTING.md)).

## Known limits

- A Workspace, UI Builder or Workflow Studio page opened as the first page of a tab (typed address, bookmark, email link) starts without the app: the platform loads no UI Scripts there. A classic page in that tab, the launcher link (`ws.link`) or a new tab opened from a page with the app loads it.
- Home after signing in is such a page too: the palette keys work there once a classic page has opened in the tab, or from the start when the session begins at `/x_<prefix>_iau_open.do?target=/now/nav/ui/home`.
- UI action links cover UI actions and declarative actions. Buttons the platform builds into the form header (*Follow*, *Discuss*) are not UI actions and have no link, and the actions inside a Workspace's *More actions* menu cannot be told apart, so they have none either.
- In Workspaces, technical names cover form fields, choices and list columns, not the record header or custom components.
- Messages, commands and documentation are in English only.
- `list.copy` copies the rows shown (or selected), not every record of the filter.
- More in the documentation page (*Known limitations*).

## Privacy

The app sends nothing outside the instance: no analytics, no telemetry, no calls to other sites. Every request goes to the instance you are on, as you. Settings, the instance label included, are your own user preferences (only the team commands are shared), and caches stay in your browser. `report` only copies text to your clipboard; privacy mode (settings) hides email addresses in what the palette shows.

## Uninstall

```bash
npm run uninstall -- --auth <alias> --dry-run
```

It lists what setup put outside the app (the global loader, the update set helper, the portal include and its theme links) and changes nothing; without `--dry-run` it deletes them after you say yes. Then delete the app itself in the instance: open **System Applications > My Company Applications**, open *Instance Administrator Utilities*, switch to its scope if the form asks you to (**Switch to**), click **Delete** and type the app's name to confirm. Users' settings (`sys_user_preference`, names starting with `iau.`) stay unless you delete them.

## License

[MIT](LICENSE).
