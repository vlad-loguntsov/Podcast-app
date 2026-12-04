<!-- foundry:readme:start -->
# shadcn design project

This project uses LeverX’s Design-in-Code method with shadcn. Designers build screens with mock data. Developers connect them to real data, state and APIs.

## First time

Install Node 24.22 or newer within Node 24, or Node 26.13.0 or newer within Node 26. Install Git 2.28 or newer. In the project folder, run `npm ci`.

## Run locally

- `npm run dev` — Start the app (http://localhost:5173) and Storybook (http://localhost:6006) together.
- `npm run dev:app` — Start the app on its own.
- `npm run dev:storybook` — Start Storybook on its own.

## Roles

The default role is **Designer**. Front-end developers set their local role with `git config --local foundry.role developer`.

## Where things live

- `src/flows/` holds screens and routes, with view notes alongside the screens.
- `design/app.design.md` holds project-wide design rules and decisions.
- `src/stories/` holds Storybook examples, including Theme Showcase and Flow Map.

<!-- foundry:built:start -->
## What's built

No project views yet.
<!-- foundry:built:end -->

## For DevOps

Provide a project Docker runner that can pull the configured image, or a shell runner with Node 24.22+ (Node 24 LTS), npm 11+, and Git 2.28+ on its path. The job needs access to the project's npm registry. It uses no service containers or project secrets. Allow about 1–2 minutes on a warm runner, plus download time on a cold cache.

A maintainer sets these project variables in **Settings → CI/CD → Variables**. Use type **Variable** and environment scope **All**. Make them available to the branches and merge requests the project checks.

- `FOUNDRY_RUNNER_TAG` is one tag supplied by the project's DevOps. GitLab creates pipelines for merge requests and default-branch pushes once the tag is set.
- `FOUNDRY_DEVELOPERS` is the comma-separated list of developer GitLab usernames used for role checks.
- `FOUNDRY_CI_IMAGE` is optional. Set it to a compatible Node image in the client's registry. The Docker default is `node:24.22.2`.
<!-- foundry:readme:end -->
