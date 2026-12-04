# AboutScreen

Status: approved 2026-12-04 · 118b99bce815

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** AboutScreen (`src/flows/settings/AboutScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/about`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** PlayerScreen (link to `/player`); a computed address (link); a computed address (navigate)
- **States:** default
- **Data:** `useAboutScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
About (E5-3): app name, version and credits, for fans and for support conversations ("which version are you on?").

## Behaviour for developers
- App icon, name and tagline on top.
- Rows: Version (read-only, no chevron), Terms of Service → `/settings/legal/terms`, Privacy Policy → `/settings/legal/privacy`.
- Credits line at the bottom; no vendor or company names.
- State: `default` only.
- Back chevron: back, or `/settings`.

## Why this shape
- The standard About page: identity on top, facts in a grouped list, small print at the end. The legal rows repeat here because About is where many people look for them.
- Text emphasis (D25 levels, T-033): the app name is the focus; the link rows are utility (72%), values meta (48%), as in Settings.

## Dropped alternatives
- An open-source licences list: dev can add a row later.

## Open questions
- The app has no final name yet; "Podcast App" is a placeholder.
