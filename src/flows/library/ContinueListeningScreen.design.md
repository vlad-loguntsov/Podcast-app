# ContinueListeningScreen

Status: approved 2026-12-04 · cc1cc8ceb0e3

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ContinueListeningScreen (`src/flows/library/ContinueListeningScreen.tsx`)
- **Kind:** page
- **Route:** `/library/continue`
- **Flow:** Library
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); PlayerScreen (link to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); a computed address (link); a computed address (navigate)
- **States:** default, empty
- **Data:** `useContinueListeningScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose

The full list of episodes the fan has started but not finished (E3-5), reached from the "Continue listening" pinned row in Library. They pick one up where they left off.

## Behaviour for developers

- Back: returns to where the user came from; with no history, goes to `/library`.
- Rows: shared EpisodeRow, most recently played first, with the listening progress bar and the time left ("16 min left") at the right end of the meta line.
- Play: resumes the episode in the mini-player at its progress (simulated). Row tap → `/episodes/:id`. ⋯ → shared Episode actions sheet (Resume · Play next · Add to queue · Go to show · Share · Remove from queue · Remove from Continue listening; a queued episode has Remove from queue and no Add to queue). Remove from Continue listening takes the row out; toast "Removed from Continue listening" with Undo brings it back. The list shows its empty state once the last row is removed.
- An episode finished elsewhere leaves this list (dev).
- States: default; empty ("Nothing in progress" + one line, text only).

## Why this shape

- The same episode row as every feed (PD-21), so progress and time left look identical everywhere; only the right-end value changes from duration to time left.
- A separate page, not an inline shelf in Library (SITEMAP Q4): Library stays short and the full list has room.
- Empty state is text only: the fan can't add to this list, they just start an episode (PD-27).
- Text emphasis (D25 levels, T-033): the page title is the focus; episode titles are content (88%) through RowTitle's default, meta and time left are meta (48%).

## Dropped alternatives

- Horizontal cards: a vertical list scans faster and shows progress better.

## Open questions

