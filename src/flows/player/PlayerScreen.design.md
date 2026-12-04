# PlayerScreen

Status: approved 2026-12-03 · 42bb9b3e6e27

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** PlayerScreen (`src/flows/player/PlayerScreen.tsx`)
- **Kind:** page
- **Route:** `/player`
- **Flow:** Player
- **Role:** fan
- **Opened from:** AboutScreen (link); BrowseScreen (link); ChangePasswordScreen (link); ContinueListeningScreen (link); EpisodeScreen (link); EpisodeScreen (navigate); HistoryScreen (link); HomeScreen (link); HomeScreen (navigate); HostScreen (link); LibraryScreen (link); NewsScreen (link); NotificationsScreen (link); PreferencesScreen (link); PrivacyScreen (link); QueueScreen (navigate); SettingsScreen (link); ShowScreen (link); SupportScreen (link); TeamScreen (link); TeamScreen (navigate); TermsScreen (link); TileScreen (link)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); HomeScreen (navigate to `/home`); HostScreen (link to `/hosts/${…}`); ShowScreen (link to `/shows/${…}`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, loading, error, empty, end-of-mix, video
- **Data:** `usePlayerScreenData()` returns `PlayerData`
- **Custom components:** PlayerVideo (`src/flows/player/PlayerVideo.tsx`)
<!-- facts:end -->

## Purpose
The full player (E3-4, E3-6, E3-8). The fan opens it from the mini-player or the Home deck to see what is playing, control it (pause, seek, skip, speed, previous/next), follow the show, and read about the episode without stopping playback. It is a full-screen sheet over the app: no tab bar, no mini-player.

## Behaviour for developers
- Layout top to bottom: collapse chevron · "Playing from" + mix name · ⋯ → artwork (or edge-to-edge 16:9 video) → title, show (→ /shows/:id), team tag (→ /teams/:id), compact "+" Follow → seek bar with the speed button at its right end, elapsed under the left end, remaining (−m:ss) under the right end → previous · −15 · Play · +30 · next → scroll part (Up next, About this episode, Hosts, From the show, More episodes).
- Opening from the mini-player is a morph (~350 ms, the app's sheet curve): the card grows into the player, its artwork-tinted fill becomes the player backdrop, the artwork flies from the card to the big artwork spot, the card's text and Play fade out and the player's content fades in. A team page's mix opens it with the same morph. Opening from anywhere else (Home deck, an episode page, a Queue row) is a cross-fade (D6 sheet pages, T-044); the morph never gets a slide or fade on top. Up next "Queue" slides the Queue page in from the right; Back from Queue slides it out over the player. Leaving the player by browser Back without the morph cross-fades.
- Collapse chevron: back to where the fan came from; with no history, Home (`/home`). It runs the morph in reverse: the player scrolls to the top, shrinks into the mini-player of the page below and the card's text fades back in. A page without a mini-player (Home with the deck in view) gets the player fading out over it.
- Swipe down from the top 60% of the player while it is scrolled to the top (travel over 110 px, mostly vertical) collapses it like the chevron. Touch only; not in video full screen.
- Reduced motion: opening and collapsing are a 200 ms cross-fade.
- Mini-player (shared, on every logged-in page except onboarding, Shorts, Queue and the player; on Home only while the deck is out of view): a sideways drag along the card seeks. The first movement decides (sideways = seek, up/down = page scroll); a short tap still opens the player and Play/Pause keeps its own tap. While dragging the card brightens and grows a touch, the listening line gets thicker and the show name gives way to "12:40 / 24:00". The line end moves as far as the finger (no jump on touch-down). Release commits the position, on Home and the episode page too; the click that ends a drag does nothing else. Elsewhere playback is simulated (PD-27): the line moves one second per second of the episode's length and playback stops at the end; Play then starts the episode over.
- ⋯ menu: Go to show, Go to team (only when the show has a team; league shows have none; both with the one Go to arrow, PO decision 2026-12-03), Episode page (/episodes/:id), Share (the phone's share sheet through the Web Share API; on desktop the link is copied with the toast "Link copied") for the current episode.
- Playback is real in this screen: the current episode's audio file plays, seeks, skips and changes speed. Elsewhere in the app playback is simulated (PD-27); Home also plays the audio file, but its position is simulated.
- Previous: restarts the episode after 3 s of listening; otherwise goes to the previous queue item. Disabled at the very start of the first item. Next: next queue item; disabled on the last one. Swipe left/right on the artwork does the same: the covers of the queue follow the finger side by side, and the player rests on the cover of the episode that plays (with a small rubber band when there is no neighbour).
- −15 / +30 seconds: clamped to the episode.
- Seek bar: drag shows the target time live; the audio jumps on release.
- Speed: 0.8× · 1× · 1.2× · 1.5× · 2×. Tap the round button: it opens a vertical list with the current value exactly where the button was; pick → list closes, button shows the new value. Tap outside or Escape closes without a change. Arrow keys and Enter pick; focus returns to the button. If there is no room above or below, the list shifts to stay on screen. Speed stays when the episode changes. It is the library Select, variant `pill`. In full-screen video all five speeds are a row of toggles at the right end of the top line; a tap sets one at once.
- Play is the primary button; its colour comes from the cover (the dominant hue snapped to the nearest brand chart colour; neutral covers give the light accent).
- When an episode ends the next queue item starts. A resumed episode starts at its saved progress.
- Follow ("+", E3-1): follows the show, toast "Followed", becomes ✓. Tapping ✓ opens the shared "Unfollow <show>?" sheet; Unfollow → toast "Unfollowed <show>". The same state shows on the "From the show" card.
- Scroll: once the transport row has scrolled under the top edge, a compact bar appears at the top (artwork, title, show, Play/Pause, thin listening line). Tapping it scrolls back to the full controls.
- Up next: the next queue item as a row of the Queue page; "Queue" → /player/queue; a tap on the row skips to it.
- Every row in More episodes has Play (starts it now, inserted after the current item). These rows and Up next have ⋯ → shared episode actions sheet; a long press on the row (Up next and More episodes) opens the same sheet (PO decision 2026-12-03). Here its queue actions change the real queue: Play next puts the episode right after the current one, Add to queue at the end, Remove from queue (shown for upcoming episodes) takes it out with an Undo toast that puts it back in its place.
- About this episode: first paragraph clamped to 3 lines; "More" expands the rest, "Less" collapses.
- Video episode: the video replaces the artwork, edge to edge, and runs muted in step with the audio. Full-screen button → landscape view with overlay controls (exit, title, speed; the same five transport controls). The overlay hides after 3 s without a touch; a tap shows it again. In portrait the prototype turns the video a quarter turn (it cannot rotate the phone); in a landscape window it just fills the screen. The speeds turn with the video. Moving to another episode leaves full screen.
- States: `loading` = spinner inside Play, Play disabled, everything else usable. `error` = banner under the header "Couldn't play this episode · Skipping to the next one in 3 s" counting down, then the next item plays. On the last queue item there is nothing to skip to: the banner reads "Couldn't play this episode · It's the last one in the queue" (wording confirmed by the PO 2026-12-03) and stays, with no countdown, until Retry. Retry plays the current one again (Play does the same). `end-of-mix` = notice under the controls "Your Hawks mix is over. Continuing with your wave" with Stop (pauses, toast "Playback stopped", notice goes away); the wave itself never ends (PD-7). `video` = a video episode. `empty` = nothing in the queue: "Nothing playing" with "Play your wave" (toast, back to Home).
- An episode that can't be played is skipped automatically (E3-6). A developer must detect that an episode fails to load or play, show the `error` banner and move on to the next episode that can play. The prototype shows this only in the `error` state: it doesn't detect a file that fails, and it doesn't check that the next episode can play.
- An episode page's Play opens this screen with that episode first, followed by the wave (passed in the navigation state, `playEpisodeId`). A team page's mix opens it with that team's mix (`playMixTeamId`).

## Why this shape
- Opening without the morph cross-fades instead of sliding (T-044): the player is a sheet that closes downwards, so a slide from the right would promise a Back that it doesn't have. A fade matches how it fades out over Home when it closes.
- Share opens the phone's own share sheet (shared useShare, PO 2026-12-03): fans send links through their messengers; the sheet already offers Copy. Desktop browsers have no share sheet, so there the link is copied.
- No volume control: the system volume buttons already do it, and a slider would take a row on every screen. Deliberate deviation from E3-4 (PD-17).
- Previous and next stay as buttons even though the artwork swipes: a swipe is invisible, and the buttons make E3-6 discoverable. They are tertiary (smaller, quieter, no outline) so Play and ±15/30 keep the weight; the order mirrors the Home deck controls.
- −15 / +30 are asymmetric on purpose: going back is for "what did they say?", going forward is skipping an ad or a segment.
- Speed sits at the right end of the seek bar (option B) because it is a property of the timeline, and the transport row stays at five controls. The list opens in place so the current value never jumps and the fan's eye stays where they tapped.
- Follow is a compact "+" next to the title, not a full-width button: the player is for listening, following is secondary here (PD-16).
- The page scrolls instead of hiding details in tabs: Up next, notes, hosts and more episodes are one flick away and the compact bar keeps the controls reachable.
- The background is the blurred artwork under a dark scrim, the same idea as the Home hero colour, so every episode feels different while text stays readable.
- No tab bar and no mini-player: the player is a sheet you pull down, like mainstream podcast and music apps (PD-22).

- The morph keeps the player feeling like the same object as the mini-player (PO 2026-12-03), so the fan never wonders where they are. It uses the browser's View Transitions where available (Safari 18+, Chrome) and an equivalent hand-made animation elsewhere; nothing in the router changes.
- Seek on the mini-player is a relative drag, not "tap the line where you want to be": the line is 2 px tall at the card's edge and a tap on the card already means "open the player". Relative drag also means a sideways nudge never throws the position across the episode.
- The time readout replaces the show name instead of floating over the card: the finger covers the card's middle, and the second line is where the eye already is.
- Text emphasis (D25 levels, T-033): the episode title is the focus, with the Play button. Section headings in the details are content (88%), the show name utility, times meta (48%). The compact bar keeps the title at full white because it stands in for the main title while scrolled.

## Dropped alternatives
- Strip of mix cards at the top of the player: duplicated the Home deck and fought the artwork swipe (PD-14).
- Ten controls (prev, next, −15, +30, speed, volume, queue…) in two rows: too busy (PD-15 → PD-16).
- Mute button with press-and-drag volume: no real use case beyond the system buttons (PD-17).
- Speed inside the remaining time, above the bar, or as a text button under it (speed options A, C, D): A was clever but hard to tap, C crowded the title, D was too quiet.
- The Select in full-screen video: its list opens outside the turned picture, upright and away from the button (T-050). A landscape line has room for every speed, so nothing needs to open.
- A hand-made speed list with its own overlay and outside-tap handling: Select gives the same look plus keyboard, focus return and screen-edge handling (T-048).
- A separate queue button: Up next in the scroll part covers it.

- Mini-player seek by tapping the line: conflicts with tap-to-open and the target is too small.
- Absolute drag (line end jumps under the finger at touch-down): a slightly sideways scroll would jump the position.
- Long-press before seek: slower, and the first-movement rule already separates seek from scroll.

## Open questions
- Real audio files are placeholders under a minute long, so the times on the seek bar are the file's, not the catalog's "24 min".
- Playback outside the player is simulated (PD-27), so a mini-player seek moves the simulated position; it reaches the page's playback through a `miniplayer:seek` window event that a developer replaces with the playback store. The position is per page, like the rest of the simulation.
- The episode page passes the episode to the player through navigation state; a developer may prefer a route or the playback store.
