# QueueScreen

Status: approved 2026-12-04 · b5b47687cefe

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** QueueScreen (`src/flows/player/QueueScreen.tsx`)
- **Kind:** page
- **Route:** `/player/queue`
- **Flow:** Player
- **Role:** fan
- **Opened from:** HomeScreen (navigate)
- **Exits:** EpisodeActionsSheet (opens it); PlayerScreen (navigate to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); a computed address (navigate)
- **States:** default, empty, loading, error
- **Data:** `useQueueScreenData()` returns `QueueData`
- **Custom components:** ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The queue (E3-7, PD-14): the content of what is playing now, in order. The fan sees what already played, what plays now and what comes next, starts any item, and manages items with Play next / Add to queue. Opened from the player's Up next ("Queue"), the Home deck's left control and Library.

## Behaviour for developers
- Sticky header "Queue" with a back chevron (back to where the fan came from; with no history, /player). Under it "Playing from <mix>".
- Transitions (D6, T-044): Queue is a pushed page from Home's Queue control, Library and the player's Up next. It slides in from the right over the dimmed page it came from and Back slides it out to the right. The whole player frame moves (it has no tab bar or mini-player to keep still). Tapping a row opens the player with a cross-fade (the player is a sheet). Off under reduced motion and after a browser-animated swipe.
- The sticky header includes the status-bar area (`--safe-top`): it sits at the very top, pads its title down by `--safe-top`, and stays there when the list scrolls. There is no empty band above or under it, and on the installed app the title never slides under the clock. "Jump to current" measures the header's real height (safe area included) to know when the current row is hidden.
- Order: history (played items) at the top, faded; the current item on a soft fill with a pulsing waveform over its cover and "Now playing · elapsed / total"; then "Next" and the upcoming items with their duration or time left at the right end.
- Opens scrolled so the current item is in view.
- "Jump to current" pill appears at the bottom when the current item is scrolled out of view (arrow up or down shows where it is); tap scrolls it back to the centre, the pill disappears.
- Tap a history or upcoming row: toast "Playing <title>" and the player opens with that episode. Tap the current row: opens the player.
- ⋯ or a long press on any row (PO decision 2026-12-03: 450 ms; moving cancels, the tap that follows is swallowed so the row doesn't also play, no text selection, the row highlights while held) → shared episode actions sheet: Play (as row tap; Resume when started), Play next (moves it to the top of Next, toast "Playing next"), Add to queue (moves it to the end, toast "Added to queue"; not for rows in Next), Go to show, Share, then for rows in Next Remove from queue (the row leaves Next; toast "Removed from queue" with Undo, which puts it back in its place) and for started episodes Remove from Continue listening. In the prototype changes last while the page is open (PD-27).
- An episode that can't be played is skipped automatically (E3-6): when its turn comes, a developer must move on to the next episode in the queue that can play. In the prototype every queued episode plays and this page shows no skip; the skip shows only in the player's `error` state.
- States: `default`; `empty` = "Nothing queued", "Add episodes with Play next or Add to queue.", button "Play your wave" (toast, opens the player); `loading` = skeleton rows; `error` = "Couldn't load the queue" + Retry (shows the queue).

## Why this shape
- Remove from queue lives in the shared ⋯ sheet, not as a swipe or an edit mode (PO 2026-12-03): the same sheet offers it wherever a queued episode appears, and Undo makes a mistaken tap cheap.
- History above, faded, with the list opening at the current item: the same model as mainstream players, so "what did I just hear?" is one scroll up and the future is below (PD-14, PD-22).
- One "Jump to current" pill instead of section tabs: the queue is one continuous list, the pill only appears when needed.
- Rows use cover, title and the meta line with the time at the right end, like feed rows (D7), but tap plays instead of opening the episode page: in a queue the intent is to play.
- The same row is the player's Up next (T-036), so the next episode looks identical in the player and here.
- Typical objects rule (PO, T-036): the title uses RowTitle like every list row (15/20 semibold, content level; focus on the current item) and the meta line ("Played · show", "Now playing · 8:24 / 24:00", the show) sits at the meta level at the small size, the same as the feed's episode rows. The current item stands out through its soft fill, waveform and full-white title, not a brighter meta line.
- No tab bar or mini-player: the queue belongs to the player sheet.
- Slides like every other pushed page (PO 2026-12-03, "the Queue button on Home doesn't have the smooth page slide"): Queue is a page with a back chevron, so it moves the way the chevron promises. It used to appear instantly because the slide lived only in AppScreen; the player frame now uses the same transition, not a second one.
- Header owns the safe area (PO wave 3 bug "strip under the header"): before, the page frame padded `--safe-top` above a header that stuck at the very top. At rest that left an empty band of background next to the header (28px plus the status bar on the installed app), and once scrolled the header stuck under the status bar with the page's padding gone. The same wrapper pattern as the Library header (pull up by `--safe-top`, pad it back) fixes both and needs no change to the shared ScreenHeader.
- Text emphasis (D25 levels, T-033): the page title and the current episode are the focus (full white); the other queued titles are content (88%), so the playing one stands out without a separate colour.

## Dropped alternatives
- Drag to reorder: not needed for this release (card T-011).
- A separate "History" page: history lives in the queue itself (PD-14).

## Open questions
