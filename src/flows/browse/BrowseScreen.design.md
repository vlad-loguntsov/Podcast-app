# BrowseScreen

Status: approved 2026-12-04 · 4427a73f742c

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** BrowseScreen (`src/flows/browse/BrowseScreen.tsx`)
- **Kind:** page
- **Route:** `/browse/search`; `/browse`
- **Flow:** Browse
- **Role:** fan
- **Opened from:** LibraryScreen (navigate); PreferencesScreen (navigate); ShortsScreen (navigate)
- **Exits:** BrowseScreen (navigate to `/browse`); EpisodeScreen (link to `/episodes/${…}`); HomeScreen (navigate to `/home`); HostScreen (link to `/hosts/${…}`); PlayerScreen (link to `/player`); ShortsScreen (link to `/shorts/${…}`); ShowScreen (link to `/shows/${…}`); StreakSheet (opens it); UnfollowSheet (opens it); a computed address (link)
- **States:** default, no-follows, loading, error, results, results-city, results-abbreviation, no-results, empty-recent
- **Data:** `useBrowseScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The Browse tab (E3-9, E3-10, E3-14): a fan who does not know exactly what to play looks around the network. They find leagues, cities and topics, see what is popular this week, get a few personal suggestions they can follow on the spot, and jump to video episodes, shorts, hosts and cities. It is also where fans search: tapping the search field turns this page into search in place (E3-9), to look up a team, show, episode or host by whatever they remember: a nickname ("hawks"), an abbreviation ("HCH") or a city ("lakeview").

## Behaviour for developers
- Header: title "Browse" and the streak chip (opens the Streak sheet with the same data as Home and Settings, PO decision 2026-12-03).
- Top bar: the title row ("Browse" + streak chip) scrolls away; the search field stays pinned at the top (under the safe area and the DevBar) for the whole page. Once it is pinned, the bar reaches up under the status bar on the shared ProgressiveBlur (D19): strongest blur and darkness at the very top, clear just below the field, so the page scrolls under it and stays visible. Before it is pinned there is no backdrop (it would blur the title). No rounded corners under the bar.
- Search field: the real shared `SearchField`, live on the page. Focusing it (a tap) turns Browse into search **in place**, with no route change: the title row collapses away, Cancel slides in at the right of the field, the Browse blocks are replaced by recent searches or results, and the page goes to the top. All of it animates for 200ms (title height and fade, Cancel width and fade, content fade); off under reduced motion. When the title had already scrolled away, the swap is instant (nothing to collapse).
- Cancel: clears the field, closes the keyboard and brings Browse back at the scroll position it had, title included. Tapping the Browse tab while on Browse enters search the same way and focuses the field (the page does not change; tab bar `onReselect`).
- Deep link `/browse/search` opens this same page already in search mode (kept for links into search and for the DevBar search states). Cancel there replaces the address with `/browse` and shows Browse from the top.
- Search scroll: search content is part of the page and scrolls with it, like Browse itself. There is no fixed frame and nothing follows `window.visualViewport`. While the field has focus the tab bar slides out and the mini-player is hidden (on iOS the layout viewport stays full height under the keyboard, so fixed bottom chrome could otherwise be panned into view); dragging the results closes the keyboard and brings them back. With the keyboard closed the results get the usual bottom padding above the mini-player and tab bar.
- Search, empty field: Recent searches. Tapping a row runs that search again; ✕ removes it; Clear removes all. With none: a search icon, "Find teams, shows and hosts" and a hint.
- Search, typing: results update on every keystroke. One ranked list; chips All · Teams · Shows · Episodes · Hosts filter it (All by default; picking a chip shows only that kind and hides the Top result). Matching (mock): exact name, nickname, abbreviation (initials, "HCH") and city all count. Ties go to the broader thing: city, then team, show, host, episode.
- Top result (All only): the best match as a large card. The card opens the page. Play starts its newest episode (a team plays its daily show, a host plays their show) and turns into Pause; cities have no Play. A city as the Top result opens `/browse/cities/:id`, and "Teams in <city>" lists its teams right under it.
- Every other result row is clean: artwork, title, type label and context ("Show · Hawks"); the row opens the team, show, episode or host page. No news in search.
- No match: a search icon, "No results for “…”" and "Check the spelling or try a team, city or show", no button (PD-27). A filter with no matches: one line "Nothing here for this search. Try All."
- Opening a result (a row, a city's team or the Top result) adds it to the top of Recent searches, newest first, at most 8 (PO 2026-12-03). The prototype keeps them in sessionStorage so they survive leaving Browse; a developer replaces this with the real search history.
- Blocks, in this order (PD-24): Featured banner, Leagues and more, Top shows this week, Because you follow <team> (or Start with a team), New video episodes, Trending shorts, Hosts to know, Cities.
- Featured banner: the card opens its page (Playoff Central opens `/browse/leagues/cpl`); Play starts the newest episode of the featured show in the mini-player and turns into Pause; tap again to pause. Play is hidden when the slot has nothing to play.
- Who picks the banner (PO decision 2026-12-03): the editorial team picks the Featured banner and its badge each week. The mock shows one fixed pick; Dev: read the current week's pick from the editorial schedule.
- Leagues and more: the tile's badge sits at the bottom-left of the tile, the name stays top-left. Tiles open `/browse/leagues/:id`, `/browse/cities/:id` or `/browse/categories/:id`. Order: the leagues and cities of the fan's followed teams first, then tiles with a live badge, then the rest. No geolocation. Badges: Playoffs, Draft week, Offseason (editorial, per tile).
- Top shows this week: ranked rows with movement since last week (▲ up, ▼ down, – same). A row opens the show page.
- Because you follow <team>: the anchor team rotates between the fan's followed teams on each visit (PO decision 2026-12-03), so every followed team gets its turn and the block stays fresh. The mock keeps the first followed team as the anchor: each anchor needs its own hand-written reason lines (the personal reason is the point of the block, E3-14), so showing the rotation in the prototype means writing a set of suggestions per team; Dev: pick the next followed team per visit and fetch its suggestions. Large cards with a reason line; the card opens the show; Follow shows the toast "Followed <show>"; ✓ Following opens the Unfollow sheet, then the toast "Unfollowed <show>".
- No follows: the same block becomes "Start with a team" with popular teams and Follow (PD-24 update); the card opens the team page.
- New video episodes: a 16:9 thumbnail opens the episode page. Trending shorts: the shared shorts shelf; a preview opens `/shorts/:id`, See all opens `/shorts`. Hosts to know: circles open `/hosts/:id`; 16px between them, names on up to two centred lines. Cities: chips open `/browse/cities/:id`.
- Mini-player: shown; starts on the app's now playing. Playback is simulated (PD-27).
- States on `/browse`: default, no-follows, loading (skeletons in the banner, tile and row shapes), error (text + Retry; Retry reloads). The search field stays usable in loading and error. States on `/browse/search`: default (recent searches), results (part of a name), results-city (a city), results-abbreviation (a team's initials), no-results ("zzq"), empty-recent.

## Why this shape
- Search stays pinned while the title scrolls away (PO): search is the one control fans need at any depth of a long page, while the title only says where you are, and the tab bar already says that. Collapsing the title gives the scroll area back without losing search.
- **Search opens in place, not on a new page (PO, T-034).** Search is a mode of Browse, not a place: the field the fan taps is the field they type in, so the page rebuilds around it (title away, Cancel in, content swapped) instead of sliding a second page over it. Cancel then really is "never mind": Browse is back exactly where it was, scroll position included, which a pushed page could only fake. The phone app pattern (store and music apps) works the same way.
- One live field in both modes instead of an inert look-alike with a link: nothing is swapped when search opens, so there is no seam, and a tap on the field focuses it natively, which is what makes the phone keyboard open in the same tap.
- **Natural scroll in search (PO bug, T-034).** The old search page was a fixed frame whose top was rewritten from `visualViewport.offsetTop` on every viewport scroll. On iOS with the keyboard open a drag pans the visual viewport; the frame was then moved back by the same amount a moment later, so the content moved against the finger (inverted scroll) and jittered. The push slide also put a transform on the page layer during the transition. Search now scrolls the document itself, like every other page, with nothing repositioned by script, and the page never changes, so there is no transition transform either.
- Hiding the tab bar and mini-player while typing stays from the old search page: they would sit behind the keyboard anyway, and iOS lets the fan pan down to fixed bottom chrome under the keyboard. Dragging closes the keyboard, the standard phone behaviour, and they come back.
- `/browse/search` stays as a deep link (not a page of its own) because links into search and the DevBar search states need an address; it renders this page in search mode, so there is still only one search.
- Hosts to know got 16px between circles and two centred lines for the name (PO, T-034): at 8px apart the names ran into each other and short names were cut with an ellipsis. Wider cards (88px) in a horizontal rail cost nothing: the rail scrolls.
- **Typical objects (PO, T-034):** every list row on the page uses the same two lines as the episode rows of Today: title = `RowTitle` (content, 88%), subtitle or meta line ("Show · Hawks", "League · Daily", "Team · Coastal Pro League") = small text at the meta level (`subtle-foreground`, 48%). That covers Top shows, search results, recent searches, video titles, reason cards and the tile pages' follow rows; Top shows subtitles were brighter than Today's meta before. City chips are the same 32px chips as the search filter chips.
- The pinned bar sits on a progressive blur instead of a solid fill with rounded corners under it (PO 2026-12-03): the corners and the solid strip cut a band off the top of the screen, and on the installed app the status bar area showed a black strip. With the blur the page stays visible under the bar and under the clock, and every top bar in the app looks the same (one shared component).
- The tile badge sits at the bottom of the tile, apart from the name (PO): name and badge no longer compete at the top, and every badge lines up across the rail whatever the name length.
- Search sits first because most fans who open Browse already have a name in mind; the rest of the page is for those who do not (PD-22: the standard store pattern).
- The banner is the one editorial slot: the network decides what is on now (playoffs now, the draft later), and for the fan it reads as "what's on now", not as an ad.
- Every block has its own visual format (banner, small colour squares, numbered chart, large cards, 16:9, 9:16, circles, chips) so the page scans as distinct shelves instead of one long list, and each shape already says what is behind it (square = show, circle = person, 9:16 = short).
- Tiles carry the genre-tile look of music apps (colour, name top-left, tilted artwork) because fans recognise it as "a category to open"; the live badge says why to open it today.
- "Because you follow" explains each suggestion in one line, which makes Follow feel personal instead of promotional (E3-14). Follow is on the card because the point of the block is to grow follows; everywhere else rows stay clean.
- Rows and cards have no ⋯ or Play of their own (PD-23 extras: inline actions on every row look like spam). The banner is the only Play on the page.
- Cities come last as compact chips: they are a secondary way in and are already in the tiles.
- Text emphasis (D25 levels, T-033): the page title and the featured banner are the focus. Section headings ("Leagues and more", "Top shows"…) and the names in Top shows, video titles and reason cards are content (88%). Top-show ranks and city chips are utility (72%), so the names lead each row; recent searches are utility too (a shortcut list, not results). Every subtitle and meta line is meta (48%). The top result in search is the focus (full white). Tile titles stay white because they sit on coloured tiles.

## Dropped alternatives
- A solid pinned bar with 17px rounded corners under it (D19 first version): replaced by the shared progressive blur (PO 2026-12-03).
- Pinning the whole header (title + search): costs 56px of the screen on every scroll for a title the tab bar already gives.
- A styled button that only looks like the search field: replaced by the real field so the two can't drift apart.
- A separate search page (`/browse/search`, wave 1–4): the jump to another page felt like leaving Browse, Cancel lost the scroll position, and its fixed keyboard frame made scrolling feel inverted on the phone (PO, T-034).
- Keeping the tab bar while typing and only sizing the page with `100dvh`: `dvh` ignores the keyboard on iOS, so the tab bar was still reachable under it.
- Separate result sections per kind (Teams, Shows, Episodes…): longer to scan on a phone; chips filter the same list instead.
- Inline Play or Follow on every result row: rejected by the PO (PD-23 extras). News in search results: out of scope for search.
- Truncating host names to one line: short names were cut too; two lines fit every name.
- One grid of colour tiles for everything (PD-23 first version): replaced by distinct blocks in PD-24, because one grid hid recommendations and video.
- A "See all" link on Leagues and more: there is no all-tiles page yet; the rail already holds every league, category and city.
- Ordering tiles by location: no geolocation; follows give the personal order (PD-23 extras).
- ⋯ on Top shows rows (wireframe): dropped for the no-inline-actions rule (PD-23 extras).

## Open questions
- None.
