# FollowActionsSheet

Status: approved 2026-12-03 · 4ed6c1f0c4da

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** FollowActionsSheet (`src/flows/library/FollowActionsSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over LibraryScreen)
- **Flow:** Library
- **Role:** fan
- **Opened from:** LibraryScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `kind: "team" | "show"`; `name: string`; `meta: string`; `image?: string`; `monogram: string`; `onPlayLatest?: () => void`; `onOpen: () => void`; `onShare: () => void`; `onUnfollow: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

Actions on one follow in Library (PD-25), opened from ⋯ or a long press on a follow row: play its newest episode, open its page, share it, or start unfollowing.

## Behaviour for developers

- Header: the team crest or show cover, name and meta line, so the fan sees which follow they act on.
- "Play latest" (PO decision 2026-12-03), first, on its own card: plays the follow's newest episode through the simulated playback; for a team that is the newest episode across all its shows. The sheet closes, the mini-player shows the episode (playing) and a toast says "Playing <episode>". If that episode is already playing, it keeps playing. Left out when the follow has nothing to play. Data: `latestByFollow` in the Library data hook (catalog order is newest first); Dev: the newest episode per follow from the catalog service.
- "Go to team" / "Go to show" (arrow tile, PO decision 2026-12-03: the one Go to icon everywhere): closes and goes to `/teams/:id` or `/shows/:id`.
- "Share": closes and opens the phone's share sheet with the team or show page (or "Link copied" on desktop).
- "Unfollow" (last, on its own card, destructive colour): closes this sheet and opens the Unfollow confirm sheet; nothing changes until the fan confirms there.
- Opens from ⋯ or a long press on the row (PO decision 2026-12-03): 450 ms, cancelled by moving more than 8px, no text selection, the click after it is swallowed, the row's press highlight while held (the same helper as episode rows).
- Swipe down, tapping outside or Escape: closes.

## Why this shape

- Unfollow is the second of two deliberate steps (⋯ here, then confirm), never one tap (PD-25, E3-1).
- Unfollow sits last on its own card in the destructive colour (PO 2026-12-03, T-030): every destructive row in a sheet looks the same; it still only opens the confirm.
- Play latest comes first, on its own card, like Play in Episode actions (PO 2026-12-03): the quickest way to hear a team without opening its page, and the most common thing a fan wants from a follow. For a team it takes the newest episode across all its shows, because the fan follows the team, not one of its shows.
- Go to comes next; the sheet repeats the row tap so the menu is never only about leaving.
- T-038: "Open team" with an external-link icon read as leaving the app. It now uses the words of the other sheets ("Go to team", "Go to show"), and Share joins it, the same pair the team's About sheet has, so the menu is not a lone row above Unfollow. Since 2026-12-03 the icon is the one Go to arrow (PO: an arrow, not a mic or a shield), so every Go to row in the app reads the same.
- Unfollow hands over to the Unfollow confirm, which now shows this same crest or cover and the full name, so the two steps read as one story.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.
- Text emphasis (D5 levels, T-033): the follow name in the header is the focus; action rows are content (88%) through the shared sheet row style.

## Dropped alternatives

- Shield (team) and mic (show) tiles on Go to (T-038): replaced by one arrow (PO 2026-12-03).
- Play latest inside the Go to card: playing and going somewhere are different kinds of actions, so they get their own cards, as in Episode actions.
- "Open team" with an external-link icon (before T-038).
- A dropdown menu next to ⋯: a sheet is the phone convention for item actions here (Episode actions use one too).
- Unfollow muted grey (before T-030): the PO asked for destructive actions in the destructive colour everywhere.

## Open questions

- None.
