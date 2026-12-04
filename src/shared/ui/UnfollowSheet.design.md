# UnfollowSheet

Status: approved 2026-12-03 · 8c02fb9dbd18

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** UnfollowSheet (`src/shared/ui/UnfollowSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over BrowseScreen, EpisodeScreen, HostScreen, LibraryScreen, PlayerScreen, ShortsScreen, ShowScreen, TeamScreen, TileScreen)
- **Flow:** Browse, Content, Library, Player, Shorts
- **Role:** fan
- **Opened from:** BrowseScreen (opens it); EpisodeScreen (opens it); HostScreen (opens it); LibraryScreen (opens it); PlayerScreen (opens it); ShortsScreen (opens it); ShowScreen (opens it); TeamScreen (opens it); TileScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `name: string`; `kind: UnfollowKind`; `artwork?: string`; `monogram?: string`; `open: boolean`; `onOpenChange: (open: boolean) => void`; `onUnfollow?: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Confirms an unfollow (E3-1, PD-21) so a fan does not lose a team or show from the feed by a stray tap. Opened from a "Following" button or a ⋯ menu.

## Behaviour for developers
- Every caller passes the object as the page shows it: `name` (full name, "Harbor City Hawks", never the tag name "Hawks"), `kind` (`team`, `show` or `host`), `artwork` (crest, cover or photo) and `monogram` for when there is no artwork. `useFollows().requestUnfollow(id, target)` takes the same target.
- Header: the artwork at 64px, round for teams and hosts, square with 10px corners for shows (D10), with a small solid destructive badge (user-minus) on its corner; then "Unfollow <full name>?" and "You can follow again at any time."
- What changes, one line each on a soft card, worded per kind (`unfollowConsequences.ts`): the Home feed, the Wave, notifications.
- Unfollow: the parent unfollows, closes the sheet and shows "Unfollowed <full name>".
- Cancel, swipe down, scrim or Escape: closes, nothing changes.
- The sheet keeps the last target while it slides away, so its text never blanks mid-animation.

## Why this shape
Follow is one tap; unfollow is one tap plus a confirm, because losing a team from the feed is the costly mistake.
- PO 2026-12-03 (T-038): the old sheet (generic pink user-minus tile, short name, one grey line, a washed-out pink pill) read as an unfinished stub. A confirm has to show *what* it is about, so the header now carries the same crest, cover or photo as the page it came from; the badge says what will happen to it.
- Full name in the question: the short name is for tags in a dense feed; a final decision names the object exactly.
- The consequence is concrete and in the app's Terms (Home feed, Wave, notifications as Settings calls them), so the fan knows what they give up. "You can follow again at any time" takes the fear out without a second button.
- The Unfollow pill is solid destructive with dark text, built like the white primary pill (D22 proposal): it reads as the real, final action. The old 15% tint looked disabled.
- Built on the one sheet base (D22): handle, 28px top corners, popover fill, scrim, left-aligned header, soft-fill card in the body, primary pill over a ghost Cancel. Delete account and Clear history use the same decision layout.

## Dropped alternatives
- Swipe to unfollow in lists: rejected for Library (PD-25).
- Centred text with a red button over a grey filled Cancel (before T-030): two filled buttons competed; the ghost Cancel makes the one decision clear.
- A generic icon tile instead of the artwork (T-030 to T-037): it did not say which team or show; it looked like a placeholder.
- Consequence as one sentence: too vague ("will no longer appear in your feed") and it hid the Wave and notifications.
- Destructive text-only button (iOS style): next to the white pills in other sheets it looked weaker than Cancel.

## Open questions
- None.
