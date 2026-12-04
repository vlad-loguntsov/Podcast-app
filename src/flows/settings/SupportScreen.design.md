# SupportScreen

Status: approved 2026-12-04 · cf6e72f9516a

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** SupportScreen (`src/flows/settings/SupportScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/support`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** PlayerScreen (link to `/player`); a computed address (link); a computed address (navigate)
- **States:** default
- **Data:** `useSupportScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
Support (E5-4): the fan finds a quick answer or writes to support.

## Behaviour for developers
- Support address row (envelope icon, the address as the label); tapping opens the mail app (`mailto:`). Helper line: usual reply time.
- "Common questions": an accordion, one answer open at a time; tapping an open question closes it.
- State: `default` only (per card).
- Back chevron: back, or `/settings`.

## Why this shape
- The email row comes first because the spec asks for it; the FAQ below answers the usual questions before people write.
- An accordion keeps five questions scannable on one screen.
- Text emphasis (D25 levels, T-033): the page title is the focus; "Common questions" is a content heading (88%); the link rows are utility (72%), as in Settings.

## Dropped alternatives
- In-app chat: not in the spec and needs a backend.
- A contact form: the spec says mailto.

## Open questions
- None.
