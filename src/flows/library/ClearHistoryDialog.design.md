# ClearHistoryDialog

Status: approved 2026-12-04 · 40d0651462f3

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ClearHistoryDialog (`src/flows/library/ClearHistoryDialog.tsx`)
- **Kind:** modal (shadcn AlertDialog)
- **Route:** none (opens over HistoryScreen)
- **Flow:** Library
- **Role:** fan
- **Opened from:** HistoryScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `onConfirm: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

Confirm before wiping the listening history (E3-5), opened from "Clear" in the History header, because it can't be undone.

## Behaviour for developers

- Header: history icon tile in the destructive tint, "Clear history?", "This can't be undone."
- A soft card lists what goes (every played episode leaves History) and what stays (follows, queue, Continue listening).
- "Clear history" (solid destructive pill): empties the history (dev), closes, the page shows its empty state and a toast "History cleared".
- Cancel or Escape: closes, nothing changes. Tapping outside does nothing.

## Why this shape

- A centred alert dialog is the standard confirm for an irreversible action, the same pattern as Log out in Settings.
- What goes and what stays (follows, queue, Continue listening) on the same consequence card as Unfollow and Delete account (T-038), so fans don't fear losing more than the list.
- History has no artwork of its own, so the header keeps the 48px icon tile (history clock, destructive tint) that D22 allows for things that are not a team, show or person.
- The pill is solid destructive with dark text (T-038), the same treatment in every destructive confirm.
- Same tokens as the sheets (D22): popover fill, 28px corners, scrim, left-aligned header, the main action as a full-width pill on top and a ghost Cancel under it.

## Dropped alternatives

- A bottom sheet: sheets in this app hold choices; a single yes/no on a destructive action is an alert.
- Side-by-side buttons on a grey footer band (shadcn default, before T-030): looked foreign next to the sheets; stacked pills match them.

## Open questions

- None.
