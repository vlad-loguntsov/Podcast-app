# TeamAboutSheet

Status: approved 2026-12-03 · 9508fc8598f4

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TeamAboutSheet (`src/flows/content/TeamAboutSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over TeamScreen)
- **Flow:** Content
- **Role:** fan
- **Opened from:** TeamScreen (opens it)
- **Exits:** a computed address (link); closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `name: string`; `meta: string`; `logo?: string`; `monogram: string`; `backdrop?: string`; `story: string`; `facts: TeamAboutFact[]`; `achievements: string[]`; `links: TeamAboutLink[]`; `following: boolean`; `onFollow: () => void`; `onShare: () => void`; `onUnfollow: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Shows the full About of a team (E3-11, E3-13) for fans who want more than the one line in the hero: the story, key facts, achievements, where to go next and the team's actions, without leaving the team page.

## Behaviour for developers
- Opened from "More" after the one-line About and from ⋯ → About <team>.
- Header: the team crest (64px, round), full team name, "League · City", over the faded hero poster.
- Story: the About text after the founding line (the founding year is a fact tile instead).
- Facts: three tiles, Founded, League titles, Shows. Founded is left out when the record has no year. Dev: these should come from the team record, not be parsed from text as the mock does.
- Achievements: one row per achievement with a trophy tile; the section is hidden when there are none.
- Links: the team's daily show (`/shows/:id`), the league (`/browse/leagues/:id`) and the city (`/browse/cities/:id`). Tapping one closes the sheet and opens the page.
- Actions: Share on its own card (phone share sheet, or "Link copied" on desktop). While following: Unfollow alone on a last card in the destructive colour, which closes this sheet and opens the Unfollow confirm (crest, full name, what changes).
- Link rows: title as a row title, the kind ("Daily show", "League", "City") as a meta line.
- Not following: Follow is the white pill at the bottom; it follows (toast "Followed <team>") and the sheet stays open, now showing Unfollow in the actions card.
- Swipe down, tap outside or Escape: closes.
- The body scrolls when it is taller than the sheet's maximum height.
- Team record (PO decision 2026-12-03): once real data exists, the facts include the season record (wins and losses).

## Why this shape
- PO 2026-12-03: the old sheet (title, a paragraph, a list) looked unfinished. It now uses the context header the Streak and Tune sheets have (crest over the team's own imagery), so it is clearly about this team.
- Facts as tiles: numbers scan faster than a sentence, and the tiles reuse the soft-fill card of the Streak sheet.
- Links point only to places inside the app (show, league, city), so every row leads somewhere (P10) without inventing an official website.
- Actions live here too because ⋯ → About is where fans look for "what can I do with this team"; Follow sits at the bottom as the one primary action only when it is still to do.
- Square cover for the show, round images for league and city (D10).
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, rows on soft-fill cards, destructive rows in the destructive colour, white primary pill at the bottom.
- Text emphasis (D25, T-038): the team name is the focus; the story, achievements, section labels and link titles are content (88%); link kinds are meta (48%) like every typical row (D27). The story was at full white and competed with the name.
- T-038: Unfollow moved off the Share card onto its own last card, like Follow actions and Profile photo (D22: destructive actions last, grouped by meaning). The body ends with room and fades out under the Follow pill instead of a hard edge.
- T-043 (PO 2026-12-03): where the scrolling body meets the fixed header, content now fades out softly instead of being cut by a hard edge, with no line. It is a mask on the body (the shared `sheet-scroll-fade` edge of every scrolling sheet body), on the same eased curve as the app's other fades, so nothing is painted over the header art or the popover fill that could show as a seam. The top fade appears only once content is under the header, and the bottom fade above the footer goes away when the last row is reached, so the first and last rows are fully visible at the ends of the scroll.

## Dropped alternatives
- About as a section at the end of the page (PD-20): moved into the hero as one line + sheet (PD-21).
- A Close button at the bottom: the sheet closes by swipe, scrim or Escape like every action sheet, and the footer is kept for Follow.
- Repeating all the team's shows as links: they are already on the page under Shows; only the daily show is linked.
- The whole sheet scrolls, its top edge going off-screen (T-043): dropped by the PO; sheets keep the iOS system behaviour (top edge below the status bar, header and footer fixed, only the body scrolls).

## Open questions
- None.
