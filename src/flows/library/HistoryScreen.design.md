# HistoryScreen

Status: approved 2026-12-04 · 5b33363aea65

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** HistoryScreen (`src/flows/library/HistoryScreen.tsx`)
- **Kind:** page
- **Route:** `/library/history`
- **Flow:** Library
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** ClearHistoryDialog (opens it); EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); PlayerScreen (link to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); a computed address (link); a computed address (navigate)
- **States:** default, empty
- **Data:** `useHistoryScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose

Played episodes (E3-5, E3-7), reached from the "History" pinned row in Library, so a fan can find and replay something they heard.

## Behaviour for developers

- Back: returns to where the user came from; with no history, goes to `/library`.
- Groups: Today, This week, Earlier (empty groups are not shown). Each row is the shared EpisodeRow; the right end of the meta line is when it was played (time today, weekday this week, date earlier).
- Play: plays the episode again in the mini-player (simulated). Row tap → `/episodes/:id`. ⋯ → shared Episode actions sheet.
- "Clear" in the header (hidden when the list is empty) → Clear history dialog → the list empties, toast "History cleared". Clearing does not touch follows, queue or Continue listening.
- States: default; empty ("No history yet" + one line, text only).

## Why this shape

- Day groups are how people remember listening ("this morning", "earlier this week"), and they keep a long list scannable.
- Clear sits in the header, as in the wireframe, because it acts on the whole page; it asks first because it can't be undone.
- Same episode row as everywhere (PD-21).
- Text emphasis (D25 levels, T-033): the page title is the focus; day groups stay utility (72%), episode titles content (88%), meta lines meta (48%).

## Dropped alternatives

- Removing single items by swipe: no swipe actions in Library (PD-25), and nothing asked for per-item removal.
- Clear without a confirm: it's irreversible.

## Open questions

- None.
