# DeleteAccountDialog

Status: approved 2026-12-03 · 087334e27715

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** DeleteAccountDialog (`src/flows/settings/DeleteAccountDialog.tsx`)
- **Kind:** modal (shadcn AlertDialog)
- **Route:** none (opens over SettingsScreen)
- **Flow:** Settings
- **Role:** fan
- **Opened from:** SettingsScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `avatar?: string`; `initials: string`; `onConfirm: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Confirm account deletion (E5-7), opened from the quiet Delete account button at the bottom of Settings. Spells out what is lost before the fan commits.

## Behaviour for developers
- Header: the fan's photo (or initials) at 64px with a solid destructive trash badge, "Delete your account?", "This can't be undone." (wireframe frame 4).
- What goes, one line each on a soft card: followed teams and shows; queue, history and Continue listening; streak and profile.
- The screen passes `avatar` (current photo) and `initials`.
- Delete account (solid destructive pill): deletes the account (dev) and goes to `/welcome`.
- Cancel, tapping outside or Escape: closes, nothing changes.
- Password (PO decision 2026-12-03): deletion asks for the password first.

## Why this shape
- A destructive alert dialog with plain consequences and an easy Cancel, as in the wireframe.
- T-038: the same decision layout as Unfollow: the object (here the account, shown by its photo) with a destructive badge, the question, then what is lost as a short list, because a list of named things is read; a sentence is skimmed.
- The Delete account pill is solid destructive with dark text, like the white primary pill: a deliberate, final action. The 15% tint it had looked disabled.
- Same tokens as the sheets (D22): popover fill, 28px corners, scrim, left-aligned header, the main action as a full-width pill on top and a ghost Cancel under it.

## Dropped alternatives
- Typing "DELETE" or the password to confirm: heavier than the wireframe asks; can be added if legal requires it.
- A grace-period screen: not in the spec.
- Side-by-side buttons on a grey footer band (shadcn default, before T-030).
- A trash icon tile as the header (T-030): generic; the photo makes it personal and unmistakable.

## Open questions
- None.
