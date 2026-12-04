# ShowScreen

Status: approved 2026-12-04 · 790d046f7c22

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ShowScreen (`src/flows/content/ShowScreen.tsx`)
- **Kind:** page
- **Route:** `/shows/:id` (sample `/shows/hawks-film-room`)
- **Flow:** Content
- **Role:** fan
- **Opened from:** BrowseScreen (link); ContinueListeningScreen (navigate); EpisodeScreen (link); EpisodeScreen (navigate); HistoryScreen (navigate); HomeScreen (navigate); HostScreen (link); HostScreen (navigate); LibraryScreen (navigate); NewsScreen (navigate); PlayerScreen (link); PlayerScreen (navigate); QueueScreen (navigate); TeamScreen (link); TeamScreen (navigate); TileScreen (navigate)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); HostScreen (link to `/hosts/${…}`); PlayerScreen (link to `/player`); ShortsScreen (link to `/shorts/${…}`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); TeamScreen (navigate to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, not-following, following, loading, error
- **Data:** `useShowScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The page of one show (E3-11): a fan checks what the show is, plays the latest episode or follows it, and browses its episodes, shorts and hosts. Reached from show tiles, episode ⋯ "Go to show", the player and search.

## Behaviour for developers
- Back: returns to where the user came from; with no history, goes to Home. ⋯ menu: Go to <team> (team shows only; the one Go to arrow, PO decision 2026-12-03), Share (the phone's share sheet through the Web Share API; on desktop the link is copied with the toast "Link copied"), Unfollow (only while following; opens the Unfollow sheet).
- Play latest: plays the newest episode; the button turns into Pause while it plays and the mini-player shows it. Tap again to pause. When the newest episode was started (or is loaded and paused) the label reads Resume and it continues where the fan left off.
- Follow / ✓ Following: same rules as everywhere (PD-21). Follow → toast "Followed <show>"; ✓ Following → Unfollow sheet → toast "Unfollowed <show>".
- Description: one line + More; More expands the full text in place, Less collapses it.
- Shorts shelf of this show (hidden when it has none), host circles → /hosts/:id, episodes with progress (shared EpisodeRow).
- Episodes sort: Newest (default) / Oldest, toggled by the control at the right of the Episodes heading.
- After scrolling past the hero the top bar shows, on the shared progressive blur (D19), a cover thumbnail, the title and, while not following, a "+ Follow" pill.
- States: default (not following), following, loading (skeletons), error (text + Retry). Unknown id → "Couldn't find this show".
- Play latest (PO decision 2026-12-03): plays the newest episode the fan has not finished; finished episodes are skipped. The prototype has no finished episodes, so it always plays the newest.

## Why this shape
- The compact top bar sits on the shared progressive blur, not a solid fill (PO 2026-12-03): the page stays visible under the bar and under the status bar, and every top bar in the app looks the same. Over the hero only Back and the more button show, on glass, so the imagery runs up under the clock.
- Share opens the phone's own share sheet (shared useShare, PO 2026-12-03): fans send links through their messengers; the sheet already offers Copy. Desktop browsers have no share sheet, so there the link is copied.
- Resume instead of Play latest once the newest episode is started (PO 2026-12-03): the label says it continues rather than restarts.
- Show = product (PD-26): a centred square cover on a blurred backdrop of itself, the convention fans know from podcast apps. It looks nothing like the team's full-bleed video or the host's circle.
- Title is capped at 2 lines so long names never push the actions off the first screen.
- Play latest and Follow are side by side and equal width because they are the two equal reasons to open a show. Play latest is primary (white) since listening is the product.
- Hosts are circles because they are people; the same circle is the host page's portrait.
- The sort control sits at the right of its heading, as in Library.
- Text emphasis (D25 levels, T-033): the show title is the focus. "Episodes" and episode titles are content (88%); the description stays utility (72%) with More at content so it reads as tappable.

## Dropped alternatives
- Collapsing the Follow button into a ✓ badge like on the team page: the cover has no crest corner to hold it, and the two-button row would become unbalanced.
- Episodes first, shorts and hosts last (first wireframe frame): the card and the scrolled frame put shorts and hosts before the episode list.

## Open questions
- None.
