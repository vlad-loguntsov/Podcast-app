# HostScreen

Status: approved 2026-12-04 · 5c59849faf9c

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** HostScreen (`src/flows/content/HostScreen.tsx`)
- **Kind:** page
- **Route:** `/hosts/:id` (sample `/hosts/mateo-torres`)
- **Flow:** Content
- **Role:** fan
- **Opened from:** BrowseScreen (link); EpisodeScreen (link); PlayerScreen (link); ShowScreen (link); TeamScreen (link)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); PlayerScreen (link to `/player`); ShowScreen (link to `/shows/${…}`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useHostScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
A host's profile (E3-12): who presents the shows, what they host and their latest episodes. Fans reach it from host cards on team and show pages. There is no host follow (PD-26): following happens on the shows.

## Behaviour for developers
- Back: returns to where the user came from; with no history, goes to Home. ⋯ menu: Share (the phone's share sheet through the Web Share API; on desktop the link is copied with the toast "Link copied").
- Bio: two lines + More; More expands in place, Less collapses.
- Shows: square cards with "+" Follow / ✓ (asks to unfollow, same sheet and toasts as everywhere). The card opens /shows/:id.
- Latest episodes: up to 6 from the host's shows, shared EpisodeRow; Play swaps the mini-player, ⋯ opens the shared Episode actions sheet (see EpisodeActionsSheet: Resume for started episodes, Remove from queue for queued ones, Share, Remove from Continue listening).
- After scrolling past the portrait the top bar shows, on the shared progressive blur (D19), a small portrait and the name.
- States: default, loading (skeletons), error (text + Retry). Unknown id → "Couldn't find this host".

## Why this shape
- The compact top bar sits on the shared progressive blur, not a solid fill (PO 2026-12-03): the page stays visible under the bar and under the status bar, and every top bar in the app looks the same. At the top of the page only Back and the more button show, with no glass, because there is no imagery behind them.
- Share opens the phone's own share sheet (shared useShare, PO 2026-12-03): fans send links through their messengers; the sheet already offers Copy. Desktop browsers have no share sheet, so there the link is copied.
- Host = person (PD-26): a plain background with a large round portrait, no imagery behind it and no plate, so it is visibly not a team or a show.
- Shows are square cards, the same shape as show covers everywhere, with Follow on each: the host page sends fans to the thing they can follow.
- No Follow for the host itself (PD-26 decision); Library has no Hosts filter.
- Text emphasis (D25 levels, T-033): the host name is the focus. Section headings and show titles are content (88%); the bio stays utility (72%) with More at content.
- Typical objects rule (PO, T-036): show cards use RowTitle for the title (content level) and the meta level for "Daily" or the show's category, the same size and colour as the episode rows below them.

## Dropped alternatives
- Host follow (recommendation B in PD-26): rejected by the PO.
- Shows as rows: square cards keep the "show = square" language.

## Open questions
- None.
