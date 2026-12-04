# NewsActionsSheet

Status: approved 2026-12-03 · 7fb927445d52

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** NewsActionsSheet (`src/shared/ui/NewsActionsSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over HomeScreen, TeamScreen)
- **Flow:** Content, Home
- **Role:** fan, logged-in
- **Opened from:** HomeScreen (opens it); TeamScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `headline: string`; `meta: string`; `image?: string`; `cover: NewsCoverData`; `teamName?: string`; `onGoToTeam?: () => void`; `onShare: () => void`; `onNotInterested: () => void`
- **Custom components:** NewsCover (`src/shared/ui/NewsCover.tsx`)
<!-- facts:end -->

## Purpose
The actions for one news story (PO 2026-12-03: "news has no ⋯"), opened from ⋯ or a long press on any news card or text news row (Home's news sliders, the team feed). The fan can jump to the team the story is about, pass the story on, or tell the feed they don't want stories like it, without opening the story.

## Behaviour for developers
- One behaviour for every caller: `useNewsActions(key, teamId?)` in `src/shared/hooks/useNewsActions.ts`. Screens spread `itemProps(story)` into each `NewsCard` / `NewsRow` (⋯ and long press), filter their list with `isHidden(id)` and spread `sheet` into this drawer. No screen keeps its own copy.
- Header: the story's picture as a 16:9 thumbnail, 48px high, 7px corners (the photo; for a story without one, the small generated cover: team-colour wash, line pattern, crest), the headline (2 lines max) and "<team> · <time>".
- Rows on two cards: places (Go to <team> · Share), then Not interested alone. Every action closes the sheet.
- Go to <team> (arrow tile): goes to `/teams/:id`. Left out when the story has no team (a league story) and on that team's own page (`teamId`), where it would go nowhere.
- Share: the phone's share sheet with the headline and `/news/:id` (`useShare`); on desktop the link is copied, toast "Link copied".
- Not interested (the Shorts wording and eye-slash icon): the story leaves the list at once, toast "Got it. You'll see fewer stories like this." with Undo, which puts it back in its place (D20: no confirm). Simulated for the page and its preview state (PD-27); Dev: send it to the feed service.
- Long press (PO decision 2026-12-03): 450 ms on a card or row opens this sheet, the same helper as episode rows (`longPressHandlers`): moving more than 8px cancels (the slider or page scrolls), no text selection, no browser long-press menu, the click after it is swallowed, press feedback while held.
- Swipe down, tapping outside or Escape: closes.

## Why this shape
- Go to and Share first, together, as on every other sheet (Episode actions, Follow actions, Shorts): the same pair in the same place means the fan never reads the sheet twice. The arrow is the one Go to icon (PO 2026-12-03).
- Not interested on its own card, not in the destructive colour: it changes the feed rather than going somewhere, but it removes nothing of the fan's and Undo makes it cheap, the same as the Shorts sheet.
- The 16:9 thumbnail instead of a square crop: a news picture is a wide photo, and the shape tells the fan "this is a story" next to the square episode covers of the Episode actions sheet. Generated covers drop the category pill and the big glyph at this size: they would be unreadable; the team wash and crest carry the identity.
- Go to <team> names the team ("Go to Hawks"), like the Shorts sheet's "Go to <source>": a story has exactly one team, so the name is clearer than "Go to team".
- No other actions: "Read story" repeats the card's own tap, and queue or Follow actions belong to episodes and teams, not to stories.
- Built on the one sheet base (D22): handle, 28px top corners, popover fill, left-aligned header with context media, 32px icon tiles on soft-fill 17px cards, no footer.

## Dropped alternatives
- A square crop of the photo as header media: cut most news photos badly, and looked like an episode.
- Go to on the team's own page: it would reload the page the fan is on.
- "Hide story" or "Show fewer stories": Terms say Not interested for hiding from a feed, and the PO asked for the Shorts wording.
- Not interested in the destructive colour: it is reversible feedback, not a deletion.

## Open questions
- None.
