# EpisodeScreen

Status: approved 2026-12-04 · 5cc32b084e4c

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** EpisodeScreen (`src/flows/player/EpisodeScreen.tsx`)
- **Kind:** page
- **Route:** `/episodes/:id` (sample `/episodes/e03`)
- **Flow:** Player
- **Role:** fan
- **Opened from:** BrowseScreen (link); ContinueListeningScreen (link); HistoryScreen (link); HomeScreen (link); HostScreen (link); LibraryScreen (link); NewsScreen (link); PlayerScreen (link); ShowScreen (link); TeamScreen (link); TileScreen (link)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); HostScreen (link to `/hosts/${…}`); PlayerScreen (link to `/player`); PlayerScreen (navigate to `/player`); ShowScreen (link to `/shows/${…}`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, video, error, loading
- **Data:** `useEpisodeScreenData()` returns `EpisodePageData`
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The episode page (E3-4, E3-5, E3-7): what one episode is about before the fan plays it. Reached from any episode row (the row itself, not its Play) and the player's ⋯ → Episode page. The fan reads the notes, sees hosts and the show, follows the show, and starts the episode or queues it.

## Behaviour for developers
- Nothing plays until Play. Whatever plays now continues in the mini-player above the tab bar (its Play/Pause works; tap opens the player).
- Back chevron (glass circle, stays at the top while scrolling): back to where the fan came from; with no history, Home.
- Artwork 224 px centred on the blurred-artwork background; video episodes show the 16:9 poster edge to edge with a round Play over it (same action as Play).
- Title block as in the player: title, show (→ /shows/:id), team tag (→ /teams/:id), compact "+" Follow (toast "Followed"; ✓ → "Unfollow <show>?" sheet → toast "Unfollowed <show>").
- Play (pill, accent from the cover): reads Resume once the episode is started. Toast "Playing <title>", opens the player with this episode first.
- Date · duration next to Play; ⋯ → shared episode actions sheet (Resume or Play, Play next, Add to queue unless queued, Go to show, Share, Remove from queue when queued, Remove from Continue listening when started). Share is how this page is shared.
- Started episodes show the listening progress and the time left under the Play row (E3-5).
- Below: About this episode (3 lines, More/Less), Hosts (→ /hosts/:id), From the show (card → /shows/:id, with Follow), More episodes of the show (row → its episode page, Play → plays it, or Pause on the one playing in the mini-player, ⋯ → actions).
- States: `default`; `video` (a video episode); `loading` = skeleton artwork, title, Play and notes; `error` = "Couldn't load this episode" + Retry (shows the page). An unknown id also shows the error state.

## Why this shape
- Back stays pinned on glass over the shared progressive blur, reaching up under the status bar (PO 2026-12-03), so the blurred artwork and then the page run under the clock instead of a black strip.
- Same template as the player's scroll part (PD-17), so the episode looks the same before and while it plays; only the top differs (one Play pill instead of the transport row, because nothing plays yet).
- A labelled "Play" pill rather than the round player button: on a page that does not play, the action has to say what it does. For a started episode it says Resume (PO 2026-12-03), so the fan knows it continues at the progress bar below rather than starting over.
- Share sits in the ⋯ sheet, not as a separate header button: one place for every episode action, the same as on rows.
- The artwork is smaller than in the player so the title, Play and the start of the notes fit on the first screen above the mini-player.
- Tab bar and mini-player stay (pushed page): the fan is browsing, not in the player sheet.
- Date and duration sit next to Play, not under "About this episode", so they are not shown twice.
- Text emphasis (D25 levels, T-033): the episode title is the focus. "About this episode", the show row name and More are content (88%); meta and notes timestamps stay lower.

## Dropped alternatives
- Autoplay on open: would interrupt what is playing now (PD-17).
- Transport controls on the page: there is nothing to control until Play.

## Open questions
