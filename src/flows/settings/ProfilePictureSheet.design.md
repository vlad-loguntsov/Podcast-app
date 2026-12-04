# ProfilePictureSheet

Status: approved 2026-12-03 · 009a72db17b2

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ProfilePictureSheet (`src/flows/settings/ProfilePictureSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over SettingsScreen)
- **Flow:** Settings
- **Role:** fan
- **Opened from:** SettingsScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `initials: string`; `avatar?: string`; `onTakePhoto: () => void`; `onChoosePhoto: () => void`; `onRemovePhoto: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Change or remove the profile photo (E5-6), opened from the profile block in Settings (route `/settings/profile-picture`). The fan sees the current photo and picks a new one or goes back to initials.

## Behaviour for developers
- Header: the current photo (64px), or the initials when there is none, next to the title and a line that says which.
- Take photo and Choose from library share one card; Remove photo sits alone on a second card in the destructive colour.
- Take photo: opens the camera (simulated: a sample photo is set and the toast "Profile photo updated" shows).
- Choose from library: opens the photo picker (simulated the same way).
- Remove photo: only shown when there is a photo; back to initials, toast "Profile photo removed".
- Every action closes the sheet; dragging down or tapping outside closes it too and returns to `/settings`.
- Dev: the real camera, picker and upload; an error toast if the upload fails.
- Crop (PO decision 2026-12-03): after picking a photo the fan crops it to a circle before saving.

## Why this shape
- A bottom sheet with three actions is the phone pattern for a photo choice (wireframe frame 2) and keeps Settings in view.
- Wording follows the wireframe (Take photo, Choose from library, Remove photo) rather than the card's "Upload / Change": it names where the picture comes from.
- Remove is red and last, and hidden when there is nothing to remove.
- The photo stays in the header as the context, like the crest on a team sheet: the fan sees what will change before picking.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.
- Text emphasis (D5 levels, T-033): the sheet title and the photo are the focus; action rows are content (88%) through the shared sheet row style.

## Dropped alternatives
- A full page with an editor: too heavy for a one-tap change.
- A dropdown menu next to the avatar: small targets on a phone.
- A big centred 96px preview (before T-030): the one centred sheet in a left-aligned set; the header media does the same job.

## Open questions
- None.
