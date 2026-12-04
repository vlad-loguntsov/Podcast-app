# Initialize this Foundry pack

Prerequisites: Node 24.22 or newer within Node 24, or Node 26.13.0 or newer within Node 26, with the bundled npm, Git 2.28 or newer, registry access,
and your own configured Git identity (`git config user.name` and `git config user.email`).
Use an empty folder, optionally already a Git repository with README/LICENSE,
.gitignore, .gitattributes or .editorconfig. Drop the complete pack here. Setup
removes Finder and Windows OS junk files.

If setup reports a different Node version, use this message to switch:

```text
You have Node <your version>. You need Node 24.22 or newer within Node 24, or Node 26.13.0 or newer within Node 26. Only those two major versions are supported.

On macOS with nvm, run:
nvm install 24 && nvm use 24

On Windows with nvm-windows, run these in an administrator terminal:
nvm install 24.22.2
nvm use 24.22.2

If you do not have a version manager, install a supported Node LTS version from https://nodejs.org/.
```

Tell the agent: **Read SETUP.md and initialize.** Run exactly:

```text
node init.mjs
```

The script stages the scaffold, installs the shipped dependency lockfile, places
all files, verifies types, zero-warning lint, app and Storybook builds, checks
DevBar is absent from production, makes the setup commit using your identity,
and starts both servers. It stores the default designer role in local Git config.
Keep this process running; Ctrl-C stops both servers. Open the free-port URLs
printed by setup. For everyday use, the app defaults to http://localhost:5173
and Storybook to http://localhost:6006. No product UI is created.

**On any error, show the complete error verbatim and stop.** Do not edit files,
change dependencies, switch role or rerun tools to improvise a repair. Failed
staging paths and logs are printed for diagnosis. Do not claim a check passed
if it did not run. Browser rendering tests run in Foundry CI from Phase 4.

After successful initialization, report the checks and both URLs, then ask:
**Are you working as the Designer (UI only) or the Front-end developer
(integration, logic, state, API)?** Until answered, assume Designer. Follow
AGENTS.md: for a designer, next ask the first-run product and brand questions and draft `design/app.design.md` (AGENTS.md §2b). A developer records their own role with
`git config --local foundry.role developer`; never commit a role file.

GitLab maintainers: open **Project > Settings > CI/CD > Variables > Add variable**.
Set `FOUNDRY_DEVELOPERS` to comma-separated GitLab usernames (for example
`denys,alice`). Make it available to merge-request and default-branch pipelines,
including unprotected branches; do not mark it protected-only. CI compares
`GITLAB_USER_LOGIN` exactly with the trimmed entries. Missing or unlisted users
get designer scope. Never store the list or a role in the candidate branch.
The v1 check catches mistakes and agent drift; it is a seatbelt, not an approval
lock. Project administrators can replace a pipeline. Protected configuration
and required approvals remain deferred (decisions A/B).
