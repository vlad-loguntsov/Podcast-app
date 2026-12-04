# EpisodeActionsSheet

Status: approved 2026-12-04 · 056776d19674

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** EpisodeActionsSheet (`src/shared/ui/EpisodeActionsSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over ContinueListeningScreen, EpisodeScreen, HistoryScreen, HomeScreen, HostScreen, LibraryScreen, NewsScreen, PlayerScreen, QueueScreen, ShowScreen, TeamScreen, TileScreen)
- **Flow:** Browse, Content, Home, Library, Player
- **Role:** fan, logged-in
- **Opened from:** ContinueListeningScreen (opens it); EpisodeScreen (opens it); HistoryScreen (opens it); HomeScreen (opens it); HostScreen (opens it); LibraryScreen (opens it); NewsScreen (opens it); PlayerScreen (opens it); QueueScreen (opens it); ShowScreen (opens it); TeamScreen (opens it); TileScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `episodeTitle: string`; `showName: string`; `artwork?: string`; `started?: boolean`; `playing?: boolean`; `queued?: boolean`; `onPlay?: () => void`; `onPlayNext?: () => void`; `onAddToQueue?: () => void`; `onRemoveFromQueue?: () => void`; `onGoToShow?: () => void`; `onShare?: () => void`; `onRemoveFromContinue?: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
The actions for one episode (E3-7), opened from ⋯ on any episode row (the player's and the queue's too) and on the episode page: Play (Resume once started), Play next, Add to queue or Remove from queue, Go to show, Share, and Remove from Continue listening for started episodes. Lets the fan manage the queue and their Continue listening list without leaving the screen.

## Behaviour for developers
- One behaviour for every caller: `useEpisodeSheet` / `useEpisodeActions` in `src/shared/hooks/useEpisodeActions.ts`. Screens pass the episode (id, title, show, progress, queued) and their Play; they spread the returned props into the sheet. No screen keeps its own copy.
- Header: episode cover (from the row's mini-player artwork), title (2 lines max) and show; without a cover a headphones icon tile stands in.
- Rows sit on three cards: playback (Play or Resume, Play next, Add to queue), places (Go to show, Share), removals (Remove from queue, Remove from Continue listening). The removals card only shows when one of them applies.
- Every action closes the sheet.
- Play: starts the episode (simulated; the mini-player shows it, and from the episode page and the Queue page the player opens). Label "Resume" when the episode is started (progress above 0). On Home and in lists, the episode that is playing has "Pause" instead.
- Play next: puts the episode at the top of the queue, toast "Playing next".
- Add to queue: puts it at the end, toast "Added to queue". Shown when the episode is not in the queue.
- Remove from queue: shown instead of Add to queue when the episode is in the queue. Takes it out, toast "Removed from queue" with Undo (puts it back in its place).
- Go to show (arrow tile): navigates to /shows/:id.
- Share: the phone's share sheet with the episode title and `/episodes/:id` (Web Share API); on desktop the link is copied, toast "Link copied". A cancelled share sheet does nothing.
- Remove from Continue listening: shown only for started episodes. The episode leaves Continue listening (its row there disappears; elsewhere the progress bar goes and the row shows the full length again), toast "Removed from Continue listening" with Undo.
- Long press (PO decision 2026-12-03): a long press (450 ms) on any episode row opens this sheet, everywhere `EpisodeRow` is used: `useEpisodeActions` passes `longPressHandlers` (src/shared/ui/longPress.ts) with every row, and Home's feed, the episode page and the player's Up next and More episodes do the same, as do the Queue page rows (QueueRow). A normal tap still opens the episode or plays it. Moving more than 8px cancels (the page scrolls), no text gets selected, the browser's long-press menu is off, and the click after it is swallowed. Feedback: the row's press highlight while held, a small shrink (none with reduced motion) and a short vibration where the phone supports it.
- Where a screen draws the real queue (player, Queue page), Play next / Add / Remove / Undo change that list; elsewhere they are remembered while the screen is open (PD-27). Dev: wire both to the queue and history services.

## Why this shape
A bottom drawer is the phone pattern for a short list of actions and is reachable with the thumb. Same sheet everywhere an episode row appears (PD-21).
- Add to queue and Remove from queue never show together (PO 2026-12-03): an episode is either in the queue or not, so only the action that changes its state is offered, and the list stays the same length.
- Removals sit last, on their own card, in the destructive colour (PO 2026-12-03, T-030: destructive actions read as destructive in every sheet). Remove from queue moved there from the queue slot so both "take away" actions are together; Undo still makes them cheap, so there is no confirm.
- Grouped cards instead of one flat list: the groups (play, go somewhere, remove) are visible at a glance, like Settings.
- Removals get an Undo toast rather than a confirm dialog: they are quick, reversible list edits, and a dialog would double the taps for the common case.
- Resume rather than Play for started episodes (Terms): says the episode continues at the progress the fan sees.
- Share replaces "Copy link" (PO 2026-12-03): the phone's share sheet reaches messengers directly and still offers Copy.
- Built on the one sheet base (T-030, D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.
- Long press in addition to ⋯ (T-039, PO): it is what fans try first on a phone list, and ⋯ stays as the visible way. One helper for every row, so no screen can forget it.
- Go to uses an arrow (PO 2026-12-03), the same icon on every Go to row in the app (this sheet, Follow actions, Shorts, the news sheet, the player menu, the show and news page menus): the mic said "show", but the row is about going somewhere, and one icon makes every Go to read the same. A plain right arrow, not the up-right one, which reads as leaving the app.
- Text emphasis (D25 levels, T-033): the episode title in the header is the focus. Action rows are content (88%): they are the reason the sheet opens, so they stay above utility, but below the title. The same row style is shared by every action sheet (sheetRowClass), so all sheets follow it.

## Dropped alternatives
- A dropdown menu next to ⋯: small targets on a phone.
- Swipe to remove on rows: invisible, and it would only work in lists, not on the episode page or the player.
- Per-screen sheets with their own extra actions: the PO asked for one shared sheet so every list behaves the same.
- Bare ghost-button rows with plain icons (before T-030): looked unfinished next to the Streak and Tune sheets.
- Remove from queue in the queue slot, neutral colour: the PO wants destructive actions to look destructive.
- A mic tile on Go to show (before 2026-12-03): replaced by the one Go to arrow.

## Open questions
- None.
