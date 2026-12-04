# TeamScreen

Status: approved 2026-12-04 · 3b06f7f46236

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TeamScreen (`src/flows/content/TeamScreen.tsx`)
- **Kind:** page
- **Route:** `/teams/:id` (sample `/teams/hawks`)
- **Flow:** Content
- **Role:** fan
- **Opened from:** ContinueListeningScreen (link); EpisodeScreen (link); HistoryScreen (link); HomeScreen (link); HomeScreen (navigate); HostScreen (link); LibraryScreen (link); NewsScreen (link); NewsScreen (navigate); PlayerScreen (link); QueueScreen (link); ShortsScreen (link); ShowScreen (link); ShowScreen (navigate); TileScreen (link)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); HostScreen (link to `/hosts/${…}`); NewsActionsSheet (opens it); NewsScreen (link to `/news/${…}`); PlayerScreen (link to `/player`); PlayerScreen (navigate to `/player`); ShortsScreen (link to `/shorts/${…}`); ShowScreen (link to `/shows/${…}`); ShowScreen (navigate to `/shows/${…}`); TeamAboutSheet (opens it); TeamScreen (link to `/teams/${…}`); TeamScreen (navigate to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, not-following, following, playoff, no-shorts, loading, error
- **Data:** `useTeamScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); NewsCover (`src/shared/ui/NewsCover.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The team hub (PD-4, PD-20): a fan lands here from a team tag, a deck card, Browse or Library and gets everything about one team in one scroll. The first screen does the two jobs that matter: follow the team and play its mix. Shorts, shows, hosts and the team's own feed come on scroll.

## Behaviour for developers
- Back: returns to where the user came from; with no history, goes to Home. ⋯ menu (Go to rows anywhere use the one arrow icon, PO 2026-12-03): About <team>, Share (the phone's share sheet through the Web Share API; on desktop the link is copied with the toast "Link copied"), Unfollow (only while following; opens the Unfollow sheet).
- Background: the team's video, muted and looping; a still picture when the team has no video.
- Follow hybrid (PD-21): not following → a full-width "+ Follow" row under the About line. Tap → the team is followed, toast "Followed <team>", the row collapses (300 ms), the mix plate moves up and a ✓ badge pops onto the crest corner. Tap the ✓ badge → Unfollow sheet; Unfollow → toast "Unfollowed <team>", the row comes back. Unfollow is never one tap.
- After scrolling past the hero the top bar shows, on the shared progressive blur (D19), the small crest, the short name and, while not following, a "+ Follow" pill.
- Mix plate (T-036): a tap anywhere on the plate, or on its Play, starts "<Team> mix" and opens the full player playing it ("Playing from <Team> mix", the team's audio episodes). The plate morphs into the player the same way the mini-player does (its cover flies to the artwork spot; reduced motion = fade). Collapsing the player morphs back into the page's mini-player. With a real playback store the mini-player then shows the mix and the plate a listening bar with time left and Pause; Pause on the plate pauses in place without opening the player, and while the mix is loaded the mini-player opens the mix in the player too. Playback is simulated per page (PD-27), so in the prototype the page comes back with the catalog "now playing".
- One-line About + More → About sheet (see TeamAboutSheet).
- Shorts shelf: last 7 days, newest first, up to 10; hidden when empty (no-shorts state). A preview opens /shorts/:id, See all opens /shorts.
- Shows: the team's daily show first as a large card, then its other shows and the league's daily show as rows. Each has "+" Follow / ✓ (asks to unfollow). The tile opens /shows/:id.
- Hosts: up to 3 large cards → /hosts/:id.
- Team feed: Today, then an "Earlier" divider; shared NewsCard / NewsRow / EpisodeRow. Event tags of this team stick under the top bar; a tag filters both groups, All clears it. Episode Play swaps the mini-player; ⋯ opens the shared Episode actions sheet (see EpisodeActionsSheet: Resume for started episodes, Remove from queue for queued ones, Share, Remove from Continue listening). News cards and rows have ⋯ (cards: in the picture's top-right corner; rows: at the right end) and open the shared News actions sheet on ⋯ or a long press (PO decision 2026-12-03): Share and Not interested (the story leaves the feed, toast with Undo); Go to is left out for this team's own stories, since the fan is already on its page. The feed ends with "You're all caught up".
- Playoff skin (during an active series): the background is tinted, the mix subtitle reads "Series coverage first" and two badges sit above the mix.
- States: default (not following), following, playoff, no-shorts, loading (skeletons in the page shape), error (text + Retry). An unknown id shows the error state "Couldn't find this team".
- Playoff skin colours (PO decision 2026-12-03): stays on the brand chart hues for now. Per-team colours come later from a generator that derives a team's tokens from its crest; no hand-made team tokens until then.

## Why this shape
- The compact top bar sits on the shared progressive blur, not a solid fill (PO 2026-12-03): the page stays visible under the bar and under the status bar, and every top bar in the app looks the same. Over the hero only Back and the more button show, on glass, so the imagery runs up under the clock.
- Share opens the phone's own share sheet (shared useShare, PO 2026-12-03): fans send links through their messengers; the sheet already offers Copy. Desktop browsers have no share sheet, so there the link is copied.
- Team = place (PD-26): full-bleed stadium video, a round crest and the mix plate. No other page has a moving background, so the fan knows they are on a team at a glance.
- The name stays on one line and the meta line is quiet, so the crest + name read as one identity block.
- Follow and Play are grouped right above the thumb: Follow row, then the mix plate. About sits between the title and the actions because it describes the title. Once followed, the row has no job left, so it folds into a small ✓ on the crest instead of a permanent "Following" button that would keep pushing the mix down.
- The mix plate opens the player (PO, T-036): a mix is a listening session, so starting it should take the fan to the player like any other "play this" on a big card (the Home deck). The morph keeps the plate and the player one object, and collapsing returns to the same spot on the page. Pause stays in place because pausing needs no player.
- Typical objects rule (PO, T-036): show rows use RowTitle for the title (content level; the large daily show card has a bigger title) and the meta level for "Daily · 4 episodes", the same size and colour as the feed's episode meta lines. The mix plate's subtitle and time left are meta too.
- Shows lead the scroll because a show is the main thing a fan follows; the daily show is large because it is the one most fans want.
- Event tags are filter chips with round topic icons, like every topic tag in the app, and stick so the filter stays reachable in a long feed.
- Text emphasis (D25 levels, T-033): the team name is the focus (full white). Section headings (Shorts, Shows, Today), the mix plate title, show and host names and episode titles are content (88%). The about line stays utility (72%), More is content so it still reads as tappable, the secondary playoff badges are utility.

## Dropped alternatives
- Mix plays in place, only toggling Play/Pause (until T-036): the fan had no way to see what the mix was playing without finding the mini-player first.
- Small Follow pill on the meta line (earlier PD-20 update): replaced by the PD-21 hybrid, it was easy to miss and cut into the title row.
- Tabs (Feed / Shows / About): PD-20 asks for a single scroll.
- About as a section near the end: moved into the hero as one line + sheet (PD-21).
- Team colours for the playoff skin: the catalog has no team colours yet, so the skin uses the brand chart hues.

## Open questions
- The simulated playback lives in each page (PD-27), so the mix started from the plate is not remembered when the fan collapses the player back to the team page. The playback store a developer adds fixes this; the page already passes the mix to the mini-player and the player (`playMixTeamId`).
