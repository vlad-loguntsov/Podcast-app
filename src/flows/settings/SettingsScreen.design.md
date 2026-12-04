# SettingsScreen

Status: approved 2026-12-03 · 3df3c559588b

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** SettingsScreen (`src/flows/settings/SettingsScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/profile-picture`; `/settings`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** DeleteAccountDialog (opens it); HomeScreen (navigate to `/home`); LogOutDialog (opens it); PlayerScreen (link to `/player`); ProfilePictureSheet (opens it); SettingsScreen (navigate to `/settings`); StreakSheet (opens it); WelcomeScreen (navigate to `/welcome`); a computed address (link); a computed address (navigate)
- **States:** default, no-avatar, loading, error
- **Data:** `useSettingsScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
The Settings tab (E5-1, E5-3, E5-6, E1-12, E5-7). A signed-in fan checks who they are signed in as, changes their photo, reaches their preferences, notifications, password, support and legal pages, and logs out or deletes the account. Standard settings pattern (PD-22), so nobody has to learn it.

## Behaviour for developers
- Header: title "Settings" and the app-wide streak chip; the chip opens the streak sheet with the same data as Home and Browse (week, milestone, rest day, today's episode; PO decision 2026-12-03). "Play today's episode" opens Home, where the wave lives.
- Profile block (photo or initials, name, email) is one button: it opens the profile photo sheet. The sheet has its own address, `/settings/profile-picture`; it is open exactly while that route is shown, and closing it replaces the address with `/settings`.
- Preferences group: "Your teams and topics" → `/settings/preferences`; "Notifications" → `/settings/notifications`. No theme choice: the app is dark only (PO 2026-12-03); every screen forces dark on mount through `useDarkFirst()`, whatever is stored.
- Account group: Change password → `/settings/change-password`; Support → `/settings/support`.
- Legal group: Terms of Service → `/settings/legal/terms`; Privacy Policy → `/settings/legal/privacy`; About → `/settings/about`.
- Log out opens the Log out confirm; Delete account (quiet text button under it) opens the destructive confirm. Both confirms end on `/welcome` (route owned by T-017, not in this branch yet). Dev: actually sign out or delete before navigating.
- Version line at the very bottom, from data.
- States: `default` (photo), `no-avatar` (initials), `loading` (skeleton profile and three grouped blocks), `error` (text + Retry; Retry reloads the settings).
- Mini-player shows as on every logged-in screen (simulated playback).
- Appearance (PO decision 2026-12-03): only dark for now. When light returns: two options, Dark and Light; following the phone is not a third option, it only switches between those two (e.g. a Match system switch).

## Why this shape
- Grouped list on soft-fill cards, an icon tile per row, a chevron on rows that open a page: the settings layout every phone app uses (PD-22). Groups follow the card: Preferences, Account, Legal.
- Every row has the same padding on all four sides (14px, PO 2026-12-03), on this page and every Settings page: the icon tile sits as far from the card's top edge as from its side, so the rows read as evenly built. 14px rather than 16px keeps a row at 62px with the 32px tile (16px makes 64px rows that feel loose in a list of eight) and keeps the corners close to concentric (17px card, 7px tile). Group titles and footnotes line up with the row content at 14px.
- Dark only, no Appearance row (PO 2026-12-03): light mode is not designed screen by screen yet, so offering it would show half-finished screens. The light tokens stay in the theme for when it is.
- Profile on top and tappable as a whole: the familiar account header of phone settings; the pencil badge says the photo can be changed.
- Log out is a full-width soft button (common, reversible); Delete account is a quiet red text button below it (rare, destructive), as the wireframe asks: findable, never tapped by accident.
- Version as a small line at the end, where people look for it.
- Row wording follows the wireframe: "Your teams and topics" says what you manage; the card's "Preferences" became the group title.
- Text emphasis (D5 levels, T-033): the profile (name) and the page title are the focus. Settings rows are utility (72%) with utility icons and meta-level values (48%): they are navigation, not content. Group labels dropped to meta (48%) so they label the groups without competing with the rows.

## Dropped alternatives
- An Appearance row (Dark / Light segmented control): removed while the app is dark only; it comes back with light mode.
- Log out as a red row inside the Account group: mixes navigation rows with a one-off action.
- A separate Account page for name and email: one more tap for the two facts people check most.

## Open questions
- None.
