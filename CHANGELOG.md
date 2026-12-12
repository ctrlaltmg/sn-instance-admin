# Changelog

## 0.1.0 (beta)

The first beta. Installing 0.1.0 upgrades 0.0.1 and 0.0.2 in place.

### New
- Time filters on list commands: `-c<n><unit>` keeps records created in the last n units, `-u<n><unit>` those updated (units m, h, d, w), for example `inc -c3d` or `log.err -u15m`. They go before the sort.
- `list.copy [csv|md] [labels] [id] [fields]`: the rows of the list shown (or the selected rows) as TSV for spreadsheets, CSV or a Markdown table.
- `query`: the encoded query of the list, a condition per line, with its meaning in words; Apply (Ctrl/Cmd + Enter) opens the list with the edited query. `query <encoded query>` explains one.
- The palette previews what a list command finds: the count and the first three records, after a short pause.
- `:keys`: keyboard shortcuts for any command line, such as `inc.my` or `list.copy md` (preference `iau.command_shortcuts`).
- Ctrl or Cmd + click on a technical name copies it. Field details show the choice values, the reference qualifier and condition fields in words.
- `rl`: the related lists of a form with their record counts, also on the tabs.
- `format`: the script editor's Format Document on every script field of a form (or the one named). Nothing is saved.
- `cat.info`: a catalog item's variables (type, mandatory, set), variable sets, catalog client scripts and catalog UI policies, with links, in a portal or on the item's definition.
- System log entries that name a record as `table.sys_id` get a link to it.
- The instance label also colors the tab icon, with its first letters.
- Privacy mode (setting): email addresses are hidden in everything the palette shows.
- `report`: copies a problem report (app and platform versions, browser, page kind, settings, perf numbers and the last warnings). Nothing is sent anywhere.
- `health`: Instance Scan findings, slow query patterns, slow transactions, skipped upgrade changes and today's errors, with counts and links, plus Instance Scan and the Upgrade Console.
- Form tools (`form.show`, `form.edit`, `form.nomand`, `form.values`) on Workspace forms.
- `fill` adds a row of test data to each empty mandatory multi-row variable set of a catalog item.
- Names in Flow Designer (input names after labels, the path of each data pill) and UI Builder (element ids in the content tree).
- UI Builder and Workflow Studio links open in a new tab with the app loaded; the launcher offers a button for them.
- `npm run uninstall`: removes the global loader, the update set helper and the portal include with its theme links (after asking; `--dry-run` only reads), and says how to delete the app.

### Changed
- The settings are grouped in tabs (General, Technical names, Header and label), like ServiceNow's own Preferences. The dialog always fits the window; only the open group scrolls.
- Field and variable names on Workspace forms and portal forms are the same pills as on classic forms (Workspace drop-downs and portal checkboxes included), drawn next to the label without changing its text. Choice values stay in the choices' text, as in classic drop-downs.
- The launcher link accepts Home: `/x_<prefix>_iau_open.do?target=/now/nav/ui/home` starts a session with the palette on Home, which loads no UI Scripts on its own.
- Follows the ServiceNow SDK's guidance: the REST API is protected by a REST ACL (role `x_<prefix>_iau.user`) as well as the checks in each handler; the handlers are server modules; the app runs in ECMAScript 2021 mode; the properties can be changed only by admins, and `script_runner.enabled` is private, so an update set cannot turn the script runner on.
- The script runner is off when its property is missing; before, a missing property counted as on.
- The source uses a neutral build scope, `x_iau_app`. `npm run setup` still installs under `x_<prefix>_iau`, from the instance's vendor prefix, and an app installed earlier with the project's own record ids keeps them, so it upgrades in place.
- Every user setting is now a preference named `iau.*`, after what it sets (for example `iau.classic_fields`, `iau.theme`, `iau.instance_label_text`). The old names (`ui.showtechnicalnames` and `ui.technicalnames.*`) are renamed for every user by `npm run setup`, and *Paste settings* still accepts text copied with the old names.
- The documentation shows the scope the app is installed under on that instance (opened outside an instance: `x_<prefix>_iau`).
- A palette view taller than the window (many versions in `diff`, a long access check) scrolls; before, its end could not be reached.
- Motion: the palette opens as a sheet over a blurred page, views fade into place, buttons press in and toasts spring up; the documentation fades its content in as you scroll. Both follow the system's *reduce motion* setting.
- The instance label is each user's own setting: *Instance label text* and *Instance label color* in the settings (command `env` opens them), saved as the user's preferences `iau.instance_label_text` and `iau.instance_label_color`. Before, the label and color were the system properties `x_<prefix>_iau.instance_label` and `x_<prefix>_iau.instance_color`, the same for everyone; those properties are removed, so set your label again after upgrading.
- *Copy my settings* (`:export`) copies all your own settings, now including the instance label, its color and the `:keys` command shortcuts; system properties are never in it. Everything is changed in the settings: no one needs to edit a property or a preference.
- Portal widget links have their own setting, *Widget links in portals* (command `tn.widgets`), off by default; *Technical names in portals* no longer shows them. They float over the page in a layer of their own, so the portal's rows and columns never move (before, a link was inserted above each widget and could push the layout apart). ATF *IAU 20* checks that no widget moves.
- The script runner is off by default. An admin turns it on with `x_<prefix>_iau.script_runner.enabled`.
- Both UI Pages (documentation, Workspace launcher) need the role `x_<prefix>_iau.user` (Instance Scan: *Access controls on UI Pages*).
- ATF: 30 tests. *IAU 29* checks a user with only the user role (power features and the REST API refuse it); *IAU 30* checks the tools above.

## 0.0.2 (alpha)

The app is now built with the [ServiceNow SDK](https://github.com/servicenow/sdk), and comes with an installer. The app itself works as in 0.0.1; installing 0.0.2 upgrades 0.0.1 in place (same scope, same record ids).

### Tools
- Form tools on classic forms: `form.show` shows the hidden fields, `form.edit` makes read-only fields editable, `form.nomand` turns mandatory off (all until the form reloads), `form.values` lists every field with its value.
- List tools: `list.sysids` copies the sys_ids of the selected rows (or of the page), `list.sysidcol` opens the list with a sys_id column, `list.count` counts the records of its filter.
- `rec.info`: sys_id, created and updated, number of updates, application, update name and domain of the current record, in the Classic UI, Workspaces and portals.
- Session debug from the palette: `debug.all`, `debug.br`, `debug.security`, `debug.sql`, `debug.log`, and `debug.off`.
- An instance label: a colored badge at the top of every page and the label in front of the tab title, from the properties `x_<prefix>_iau.instance_label` and `x_<prefix>_iau.instance_color` (command `env`).
- Portals: field details on a double-click of a variable label, a name pill on each widget linking to the widget editor, and the page's record (ticket, form, catalog item) as the context for record commands.
- `fill`: lists of references in the Classic UI; dates (in the picker's format, an hour apart), checkboxes and lists on Workspace forms. Workspace fields are brought into view first, as they render only when visible.

- The palette lists only the commands that work on the page: form and record commands on forms, list commands on lists, and those that work anywhere. A command typed on the wrong page says what it needs. Setting *Commands for every page* lists all of them.
- Links to UI actions (setting, off by default; command `ua`): a small pencil pill next to each classic form and list button and related link and each Workspace action button. Click: the UI action or declarative action; Shift + click: the UI action's script in the debugger.
- Field details list the client scripts (onChange on the field, or whose code names it) and UI policies that act on the field, on its table and the tables it extends, each with a pencil pill.
- Commands for other pages are listed greyed out below a divider, with what they need; they do not run.
- Workspace launcher: `/x_<prefix>_iau_open.do?target=/now/<workspace>/...` opens a Workspace inside the shell with the app loaded; `ws.link` copies one for the current page.
- Performance: every repeated job is timed against a 16 ms budget and slows down (up to 8 times) while it is over it; page changes are coalesced and the app's own decorations no longer trigger another pass; `perf` shows the numbers. ATF test *IAU 26* checks a form with 150 journal entries and 100-row lists of `sys_journal_field` and `sys_metadata`.
- The links to UI actions are a small pencil pill.
- Setting *Instance label* hides the badge and tab-title prefix for you.
- `access`: why a user can or cannot read, write, create or delete a table, a record or a field. Lists the ACLs in the order the platform matches them (record, then field, most specific first), checks each one's roles, *applies to* and condition for that user, and says which one decides; lists the query business rules that can hide records. For yourself it also shows the platform's own answer. Scripts and conditions that use the user are reported, not run. Also from the field details (*Who can read or change it*). Needs the right to read ACLs (admin or security_admin).
- `us.add`: adds the current record, or the selected rows of a classic list (up to 100), to the current update set, after asking. It warns about the Default update set. ServiceNow allows the update set API only in the global scope, so it goes through a small Global Script Include, `x_<prefix>_iau_UpdateSets`, installed with the global loader (installer, Setup check, release files). Needs admin and `x_<prefix>_iau.power`.
- `diff`: compares a configuration record with each of its versions, field by field (the changed lines of scripts), with a link to the platform's own compare page. Data records have no versions; it points to the audit history.
- Workspace links opened in a new tab (Cmd/Ctrl-click, middle-click, `target="_blank"`) from a page where the app runs go through the launcher on their own, and so do Workspace pages the palette opens in a new tab. No bookmark needed.

### Fixed
- Field details: *Client scripts on this field* listed every client script of the table (the column is `field`, not `fieldname`, and the platform ignores an unknown column in a query).
- `form.edit` made every field "editable": `g_form.isReadOnly` takes an element, not a field name. It now uses `g_form.isDisabled`.

### Look
- Technical names on classic forms and lists, the table links and Workspace list columns are small pills next to the labels. The text stays "Label | name" for copying, screen readers and `g_form.getLabelOf()`.

### Fixes
- The palette's cache key is a fingerprint of the script, so an update reaches browsers however it was installed (an SDK install keeps the record's update time).

### Install and release
- `npm run setup` installs or upgrades the app: it signs in with the SDK, checks the instance, picks the scope, builds and installs the app, creates the global loader, optionally loads the palette in portals, checks the install and runs the ATF suite. `--dry-run` changes nothing; every change asks first.
- The scope is always the instance's vendor prefix, `x_<prefix>_iau`, as ServiceNow recommends: every instance of a company gets the same app, and every later version upgrades it. Copies under another prefix are reported, not upgraded.
- `release/retarget.html`: puts the update set files under your own scope in the browser, for installs without the SDK.
- `npm run release` writes the update set batch, the app and loader files and the SDK package from the SDK build, with checksums.
- `npm run retarget` builds a complete copy under another scope. Re-targeted record ids follow the 0.0.1 rule, so copies made with 0.0.1's tool upgrade too.

### Source
- The app's records are Fluent definitions in `src/fluent/`; the scripts stay plain JavaScript files, included as they are. The ATF tests are generated as Fluent from `atf/tests.js`.
- The version is written from `package.json` into the scripts, tests and docs by the build.
- Offline tests (`npm test`) for re-targeting and for the installer's decisions and flow, and a GitHub Actions workflow that builds, checks and tests every push.

## 0.0.1 (alpha)

First release, for testing on sub-production instances. Behaviour and preference names may still change before 1.0.

### Technical names
- Field names on classic form labels, stored values on choice options, column names and table links on classic lists, related lists included.
- Added while the page loads (the settings are cached in the browser), so labels do not change after the page is shown.
- Workspace forms: field names after labels and stored values after choices. Workspace lists: column names.
- Portal forms and catalog items (Service Portal, Employee Center): variable and field names after labels and stored values after choices (switch *Technical names in portals*, command `tn.portal`).
- Field details on a double-click of a label, on classic and Workspace forms.
- `tn` hides or shows them on the current page.

### Header
- The current application scope and update set right of the search field in the Next Experience header, in place of the globe button. Click to switch; refreshed as soon as you switch.

### Command palette
- 151 commands, context placeholders, copy tools, record tools, sys_id lookup, code search, update set and scope switching, impersonation, a logged background-script runner, recent commands and fuzzy matching.
- Team commands (system property) and personal commands (user preference), validated on the client and the server.
- Commands open in a new tab; `Shift + Enter` opens them in the current tab.
- Works on classic pages, in Workspaces and in portals (after **Load in portals** in the Setup check).
- Shortcuts that work on every keyboard layout; a choice of `/`, `Ctrl/Cmd + K`, `Option/Alt + K` only, or keys you record in the settings.
- `fill` puts test data that fits each field into the empty mandatory fields of a classic form, a Workspace form or a portal catalog item, without saving or submitting. In Workspaces it types and picks references and choices as a user does; on portals it keeps going while catalog client scripts make more variables mandatory.
- `:export` and `:import` copy your switches, choices and custom commands to another instance; pasted settings are checked before anything is saved.

### Settings and appearance
- A master switch (on by default) turns the whole app off for the standard ServiceNow experience. With it on, the palette is always available in the Classic UI and in Workspaces, and three switches add technical names in the Classic UI, technical names in Workspaces, and the header display. The settings open at any time.
- Colors follow the instance theme and its light or dark mode, the system setting, or stay light or dark.

### App
- Scoped app `x_<prefix>_iau` with roles, properties, a Scripted REST API, the documentation page with a setup check, a menu and an ATF suite of 23 tests, plus the global loader. The loader also runs on portal pages for users it has seen pass the role check on a desktop page.
- No custom tables: script-runner runs are written to the system log.
- No console errors from the app: the loader skips guest pages, and requests stop when the session ends.

### Tools
- `npm run release` writes code changes into the release files without an instance, with a new version for each changed record, and adds new tests as copies of existing ones.
- `npm run retarget -- <scope>` makes a complete copy of the project under another scope (for example your company's vendor prefix), with new sys_ids, ready to install.
