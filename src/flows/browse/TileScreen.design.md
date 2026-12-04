# TileScreen

Status: approved 2026-12-03 · b4ff0918fc52

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TileScreen (`src/flows/browse/TileScreen.tsx`)
- **Kind:** page
- **Route:** `/browse/categories/:id` (sample `/browse/categories/draft`); `/browse/cities/:id` (sample `/browse/cities/harbor-city`); `/browse/leagues/:id` (sample `/browse/leagues/cpl`)
- **Flow:** Browse
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** EpisodeActionsSheet (opens it); EpisodeScreen (link to `/episodes/${…}`); PlayerScreen (link to `/player`); ShowScreen (navigate to `/shows/${…}`); TeamScreen (link to `/teams/${…}`); UnfollowSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useTileScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The page behind a Browse tile (E3-10): one league, city or category. A fan opens it from "Leagues and more", a city chip, the Featured banner or a city in search, sees its shows and teams in one place and follows the ones they want.

## Behaviour for developers
- One template for three routes: `/browse/leagues/:id`, `/browse/cities/:id`, `/browse/categories/:id`. The kind comes from the address.
- Header in the tile's colour (chart tokens) fading into the page, with the tile's artwork, the live badge (Playoffs, Draft week, Offseason) when it has one, the title and one context line ("Divisional round · 8 teams · 8 shows").
- Back returns to where the fan came from; with no history, to `/browse`.
- League: Shows (shows of the league and of its teams) then Teams. City: Teams across leagues first, then Local shows (shows of those teams). Category: Shows of that category, then Latest episodes.
- Show and team rows open their page. Follow (+) at the right end: follow shows the toast "Followed <name>"; ✓ Following opens the Unfollow sheet, then the toast "Unfollowed <name>". Same rules as the content pages (PD-21).
- Latest episodes (category pages): the shared episode row; Play swaps the mini-player, ⋯ opens the Episode actions sheet (Play · Play next · Add to queue · Go to show).
- Empty sections are hidden.
- League pages group teams by division once divisions exist in the data (PO decision 2026-12-03): a heading per division over its team rows, in the league's own division order. The catalog has no divisions yet, so today the Teams section is one list; Dev: group when the league data carries divisions.
- States: default, loading (skeletons), error (text + Retry). An unknown id shows "Couldn't find this league / city / category" with Retry and Back.

## Why this shape
- The tile header scrolls away with Back (it is part of the colour block); once it does, a thin progressive blur under the status bar keeps the clock readable over the rows (PO 2026-12-03: content shows under the status bar, never a black strip).
- The genre-page pattern of music apps (PD-23): the colour carries over from the tile, so the page feels like the tile opened up.
- One template keeps leagues, cities and categories predictable; only the order of blocks changes with what the fan came for (a city is about its teams, a league and a category about their shows).
- Follow sits on every row here (unlike search) because this page exists to pick what to follow from a group (PD-23).
- Teams are rows with their city or league, not a logo grid: most clubs have no logo in the catalog yet, and the row has room for Follow.
- Text emphasis (D5 levels, T-033): the tile title in the header is the focus. Section headings and row titles are content (88%), meta lines meta (48%).

## Dropped alternatives
- Teams as a grid of logos grouped by division (league wireframe): no Follow on a logo. The grouping itself stays (PO 2026-12-03), as headed groups of rows once divisions are in the data.
- Separate page designs for leagues, cities and categories: more to learn for no gain.

## Open questions
- None.
