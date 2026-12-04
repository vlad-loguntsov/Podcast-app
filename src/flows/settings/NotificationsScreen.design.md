# NotificationsScreen

Status: approved 2026-12-03 · cb286e722b31

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** NotificationsScreen (`src/flows/settings/NotificationsScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/notifications`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** PlayerScreen (link to `/player`); a computed address (link); a computed address (navigate)
- **States:** default
- **Data:** `useNotificationsScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
Notification settings (PD-29): the same three switches as onboarding step 5, so the fan can change later what they chose there.

## Behaviour for developers
- Switches: New episodes from your teams; Game day and playoffs; Breaking news (trades, injuries). Each has a one-line description.
- A switch applies at once (no Save). Dev: store the choice and update push subscriptions.
- Footnote: notifications also need to be allowed in the phone's settings.
- State: `default` only (per card).
- Back chevron: back, or `/settings`.
- Phone permission off (PO decision 2026-12-03): show a banner "Notifications are off in your phone settings" with a link to them when the permission is denied (developer wires the permission check).

## Why this shape
- One group of three switches with short descriptions: the standard notification settings layout, with exactly the toggles and labels from onboarding (PD-29).
- The footnote answers the most common question ("I turned it on but get nothing").
- Text emphasis (D5 levels, T-033): the page title is the focus. Here the switches are the content of the page, so their labels are content (88%), not utility, and their descriptions meta (48%).

## Dropped alternatives
- A master "Allow notifications" switch on top: the phone already owns that; a second one confuses.
- Per-team notification settings: not in the spec; could live on the team page later.

## Open questions
- None.
