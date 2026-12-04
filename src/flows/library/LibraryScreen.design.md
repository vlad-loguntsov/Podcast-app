# LibraryScreen

Status: approved 2026-12-04 · d66e973e0206

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LibraryScreen (`src/flows/library/LibraryScreen.tsx`)
- **Kind:** page
- **Route:** `/library`
- **Flow:** Library
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** BrowseScreen (navigate to `/browse`); EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); FollowActionsSheet (opens it); PlayerScreen (link to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, no-follows, loading, error
- **Data:** `useLibraryScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose

The fan's own shelf (E3-1, E3-5, E3-7, PD-25): one tab that holds what they were listening to, what plays next, what they played, and everything they follow. They come here to resume an episode, check the queue, find something they played, or open a followed team or show.

## Behaviour for developers

- Header: "Library" + a search button. No streak chip here (it is on Home, Browse and Settings). The header has no solid fill: it sits on the shared ProgressiveBlur (strongest blur and darkness at the top, clear at its lower edge), so the list slides under it with no line. Sticky under the DevBar, reaching up under the status bar (D17).
- Library search does not look through the queue (PO decision 2026-12-03): the queue is one tap away on the pinned Queue row and short, and its episodes would repeat what the fan just put there.
- Search: the search button turns the header into the shared `SearchField` (focused, placeholder "Search your library") with Cancel at the right. While the field is empty the page stays as it is. With text, the page shows only matches, grouped Following (name, team or league; all follows, whatever chip is selected), Continue listening and History (episode title, show, team); empty groups are left out; the page jumps to the top when typing starts. Follow rows keep ⋯; episode rows keep Play (mini-player) and ⋯ (Episode actions sheet). No match: magnifier icon + "No results for “…” in your library" + what search looks through (PD-27, no button). Clear empties the field; Cancel closes search, clears the text and shows the library again. Search is not shown in loading and error.
- Pinned rows, always shown when loaded: Continue listening → `/library/continue` (summary = number of started episodes); Queue → `/player/queue` (summary = current mix and how many episodes are next); History → `/library/history`.
- Following: sort "Recent ⇅" at the right of the heading opens a menu Recent / A–Z (Recent = most recently followed first). Chips All · Teams · Shows filter the follows only; tapping the active chip keeps it. Sort and chips are hidden when nothing is followed.
- Follow row: crest (team, round) or cover (show, square), name, badge right after the name ("3 new" = episodes since last visit; or a context like "Playoffs", which wins over the count), meta line "Team · League" / "Show · Team". Row tap → `/teams/:id` or `/shows/:id`.
- ⋯ or a long press on the row (PO decision 2026-12-03: every object with ⋯ also opens on a long press; 450 ms, cancelled by moving, no text selection, the click after it swallowed) → Follow actions sheet (Play latest, Go to team/show, Share, Unfollow). Play latest plays the follow's newest episode in the mini-player (a team: newest across its shows) and closes the sheet. Unfollow → Unfollow confirm sheet → the row leaves the list + toast "Unfollowed <name>". Never one tap, no swipe. Follow rows in search results behave the same.
- A filter with no matches shows one muted line ("You don't follow any shows yet."). Unfollowing the last follow switches to the no-follows state.
- States: default; no-follows (pinned rows stay, then icon + "Follow teams and shows to see them here" + Browse → `/browse`); loading (skeleton rows); error (text + Retry).
- Mini-player shows the simulated now playing. It and the tab bar are hidden while the search field has focus (D6).

## Why this shape

- The library convention of music apps (PD-25): fans already know the pinned rows on top, then their collection.
- Library search filters only the fan's own things (follows, Continue listening, History), so it answers "where is that episode I was listening to" without sending them to Browse search and the whole network.
- Search is a button that expands into the field in place, not a pinned field: Library is mostly used to resume, and on a short page a permanent field would push the pinned rows down for a tool that fans with a handful of follows rarely need. The expanded field is the same shared SearchField as Browse search, and Cancel sits where it does there, so both searches behave alike. Results replace the page (instead of filtering each block in place) because the pinned rows and the chips mean nothing for a search.
- The streak left Library (PO): it is a Home thing (the daily listening habit); here the header slot is worth more as search.
- The header is a progressive blur instead of a solid bar (PO): the list fades under it with no hard edge, the title stays readable because the top of the gradient is close to the full background colour. Since PO 2026-12-03 it is the shared ProgressiveBlur used by every top bar, so Library no longer has a look of its own.
- Pinned row icons and follow avatars are centred on their two-line rows, so the rows read as single items, not as an icon tied to the first line.
- Pinned rows are neutral list rows with small muted icons and no dividers (PO): they are shortcuts, not content, so they must not shout over the follows.
- Queue opens `/player/queue`: one queue screen for the whole app, owned by the Player, so there is never a second, different-looking queue.
- Sort and chips sit with the "Following" heading, because they act on follows only; under the page title they read as filtering the pinned rows too (PO rule: controls next to what they belong to). The same rule puts "3 new" right after the name, not at the far edge.
- No Hosts chip: there is no host follow (PD-26).
- Unfollow takes two deliberate steps (⋯, then confirm): unfollowing hurts the network, so it must never be effortless (PD-25), but it stays possible (E3-1).
- Crest vs cover shape tells a team from a show at a glance, matching their pages (PD-26).
- Text emphasis (D25 levels, T-033): the page title is the focus. Continue listening, Queue and History are utility rows (72%), quieter than the follows they sit above, because they are shortcuts (PO: the Continue listening title was too loud). "Following" and follow names are content (88%), the filter chips utility, meta lines meta (48%).
- Typical objects (PO, T-034): follow rows and the pinned rows use the same two lines as every list row in the app: the title is `RowTitle` (15/20 semibold; content for follows, utility for the pinned shortcuts) and the meta line is small text (13/18) at the meta level, the size of the episode rows' meta. Before, the meta line was body size (15) and the titles medium weight, so Library rows looked like a different kind of row than the same team or show elsewhere.

## Dropped alternatives

- A search field pinned under the title (as in Browse): costs a row of space on a page used mostly to resume.
- Filtering each block in place while typing: the pinned rows and chips would stay on screen with nothing to say about the search.
- Streak chip in the header: moved out by the PO; it lives on Home.

- Swipe-to-unfollow: too easy to trigger, rejected by the PO (PD-25).
- Pinned rows as large tiles, or with dividers: rejected by the PO as too loud.
- Chips under the page title: they read as filtering the whole page.
- A separate `/library/queue` copy of the queue (SITEMAP v1): duplicates the Player's queue.
- Follows on a separate `/library/following` page (v1): merged here.

## Open questions

- None.
