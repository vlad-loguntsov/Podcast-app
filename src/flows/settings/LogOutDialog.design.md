# LogOutDialog

Status: approved 2026-12-04 · ce41cd24acce

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LogOutDialog (`src/flows/settings/LogOutDialog.tsx`)
- **Kind:** modal (shadcn AlertDialog)
- **Route:** none (opens over SettingsScreen)
- **Flow:** Settings
- **Role:** fan
- **Opened from:** SettingsScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `email: string`; `avatar?: string`; `initials: string`; `onConfirm: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Confirm before logging out (E1-12), opened from Log out in Settings, so a stray tap doesn't sign the fan out.

## Behaviour for developers
- Header: the fan's profile photo (initials when there is none) at 64px, round, with a small white log-out badge; "Log out?"; the signed-in email on its own line; then what stays saved (follows, queue, history).
- The screen passes `email`, `avatar` (the current photo, after any change in the Profile photo sheet) and `initials`.
- Log out: signs out (dev) and goes to `/welcome`.
- Cancel or Escape: closes, nothing changes. Tapping outside does nothing.

## Why this shape
- A centred alert dialog is the standard confirm for a session-ending action; two buttons, the action on top on phones.
- Naming the email tells fans with more than one account which one they leave.
- Log out is not destructive (nothing is lost), so its pill is white, not red, and its badge is white too.
- T-038: the dialog shows the account itself (photo with a log-out badge) instead of a generic sign-out tile, the same decision layout as Unfollow and Delete account: the object, the question, what happens. The email moved out of the sentence onto its own line, where it no longer wraps mid-address.
- Same tokens as the sheets (D22): popover fill, 28px corners, scrim, left-aligned header, the main action as a full-width pill on top and a ghost Cancel under it.

## Dropped alternatives
- No confirm: Log out sits at the bottom of a long list and is easy to hit while scrolling; signing back in is a chore.
- Side-by-side buttons on a grey footer band (shadcn default, before T-030).
- A sign-out icon tile as the header (T-030): said what the action is, not whose account it ends.

## Open questions
- None.
