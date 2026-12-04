# NewsScreen

Status: approved 2026-12-04 · e292301e5cbb

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** NewsScreen (`src/flows/content/NewsScreen.tsx`)
- **Kind:** page
- **Route:** `/news/:id` (sample `/news/n01`)
- **Flow:** Content
- **Role:** fan
- **Opened from:** HomeScreen (link); TeamScreen (link)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); PlayerScreen (link to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); TeamScreen (navigate to `/teams/${…}`); a computed address (link); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useNewsScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The in-app news reader (E3-15, PD-27): a fan taps a news card or row and reads the story without leaving the app, then moves on to the episodes that discuss it.

## Behaviour for developers
- Back: returns to where the user came from; with no history, goes to Home. ⋯ menu: Go to <team> (the one Go to arrow, PO decision 2026-12-03), Share (the phone's share sheet through the Web Share API; on desktop the link is copied with the toast "Link copied").
- Order: 16:9 image in a rounded card (17px corners, 8px from the screen edges, so a little wider than the 16px text column; when the story has one), headline, meta line (team tag · News · read time · time at the right end), body paragraphs, then "Listen to the breakdown" with the related episodes.
- Team tag opens the team page. Related episode Play swaps the mini-player; ⋯ opens Episode actions.
- The image starts below the top bar, so the bar never floats over it. After scrolling past the image the top bar shows, on the shared progressive blur (D19), the headline.
- States: default, loading (skeletons), error (text + Retry). Unknown id → "Couldn't find this article".
- Read time (PO decision 2026-12-03): computed by the publishing tools and scripts and delivered with the story, as news systems usually do; the app only shows it.

## Why this shape
- The compact top bar sits on the shared progressive blur, not a solid fill (PO 2026-12-03): the page stays visible under the bar and under the status bar, and every top bar in the app looks the same. At the top of the page only Back and the more button show, with no glass, because the image starts below them.
- The header image is a card, not full-bleed (PO 2026-12-03): framed like the news cards in the feed, so the article looks like the card that opened it, and the side margins keep the photo off the phone's edges. It is slightly wider than the text so it still leads the page.
- Share opens the phone's own share sheet (useShare): people send links through their messengers, not by copying.
- Reading comes first: a plain column with body text at the app's body size and no side content.
- The meta line follows D7 (team tag, source, time at the right end), so the article looks like the card that opened it.
- Related episodes sit at the end as the funnel from reading to listening (PD-27), using the shared episode row.
- Text emphasis (D25 levels, T-033): the headline is the focus. Related headlines and section headings are content (88%), meta lines meta (48%).

## Dropped alternatives
- Full-bleed header image under the top bar: the PO found it heavy next to the card-based app.
- Copy link: only half of sharing; the share sheet has Copy as one of its targets.
- Tag line above the headline (wireframe): the card puts it under the headline, as a byline.
- Opening news in the browser: breaks the session and loses the mini-player.

## Open questions
- None.
