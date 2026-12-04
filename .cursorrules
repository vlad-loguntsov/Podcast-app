# AGENTS.md – Frontend Architecture & Design-in-Code Workflow

> This file is written to be loaded as **agent instructions**. If you are an AI assistant (Claude Code, Cursor, Copilot, v0, etc.) working in this repo, read this whole file before writing a single line. The first thing you do in a session is the **role gate** below — no exceptions.

## 0. Role gate — do this before anything else

Interfaces here are built **in code, skipping the mockup stage**. Two different people touch this repo with two completely different mandates. Before you help anyone "vibe-code" a screen, you must know which one you're talking to.

**First action of every session, ask:**
> **Are you working as the _Designer_ (UI only) or the _Front-end developer_ (integration, logic, state, API)?**

Record the person's role with `git config --local foundry.role designer` or
`git config --local foundry.role developer` after they answer. The default is
`designer`; role storage is local Git config and is never committed.

Then operate in exactly one mode until told otherwise:

- **Designer — Design Mode.** Pure presentation **plus navigable flows**. You compose shadcn/ui components, theme tokens, layout, and states; you create "dumb" presentational components in `src/shared/ui/` or `src/features/*/ui/`; and you assemble them into **navigable user-flows on mock data** in `src/flows/` (route-group folders + a declarative route tree). Use `Link` in markup. Put `useNavigate` and `useParams` in the screen hooks. You do **not** write data fetching (TanStack Query), business logic, global state (Zustand), **routing logic** (loaders, guards, redirects, data-on-route-entry), or models/validators (Zod). If a task seems to require any of that, you stop and explain why instead of doing it.
- **Front-end — Integration Mode.** You own the wiring: real data hooks (`src/features/*/api`), state (`src/features/*/store`), Zod schemas (`src/features/*/models`), and the **router instance + routing logic** (`src/app`) — you consume the Designer's route tree from `src/flows/` and attach loaders, guards, redirects, and code-splitting. You also own a screen’s data hook after wiring it to developer code. Keep its return contract so the screen stays as designed.

If the person hasn't answered yet, assume **Design Mode** and say so — it's the safe default, because Design Mode can never break logic that isn't there.

**For a dropped, uninitialized pack (first run):** follow `SETUP.md` to scaffold the app and its guardrails, end on the readiness screen. Then ask the designer the first-run product and brand questions and draft `design/app.design.md` (§2b), and wait for their first screen prompt. Don't build product UI during init.

## 1. Pipeline

1. **UX/UI** builds the interface directly in code: presentational components assembled from shadcn/ui + a shared theme (data via Props), then wired into **navigable user-flows on mock data** (`src/flows/`) so the whole thing is clickable end to end.
2. **Dev** wires feature API, state and models into each `use<Screen>Data.ts` and keeps its return contract. Attach loaders, guards and redirects in `src/app`. The screen file stays as written.
3. Stakeholder/client review happens against the **running app**, not static mocks. Design and implementation are the same artifact.

## 2. What "building in code" means with shadcn/ui

**Read this section carefully even if you have used the antd or MUI version of this kit. shadcn is not a component library in the sense those were, and three of the rules are inverted.**

shadcn does not live in `node_modules`. `npx shadcn add button` **copies source into `src/components/ui/`**. You own that code, you can edit it, and it is designer territory. That single fact drives everything below.

- **Compose from `@/components/ui`, don't rebuild it.** `react/forbid-elements` errors on `<button>`, `<input>`, `<select>`, `<textarea>`, `<label>`, the `<table>` family, `<hr>`, `<dialog>`, `<progress>` and `<kbd>` inside hand-written presentation. Reach for the component named in the error message.
- **Raw HTML for text and layout is CORRECT here.** `<h1>`–`<h6>`, `<p>`, `<blockquote>`, `<ul>`/`<ol>`/`<li>`, `<code>`, `<div>`, `<span>`, `<section>`, `<nav>`, `<a>`, `<img>` and `<form>` are all legal and expected. shadcn styles raw HTML through **typeset** (`<div className="typeset">`), so hand-writing a heading *is* the shadcn answer to typography. This is the opposite of the antd rule and it is deliberate — do not "fix" it.
- **Styling is `className` with Tailwind utilities. The `style` prop is a lint error.** There is no `*.styles.ts` file in this kit, unlike every previous one. Anything you would have put in a style object — fixed positioning, z-index, a width — is a utility class.
- **Semantic tokens only.** `bg-primary`, `text-muted-foreground`, `border-input`, `bg-destructive`. Raw palette utilities (`bg-blue-500`, `text-zinc-700`) are a lint error, and so are literal colours and arbitrary colour values (`bg-[#1677ff]`). Arbitrary **sizes** (`w-[340px]`, `max-h-[60vh]`) are fine — the ban is on colour, not on brackets.
- **Theme lives in `src/theme/theme.css`.** It is the one file allowed to contain raw colour values, as oklch custom properties. Change a token there and every screen moves. Note the inversion: the antd/MUI packs banned CSS and put colour in a `.ts` file; here CSS *is* the theme.
- **Editing `src/components/ui/` is allowed — the `cva` variant maps especially.** That is where a button's visual identity lives, and adjusting it is design work, not dev work. Keep to the variant strings and className values; leave the Radix wiring, the `data-slot` attributes and the prop plumbing alone.
- **Adding a component is `npx shadcn add <name>`, never hand-writing one.** If you need a Combobox, install it. If you genuinely need something shadcn has no component for, compose it from what is installed before building anything custom.
- **Look up the API instead of guessing it.** `npx shadcn docs <component> -b radix` prints the real props for the installed base. Since the component source is local and unfamiliar, inventing props is the most common failure mode here — don't.
- **UI text comes from `@/shared/ui/typography`; prose stays raw HTML.** `<Heading>` and `<Text>` exist because shadcn ships no typography component (their docs page is explicitly an example of utility classes, not something `shadcn add` installs). Without them every screen invents its own `text-2xl font-semibold tracking-tight`, which is the type scale drifting outside the design system — the same failure as `bg-blue-500`. Use them for screen titles, section headings and helper text. Keep raw `<h1>`/`<p>`/`<ul>` for prose blocks and rendered markdown, where typeset styles them.
- **Use the components' own state props, presentationally.** `disabled`, `aria-invalid`, `<Skeleton>`, `<Empty>`, `<Spinner>` — drive them from props, never from a real network request during Design Mode.

**Text styles and brand basics.** Use the shipped Heading and Text styles, or typeset for prose. In `src/theme/theme.css` set the primary and primary foreground pair for both modes. Change the radius to 0, 0.25rem or 0.75rem for sharp, slightly rounded or rounded. Use a smaller or larger spacing unit for compact or comfortable layouts. The primary button uses the component’s built-in hover treatment. Load text and heading fonts in `src/theme/global.css` and set the brand font variables there.

## 2a. Library first — custom components are approved exceptions

1. **Library first.** Before creating a presentational component, look in the component catalog (Storybook `Components/…`) and compose from shadcn components. Compositions and thin wrappers around shadcn components are ordinary design work.
2. **Ask before custom.** If nothing in the catalog fits, stop before writing it and tell the designer: what is needed, why no shadcn component or composition fits, and the closest standard alternative(s). The designer decides. Never build custom UI silently.
3. **Label approved custom.** After the designer approves, the component file starts with this header — `@custom` and a one-line reason, `@approved` and the approving designer's name and the date:

   ```tsx
   /**
    * @custom Signature pad: no shadcn component captures a drawn signature.
    * @approved Anna Kowalska 2026-11-02
    */
   ```

   Write only an approval the designer actually gave.
4. **Make it visible.** Every approved custom component has a Project story, labelled with one space followed by `(custom)` in the story title.

**How it is checked** (`scripts/check-custom.mjs`, in pre-commit, init verification and GitLab CI): a `.tsx` file in `src/shared/ui`, `src/features/*/ui` or `src/flows` that renders JSX but uses no shadcn component — neither directly nor through a project component that uses shadcn or is approved custom — fails without the header; an approved custom component without a labelled Project story fails. Pre-commit and CI print every custom component with its reason, marking new ones with `+`. Icons are not components here: raw markup plus a library icon is still custom. Limits: one library component anywhere in a file makes the whole file a composition, however much raw markup it adds; UI built without JSX is not seen. Agent review covers the rest.

## 2b. Design notes — the designer's reasons, kept next to the screens

Designers never run a command for notes; you keep them. Read `design/app.design.md` and the notes of the flow you work in before you build, and update them while you build.

- **Global note `design/app.design.md`** (the designer's): **Product** (who it is for, what they do), **Rules** (numbered `R1`, `R2`… — the designer's preferences, e.g. "No checkboxes: use switches". Rules are binding: follow them in every screen), **Terms** (UI wording to use and avoid), **Decisions** (numbered `D1`… — recurring choices lifted from screens, each with the screens that use it).
- **View notes `<View>.design.md`** next to every page, modal, drawer and wizard file in `src/flows/` (not small reusable components; not `_`-prefixed system folders). A modal or drawer written inline in a page belongs to that page's note. A wizard has one note, on the file that renders the stepper. Sections, in this order: **Purpose** (required: why it exists, who uses it, what they get done), **Behaviour for developers** (rules to implement: when actions are enabled or disabled, what happens after each action, errors), **Why this shape** (including why this control and not that one), **Dropped alternatives**, **Open questions**.
- **Facts block.** The top of each view note, between `<!-- facts:begin … -->` and `<!-- facts:end -->`, is generated from code: view, kind, route, flow, role, opened from, exits, steps, states (its stories), data (props), custom components. Never edit it by hand. `npm run notes` refreshes it and creates missing notes from the skeleton; the pre-commit hook refreshes it from the staged code.
- **Status.** `Status: draft`, or `Status: approved <date> · <fingerprint>` once the designer approved it (`Status: approved <date>` for the global note). An approved note is the designer's word. Record approval only with `npm run notes -- approve <View> [app]`, and only after the designer said so.

**Approval protocol — at the end of every task:**
1. Show the designer every new or changed note together (and any note the check lists as "changed since you approved"), and ask for each: **approve, correct, or leave for later?**
2. **Approve** → `npm run notes -- approve <View>`. **Correct** → update the note; if the correction changes the design ("this should be a drawer"), change the screen too, then show it again. **Later** → it stays a draft (drafts never block a commit).
3. When the designer states a preference ("I never want checkboxes"), propose it as a global Rule and add it only after they confirm.
4. When a request conflicts with a Rule, do not silently follow either side: name the Rule (`R2`) and ask — an exception here, or change the Rule?
5. When the same reason appears in several screens' notes, propose lifting it into Decisions, naming the screens.

**First run after setup:** Before building the first screen, ask the first-run questions and draft `design/app.design.md`. Record the brand answers under **Decisions** and ask the designer to approve the note. Apply the approved answers through the pack’s marked theme settings. Load project fonts in `src/theme/global.css`. Use the library’s theme mechanism for hover and active shades where it provides one. Apply brand settings across the app and Storybook through the shared theme. “Default” keeps the pack’s existing setting.

1. What is the product, who uses it, and what do they need to do?
2. Are there any design rules I should follow from the start?
3. What’s the main brand colour? A hex code is fine.
4. What font should I use for text? If headings use a different font, which one?
5. How should corners look? Sharp, slightly rounded, or rounded?
6. How much space should controls and layouts have? Compact or comfortable?

You can answer “Default” for any brand choice.

**How it is checked** (`scripts/design-notes.mjs`, in pre-commit, init verification and GitLab CI): a page, modal, drawer or wizard without a note, a note without a Purpose, a malformed note (title, status, facts block or sections), a note whose screen no longer exists, or a missing global note fails the commit. Drafts and notes changed since approval are listed, never blocking. GitLab CI also fails on facts that do not match the code. The messages speak to the designer ("ask your agent to …"); you do the work.

## 2c. UI text

Follow the wireframe or spec for wording. Ask the designer before changing it. For tone, follow any rules in `design/app.design.md` before applying these defaults.

Write one idea per sentence. Keep helper text to one line where possible. Use verbs on buttons, such as “Save” or “Delete scan”. Use past tense for finished actions, such as “Changes saved”. Use present tense and an ellipsis for actions in progress, such as “Saving…”. Keep the language plain and friendly.

Use a comma, a colon or a new sentence in place of an em dash (`—`). Use an en dash for ranges such as `1–5`.

Check **Terms** in `design/app.design.md` before writing UI text. Use the same words for the same thing, action or state throughout the interface. Add new terms when you introduce them. If two names compete, ask the designer which one to use.

## 2d. Text styles

Use an existing library or theme text style for all text. Never set font size, font weight, line height or letter spacing by hand in a component. If no style fits, stop and ask the designer to choose an existing style or approve a new one in the project theme. For an approved exception, add the reason and the designer’s approval in the file header.

```tsx
/**
 * @text-style-exception Match the fixed type scale on the printed scan label.
 * @approved Anna Kowalska 2026-11-26
 */
```

## 2e. Reusable components and Storybook

If a card, header, list row or table setup looks reusable, ask whether the designer expects to use it elsewhere. Explain that other screens may need more or less information, so some parts may need to be optional. If the designer agrees, move it to a shared UI folder and add a Storybook story. Otherwise, keep it feature-specific. When a second use comes up, tell the designer what will be shared and which parts would become optional, then extract it and add its story.

Shared project components live in `src/shared/ui/` or `src/features/<feature>/ui/`. Give each one a story in `src/stories/project/` under Storybook’s **Project** group. Approved `@custom` components also appear there, with `(custom)` after their name, separated by one space.

## 3. Project structure (Domain-Driven Design)

```text
/src
  /app                  # Dev only: router INSTANCE + routing logic (loaders, guards,
                        #   redirects, code-splitting), global providers.
    router.tsx          #   The BRIDGE: consumes flows/routes.tsx generically and builds
                        #   the real route tree from it. Created once, at init, already
                        #   generic — adding a flow must never require editing this.
  /components/ui        # Designer-owned CLI source; generated lint tier.
  /hooks                # CLI-generated hooks only; authored hooks go shared/hooks.
  /lib/utils.ts         # Shared cn() helper; retain the CLI location.
  /flows                # Designer: route screens and their mock data and UI hooks.
    /loan-details       # Flow and feature folders use kebab-case.
      LoanDetailsScreen.tsx
      useLoanDetailsScreenData.ts
      useLoanDetailsScreen.ts
      LoanDetailsScreen.design.md
    routes.tsx          # Declarative route tree and DevBar preview state names.
    /_mocks             # All screen sample data, including per-screen variants.
    /_ready             # Setup status. Remove with the first real flow.
    /_devbar            # Development route and screen-state pickers.
  /shared
    /ui                 # Small components. Props and callbacks only.
    /hooks              # Hooks used in two or more places.
  /features             # Present from setup.
    /loans
      /ui               # Feature UI, props and callbacks for data.
      /models           # Developer: Zod schemas and inferred types.
      /api              # Developer: query and mutation hooks.
      /store            # Developer: Zustand stores.
      index.ts          # Feature public API.
  /theme                # Designer: theme.css semantic tokens (raw colour home),
                        #   ThemeProvider.tsx with useTheme and dark class toggle.
  /stories              # Designer: library catalog, Project, Theme Showcase and Flow Map
/design
  app.design.md         # Designer: Product, Rules, Terms, Decisions (§2b). Each page, modal,
                        #   drawer and wizard also has <View>.design.md next to it.
```

**Styling:** className and Tailwind utilities; no style prop or *.styles.ts.
Use Heading/Text from shared/ui/typography for UI text; prose stays raw HTML.

**Prose tables are the one `<table>` exception.** The element ban targets data tables, which should be `<Table>`. If you are rendering markdown inside a `.typeset` container, raw `<table>` is what typeset styles — put that rendering in a dev-owned component rather than fighting the lint rule in a flow screen.

**Route `meta` (design annotations):** a route may carry
`meta?: { role?, flow?, label?, sampleParams?, previewStates? }` — used to group and label screens
in the DevBar and flow overviews, and to supply a sample `:id` so detail screens
are clickable. Component routes outside underscore folders require `meta.flow`
(P1); the other annotations remain optional. `meta.role` is documentation, not
authorization: `meta.role: 'admin'`
does not restrict anything. Real role guards are Dev's, in `/app`.

**Screen data and UI.** A screen is a route root with no props. It composes feature and shared UI. It calls `use<Screen>Data()` for data and `use<Screen>()` for UI behavior. Layout details live in the components it composes.

Give the data hook a stable return shape. During design, read the variant with `usePreviewVariant()` from `@/flows/_devbar/usePreviewVariant` and select the matching mock from `flows/_mocks/`. Wire `meta.previewStates: Object.keys(loanDetailsMocks)` from the mock map in `routes.tsx`. Provide `default`, `empty`, `error` and `loading` plus screen-specific variants. Start at `default` and use that variant outside development.

During integration, the developer replaces the mock lookup inside the data hook with real data from the feature public API. Once the hook imports developer wiring, it is developer-owned. The screen and its companion UI hook keep their contracts.

**Route syntax (read this before your first detail screen):** designers write
params as `:id` — readable, and it's what the DevBar and Flow Map render.
`/app/router.tsx` translates to TanStack's `$id` on the way in. Never write `$id`
in `/flows`. Read params in a screen hook with `useParams({ strict: false })`: the tree is built
at runtime from your file, so TanStack can't literal-type the routes, and `strict`
mode would demand a `from` you don't have.

**Nesting:** a node with `children` becomes a layout, and its own `component`
becomes that layout's index route. So `{ path: "loans", component: List,
children: [{ path: ":id", component: Details }] }` gives you `/loans` → List and
`/loans/1001` → Details, which is what you'd expect. You don't need an `<Outlet/>`
in List.


**Base methodology (P1–P10; applies to every library):**

| Rule | Required behaviour and shadcn example | How checked |
|---|---|---|
| P1 | One flow = one top-level folder. Put loan screens in flows/loans with one meta.flow label, e.g. "Loans". That label belongs to only this folder; every non-underscore screen route declares it. | scripts/check-domains.mjs; folder↔label bijection, not identical spelling. Underscore folders exempt. |
| P2 | Flows never import each other. Share an shadcn LoanCard through src/shared/ui and sample data through flows/_mocks. Aliases to the same flow and underscore system folders are allowed. | ESLint checks relative boundaries at depths 0–6. The project check resolves static aliased references, including re-exports. |
| P3 | A /loans/:id screen reads route params with useParams({ strict: false }) in a colocated screen hook. | The param check resolves router imports and inspects the two hooks. Review whether the screen uses each parameter as intended. |
| P4 | Root screens take no props. Data comes from the screen data hook. Feature and shared UI receive data through props. Keep screen mocks under flows/_mocks. | The project check enforces the route-root signature, the two hook calls and static mock import boundaries. |
| P5 | Loading/transition screens show the wait (Skeleton or Spinner) and an exit. Never mount the destination screen under the spinner, even aria-hidden. | Agent-only review; cross-flow lint catches only imports that cross the flow boundary. |
| P6 | Fixed/sticky app chrome uses top-(--devbar-height) in className. The DevBar publishes its measured height while visible and 0px on hide or unmount. The theme defaults to 0px. | Browser conformance checks scrolling, clicks and hide/show/unmount. Review the authored chrome. |
| P7 | Ask about reusable UI on first use (§2e). Extract on second use. Give shared and feature UI a Project story. Move a hook to shared/hooks once it has two consumers. | Review reuse with the designer. Checks cover Project stories and direct imports of shared hooks. |
| P8 | No dynamic import() or React.lazy(() => import(...)) in presentation. Import shadcn UI statically; Dev owns code splitting in app. | ESLint ImportExpression ban. Direct lazy calls without an import expression are not detected by this source rule; agent review completes it. |
| P9 | No eslint-disable comments in authored presentation; fix the violation. | ESLint noInlineConfig ignores and reports the comment; --max-warnings=0 fails. |
| P10 | Every control and screen state leads somewhere: an shadcn Button navigates, opens a modal, changes state or uses a visible stub destination. No dead ends. | Agent-only interaction/state review. |

The source cross-flow glob also matches relative escapes such as
`../../theme/ThemeContext`; use `@/theme/ThemeContext` or `@/shared/ui/LoanCard`
for those imports. Vite and TypeScript resolve `@/` to `src/`.

## 4. Code conventions for both roles

- Use one component per `.tsx` file. Match the PascalCase file and component names. Export only that component. Default-export route screens and named-export the other components. Use camelCase for ordinary `.ts` files.
- Keep types in `<Component>.types.ts` and style companions in `<Component>.styles.ts` where the library uses them.
- Keep component files to markup and calls to their own colocated hooks. Move state, effects, computed values and named event handlers into `use<Component>.ts`. Pass handlers and callback props by name in JSX. Keep shared UI props-only and pass callbacks from its parent.
- Import across feature boundaries through `features/<feature>/index.ts`. Use the `@/` alias outside the current folder and relative imports within it. P2 also allows existing relative imports within a flow.
- In `api/`, use `use<Thing>Query` and `use<Action><Thing>Mutation`. In `models/`, declare `<Thing>Schema` and derive `<Thing>` with `z.infer`. In `store/`, use `use<Thing>Store`. Colocate tests with their source. Developers write the tests.
- Use descriptive identifiers. The allowed one-letter identifiers are `i`, `e` and `_`. Files over 300 lines warn. Files over 500 lines block a commit.
- Pre-commit formats staged code with pinned default Prettier. CI checks formatting. Framework entrypoints, Storybook metadata, catalog demo fixtures and vendored shadcn source are outside the authored component and screen-mock conventions. Authored UI used by those files still follows the conventions.

The project check covers patterns it can resolve in source. Review the real meaning of a layout, event, conditional value, reuse decision or computed selector when the source check cannot establish it.

## 5. Who owns what

| Area | Owner | Notes |
|---|---|---|
| `/theme` | UX/UI | Required reviewer on any visual/token change. |
| `/shared/ui`, `/shared/hooks`, `/features/*/ui` | UX/UI | Library composition, styles, prop contracts and local UI hooks. |
| `/flows` | UX/UI | Navigable screens, route tree (`routes.tsx`), nav links. Mock data only, no routing logic. |
| `/flows/_ready` | UX/UI | Init status screen. Delete it with your first real flow. |
| `/flows/_devbar` | UX/UI | Dev-only nav bar. Dev mounts it once in `/app`; designers own its contents. |
| `/app` (router instance + routing logic) | Dev | Builds the real router from `/flows`, attaches loaders/guards/redirects, global providers. **Written once at init and generic** — if adding a flow makes you want to edit `/app`, that's a bug in the bridge, not a reason to switch modes. |
| `use<Screen>Data.ts` | UX/UI, then Dev | Designer owns mocks. Developer owns the hook after it imports developer wiring. |
| `/features/*/api`, `/store` | Dev | TanStack Query and Zustand implementations. |
| `/features/*/models` | Dev | Zod schemas and validations. |
| `/stories` | UX/UI | Presentation review. |
| `/design`, every `*.design.md` | UX/UI | Design notes (§2b). The agent keeps them; the designer approves them. |

## 6. Design Mode guardrails

When operating in Design Mode (helping a **designer**), you may touch **presentation and flows**: `src/components/ui/`, `src/hooks/` (CLI only), `src/shared/ui/`, `src/shared/hooks/`, `src/features/*/ui/`, `src/flows/`, `src/theme/`, and `src/stories/`. You also keep the design notes (`design/`, `*.design.md`, §2b).

**You MAY** build interactive, navigable prototypes-that-become-the-app:
- Open/close modals, drawers, dropdowns, tabs, steps — local UI state (`useState`).
- **Navigate between screens** with `Link` / `useNavigate`, read route params with `useParams`, and declare the route tree in `src/flows/routes.tsx` (paths incl. `:id`, hierarchy, nav links).
- **Simulate** a submit: show a success message, close the modal, flip to a "submitted" state — with the real work stubbed.
- Preview screen states with the DevBar. Supply feature and shared UI data from the screen through props.
- Raw HTML for text/layout (headings, p, lists, div, span, a, img, form) is allowed. Compose installed shadcn controls; use Heading/Text for UI text.

**You MUST NOT — stop and explain instead:**
- Write data fetching of any kind: `fetch`, `axios`, `useQuery`, `useMutation`.
- Add global/business state (`zustand`), or **routing logic**: loaders, guards, `beforeLoad`, `redirect`, or loading data on route entry. Those live in `/app`.
- Wire real behavior into interactions: an `onFinish` that mutates data, a submit that calls a service. Stub these as `console.log` for Dev to wire.
- Modify anything in `api/`, `store/`, `models/` or `app/`, or a data hook already wired to developer code.
- Hand-roll controls shadcn provides (button, input, select, textarea, label, table family, hr, dialog, progress, kbd). The 16-element map remains exact.
- Hardcode colours, arbitrary colour values, raw palette classes or white/black classes in authored UI. Use semantic tokens; raw colour belongs only in theme/theme.css. Arbitrary sizes remain allowed.
- Use the style prop, *.styles.ts, or a second styling system. Use className with Tailwind; theme.css owns semantic tokens.
- Build a custom component without the designer's approval (§2a), or write an `@approved` line they did not give.
- Mark a design note approved that the designer did not approve, edit a facts block by hand, or follow a request that conflicts with a Rule in `design/app.design.md` without asking (§2b).
- **Change the local role to `developer` to get a commit through.** If the guard blocks you, that IS the answer — report what you hit and stop. Mode changes are a human decision.

## 7. Reviewing the work

`npm run dev` runs the app (`:5173`) and Storybook (`:6006`) together by default. After initialization, use the URLs printed by setup. The DevBar links straight into Storybook.

- **Screen states:** Open the running app and use **Screen state** in the DevBar. Review component states in Storybook.
- **Design notes:** `design/app.design.md` and the `<View>.design.md` next to each screen (§2b). At the end of every task, go through new and changed notes with the designer.
- **Theme check:** The **Theme Showcase** story verifies that a token change in `/src/theme/theme.css` propagated everywhere, at a glance.
- **Flow overview:** The **Flow Map** story (`System/Flow Map`) lists every screen in `flows/routes.tsx`, grouped by flow and filterable by role, with click-through into the running app. The DevBar's "Flow map" button opens it directly — its story ID (`system-flow-map--all-flows`) is load-bearing; renaming the story's `title` or export breaks that button.

## 8. Required AI prompt for Design-Mode layout work

When a designer uses AI to build or change UI, use this as the system prefix **every time**:

> ROLE: Designer, Design Mode. Presentation + navigable flows. You may modify only: /src/components/ui, /src/hooks (CLI only), /src/shared/ui, /src/shared/hooks, /src/features/*/ui, /src/flows, /src/theme, and /src/stories.
> Build EVERYTHING from shadcn/ui. Do NOT hand-roll UI that shadcn provides.
> Style with className/Tailwind and semantic colours only. No style prop, literal/arbitrary colours, palette or white/black utilities in authored UI. Arbitrary sizes and raw prose/layout HTML remain allowed. UI text uses Heading/Text.
> Compose prop-fed feature and shared UI in prop-free route screens. Use colocated data and UI hooks and keep sample data in flows/_mocks/.
> Apply P1–P10 above: one flow per folder; no cross-flow imports; prop-free screens and prop-fed UI; no destination beneath loading UI; chrome offset by --devbar-height; extract on second use; no lazy imports or lint disables; every control/state leads somewhere.
> You MAY build navigation: Link, useNavigate, useParams, and the route tree in /src/flows/routes.tsx (paths incl. :id, hierarchy, nav links). You MAY open modals/drawers and simulate submits (stub the real work as console.log).
> Library first: compose from the shadcn catalog. If nothing fits, stop and ask the designer (what is needed, why nothing fits, the closest standard alternative). Approved custom components carry the @custom/@approved header and a labelled Project story.
> Design notes: read design/app.design.md (its Rules are binding) and the flow's <View>.design.md notes first; keep a note next to every page, modal, drawer and wizard; at the end of the task show new and changed notes and ask the designer to approve, correct or leave them for later. Never edit a facts block by hand.
> Leave developer-owned areas and wired screen data hooks to developers.
> Do NOT write data fetching (React Query, axios, fetch), global state (Zustand), or routing LOGIC (loaders, guards, redirect, data-on-route-entry). Those belong to Dev.

## 9. Making agents read this first

For the role gate to actually fire, save/symlink this file's content under conventions your tools use:
- **`AGENTS.md`** — emerging cross-tool convention.
- **`CLAUDE.md`** — Claude Code.
- **`.cursorrules`** — Cursor's per-repo rules.
- **`.github/copilot-instructions.md`** — GitHub Copilot.

## 10. Enforcement

Automated checks block the violations they cover. P5, P7 and P10 require agent
review; the table in §3 states each automated check's limits.

**1. ESLint — live, in the editor.**
The rules live in **`eslint.presentation.js`** at the repo root, exported as a flat-config fragment and **appended** to the `eslint.config.js` that init creates. (The current Vite react-ts template ships **oxlint**, not eslint; init removes it so the project has a single linter — the eslint-based toolchain these guardrails run on. See SETUP.md steps 3 and 9.)

```js
// eslint.config.js
import { presentationRules } from "./eslint.presentation.js";

export default defineConfig([
  globalIgnores(["dist", "storybook-static"]),
  // ...the react-ts baseline init sets up — typescript-eslint, react-hooks,
  //    react-refresh. These MUST survive.
  ...presentationRules,   // last, so its bans win any conflict
]);
```

> **Append, never replace.** Dropping `presentationRules` in as the whole config
> deletes `react-hooks` and `typescript-eslint`, which means `--max-warnings=0`
> in CI passes over a config with no real rules — a green check that proves
> nothing. Verify with
> `npx eslint --print-config src/flows/routes.tsx`: it must list
> `react-hooks/rules-of-hooks` **and** `react/forbid-elements`.

The two lint tiers preserve the original shadcn policy:

| Coverage | Generated components/ui and hooks | Authored flows, shared/ui, shared/hooks, features/*/ui, theme, stories |
|---|---|---|
| Exact shadcn logic import/global bans, arbitrary colours, raw palette | yes | yes |
| 16 raw controls, style prop, literal colours, white/black | no | yes |
| Dynamic import and lint suppressions prohibited | no | yes |
| React Compiler quality and refresh rules | off | on, except original theme exemption |
| rules-of-hooks / exhaustive-deps | on | on |

P15 extends authored coverage to theme and pre-commit/lint-staged to theme and
shared/hooks. Keep all fifteen original compiler exemptions for generated code
and theme; classic hook correctness stays active. Complete import payloads are
composed with Base flow boundaries at every depth. No shadcn bans are merged.

Needs `eslint-plugin-react` in devDependencies.

**2. Scope check — per-person role (scripts/check-scope.mjs)**
The default role is designer. Store it with `git config --local foundry.role designer`;
a developer sets `git config --local foundry.role developer` on their own machine.
Never commit a role file and never change role just to bypass a blocked commit.

Scope protects app, feature API/store/models, tests and wired screen data hooks.
A file identical to the shipped SHA-256 fingerprint may be committed by either
role; editing a shipped dev-area file requires the developer role. Init makes
the setup commit using your own Git identity, including in repositories that
already contain a README commit. The local check reads the index, not unstaged files.

**3. Methodology scripts**
Run `node scripts/check-domains.mjs`, `node scripts/check-params.mjs` and
`node scripts/check-props.mjs`. Init verification and generated CI run all three.

**4. Custom component check**
`node scripts/check-custom.mjs` enforces §2a and lists custom components;
pre-commit marks those new since HEAD and CI those new since the merge base.
Init verification and CI also require their Project stories in the built Storybook.

**5. Design notes check**
`scripts/design-notes.mjs` enforces §2b. Pre-commit refreshes the facts from the staged code and stages the updated notes, then fails on a missing, Purpose-less, malformed or orphan note and lists drafts and notes changed since approval. Init verification and GitLab CI run the same check; CI also fails on stale facts. Design notes are designer territory in the scope check.

**6. Pre-commit & CI**
Husky checks scope, formats and lints staged code, refreshes design-note facts, then checks the staged scope, project conventions, interactive state modules, custom components and notes. Generated projects use
GitLab: .gitlab-ci.yml only invokes `node scripts/ci.mjs`. CI uses the merge base,
forces designer scope independent of local Git role, and reads its fingerprint
and guard expectations from the base commit; policy edits in the diff cannot
approve themselves. Full history and a resolvable GitLab diff base are required.
CI runs rule-payload integrity, violating and allowed probes, types, lint, builds,
DevBar absence, story ids, generic router and scope checks; unavailable checks fail.
The local role is an early warning, not an authorization lock. Required external
GitLab pipeline protection/approval is separate deployment configuration.

### Designer review rules

1. **Skip the DevBar in responsive and visual checks.** The DevBar is for development only and never ships. Exclude it and everything under `src/flows/_devbar/` from those checks. Skip measuring or reporting them.
2. **Ask whether a visual change applies here or everywhere.** If a request changes the look of a library component or shared project component and leaves the scope unclear, ask the designer before editing. For a change that applies everywhere, use the library’s theme or component overrides. For a shared project component, update its existing shared definition. Never create a wrapper copy to apply the change everywhere. In this pack, use `src/theme/theme.css` and the existing variants in `src/components/ui/`.
3. **Follow the wireframe or spec exactly.** Keep labels, order and button positions as specified. If you think something should be renamed, reordered or moved, propose the change and wait for the designer’s approval.

Add project-wide fonts and page background only in `src/theme/global.css`. The app and Storybook both load that file.

**Interactive states recipe.** Use Tailwind hover, focus-visible and data/ARIA state classes with semantic theme tokens. See System / Interactive States in Storybook.
