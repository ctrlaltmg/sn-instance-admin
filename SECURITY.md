# Security

## Reporting a problem

Please do not open a public issue for a security problem. Use **Security > Report a vulnerability** on this repository's GitHub page (private vulnerability reporting), or contact the repository owner directly. Include the version, the instance release, and the steps to reproduce.

## What the app does

- **Access.** Everything needs the role `x_<prefix>_iau.user`; impersonation and the background-script runner also need `x_<prefix>_iau.power`. Admins have both. The browser checks are for convenience: a REST ACL admits only users of the app, and each REST handler checks the roles again on the server.
- **Risky tools.** Impersonation, the script runner, cache flush and logout ask for confirmation, with the safe choice focused.
- **Audit.** Every script-runner run is written to the system log (warning, source `x_<prefix>_iau`) with the user, scope and script before it runs. The runner is **off by default**: an admin turns it on with the property `x_<prefix>_iau.script_runner.enabled`.
- **Data.** No custom tables. The app reads records through the platform's ACLs (the sys_id lookup uses `GlideRecordSecure`). On its own it writes only the user's own preferences and the script-run log entry; everything else (switching the update set or scope, running a script, installing the loader from the docs page) happens only when the user asks for it.
- **Browser.** All text is written with `textContent`, never `innerHTML`. Custom and team command URLs must be relative paths on the same instance.
- **Credentials.** The app stores no credentials and calls no outside services.

## Privacy

The app sends nothing outside the instance: no analytics, no telemetry, no calls to other sites. Every request goes to the instance you are on, with your session. Settings are stored as your own user preferences, and caches stay in your browser's storage. The `report` command only copies text to your clipboard; it holds no instance name, user, URL query or record data.
