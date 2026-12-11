# Keeping the app on GitHub

GitHub holds the source of the app (Fluent definitions and scripts), the build tools, the installer, the tests, the documentation and the release files. ServiceNow is not connected to the repository: you change the code here, build it, install it on an instance with the SDK, and push from your computer.

You need Node.js 20 or later, `git`, and the GitHub CLI `gh`, signed in (`gh auth status`). If your commits are signed with an SSH or GPG key, git asks for its passphrase when you commit or tag.

## Contents

1. [First push](#1-first-push)
2. [Change the code](#2-change-the-code)
3. [Publish a release](#3-publish-a-release)
4. [Changes made directly in ServiceNow](#4-changes-made-directly-in-servicenow)
5. [What not to commit](#5-what-not-to-commit)

---

## 1. First push

Run these in Terminal, one at a time.

Go to the folder:

```bash
cd "$HOME/Projects/ServiceNow Utilities/instance-administrator-utilities"
```

Turn it into a repository on the branch `main`:

```bash
git init -b main
```

Stage every file (`.gitignore` leaves out `node_modules/`, `dist/`, `target/`, `.iau/` and `.DS_Store`):

```bash
git add -A
```

Check the list before committing. It should show the guides (`README.md`, `INSTALL.md`, `GITHUB.md`, `CHANGELOG.md`, `SECURITY.md`, `LICENSE`), `package.json`, `package-lock.json`, `now.config.json`, `.gitignore`, `.github/` and the folders `src/`, `atf/`, `docs/`, `tools/`, `test/` and `release/`, and nothing with passwords or tokens:

```bash
git status
```

If git has no name and email yet (`git config user.email` prints nothing), set them for this repository. Use your GitHub no-reply address so your real email stays private (find it under GitHub **Settings > Emails**):

```bash
git config user.name "<your name>"
```

```bash
git config user.email "<id>+<your-user>@users.noreply.github.com"
```

Commit:

```bash
git commit -m "Instance Administrator Utilities 0.1.0"
```

Create the repository on GitHub and push to it (`--private` while it is a beta; use `--public` to share it):

```bash
gh repo create instance-administrator-utilities --private --source . --remote origin --push
```

If you prefer the GitHub website: create an empty repository named `instance-administrator-utilities` (no README, license or .gitignore), then run `git remote add origin https://github.com/<your-user>/instance-administrator-utilities.git` and `git push -u origin main`.

Every push runs the workflow in `.github/workflows/ci.yml`: the build, the release files, the checks and the offline tests. The release files of each run are kept as an artifact.

## 2. Change the code

Install the tools once:

```bash
npm install
```

Then for each change:

1. Edit the files. Where things live:

| To change | Edit |
|---|---|
| The palette, technical names, tools | `src/client/iau_command_palette.js` (normal modern JavaScript: the build removes template literals, which ServiceNow needs) |
| The documentation | `docs/` (the build writes `docs/index.html` and `src/client/iau_docs_content.js`) |
| The global loader | `src/global/iau_loader.js` |
| Server logic and the REST API | `src/server/` |
| Roles, properties, menu, UI Script and UI Page records, REST routes | `src/fluent/*.now.ts` |
| The ATF tests | `atf/tests.js` (the build writes `src/fluent/generated/tests.now.ts`) |
| The version | `package.json` only (the build writes it everywhere else); add the changes to `CHANGELOG.md` and the changelog in `docs/body.template.html` |

2. Build, check and test:

```bash
npm run build
```

```bash
npm run check
```

```bash
npm test
```

3. Install it on your development instance and run the ATF suite:

```bash
npm run setup
```

   Add `--skip-tests` for a quick install while you work.

4. Commit and push. Commit the generated files too (`src/client/iau_docs_content.js`, `docs/index.html`, `src/fluent/generated/`): `src/fluent/generated/keys.ts` holds the sys_id of every record, and a new record's key must be committed, or the next build gives it another id.

```bash
git add -A
```

```bash
git commit -m "Describe the change"
```

```bash
git push
```

## 3. Publish a release

1. Raise the version in `package.json` and describe the release in `CHANGELOG.md` and in the changelog of `docs/body.template.html`.
2. Build the release files:

```bash
npm run release
```

   It writes `release/`: the update set batch, the app and loader files, the SDK package and `retarget.html`, with a README and checksums.

3. Commit, then tag the commit (`-s` signs the tag; use `-a` instead if you do not sign):

```bash
git add -A
```

```bash
git commit -m "Instance Administrator Utilities 0.1.0"
```

```bash
git tag -s v0.1.0 -m "Instance Administrator Utilities 0.1.0"
```

```bash
git push origin main v0.1.0
```

4. Create the GitHub release with the files attached, the SDK package (`.zip`) included: it is not committed (`.gitignore`), so the release is where people get it. `--prerelease` marks it as a beta:

```bash
gh release create v0.1.0 release/* --prerelease --title "Instance Administrator Utilities 0.1.0 (beta)" --notes "Install with npm run setup, or import Instance_Administrator_Utilities_0.1.0_batch.xml. Your own scope: open retarget.html first. See INSTALL.md and CHANGELOG.md."
```

## 4. Changes made directly in ServiceNow

If someone edits a script in the instance, copy it back so the repository stays the source of truth: open the record, copy the whole script, paste it over the matching file (the table in section 2), then run `npm run build`, `npm run check` and `npm test`, and commit.

For a record that has no file of its own (a property value, a module), change its definition in `src/fluent/*.now.ts`. `npx now-sdk transform --table <table> --id <sys_id>` shows the record as Fluent, to compare with yours. Do not run `transform` without `--table`: it writes generated files for every record.

## 5. What not to commit

- Passwords, tokens or instance credentials. Nothing in this repository needs them: the SDK keeps logins encrypted outside the project.
- `node_modules/`, `dist/`, `target/` and `.iau/` (setup's builds for other scopes and the scope it remembers per instance). All are in `.gitignore`.
