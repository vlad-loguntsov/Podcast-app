# ShortsMoreSheet

Status: approved 2026-12-03 · 7d3dab9c9464

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ShortsMoreSheet (`src/flows/shorts/ShortsMoreSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over ShortsScreen)
- **Flow:** Shorts
- **Role:** fan
- **Opened from:** ShortsScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `shortTitle: string`; `sourceName: string`; `poster?: string`; `onGoToSource: () => void`; `onNotInterested: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
The secondary actions for the short on screen (PD-18 top-left ⋯), kept off the video so the viewer stays clean: jump to where the short came from, or tell the app you don't want this kind of short.

## Behaviour for developers
- Opens from ⋯ in the viewer's top bar. ⋯ is disabled on the end cards (no short on screen).
- Header: the short's poster as a small vertical thumbnail, title = short title, description = source name.
- Two soft-fill cards: Go to <source> first; Not interested alone on the second card. Not interested is not destructive (nothing is deleted), so it keeps the neutral colour.
- The Go to tile is the one Go to arrow, for teams and shows alike (PO decision 2026-12-03); the screen no longer passes the source kind.
- "Go to <source>": closes the sheet and opens the source page (`/shows/:id` or `/teams/:id`).
- "Not interested": closes the sheet, removes the short from the current feed (the next one slides into place) and shows the toast "Got it. You'll see fewer shorts like this." Simulated: nothing is stored.
- Swipe down or tap outside: closes, nothing changes.
- Not interested (PO decision 2026-12-03): the toast offers Undo, as for news (D20).

## Why this shape
- A bottom sheet, like the episode ⋯ sheet (EpisodeActionsSheet): same look, same row height, so ⋯ means the same thing everywhere.
- Only two actions. Share, report, save and like are out of scope for Shorts (PD-18), so the sheet stays short and doesn't promise features we don't have.
- "Go to <source>" names the place, because a short can come from a show or a team (PD-27) and a generic "Go to show" would be wrong for team shorts.
- Go to uses an arrow (PO 2026-12-03), the same icon on every Go to row in the app: the row is about going somewhere, and the name already says team or show.
- T-038: grouped by meaning (D22): going somewhere and changing the feed are different kinds of action, so they sit on separate cards. The external-link icon read as leaving the app; the tile now shows what the source is, as in Episode actions and Follow actions.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.
- Text emphasis (D5 levels, T-033): the short's title in the header is the focus; action rows are content (88%) through the shared sheet row style.

## Dropped alternatives
- A dropdown menu under ⋯: small tap targets over moving video; the sheet matches the rest of the app.
- A shield (team) or mic (show) tile on Go to (before 2026-12-03): replaced by the one Go to arrow.
- A long press on the video to open this sheet: on Shorts a press already means pause (PO 2026-12-03 skips Shorts from the long-press rule).
- Putting "Not interested" on a long press: hidden, nobody finds it.

## Open questions
- None.
