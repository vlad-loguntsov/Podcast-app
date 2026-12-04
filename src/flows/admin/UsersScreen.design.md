# UsersScreen

Status: approved 2026-12-04 · 9a0f5330805e

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** UsersScreen (`src/flows/admin/UsersScreen.tsx`)
- **Kind:** page
- **Route:** `/admin/users`
- **Flow:** Admin
- **Role:** admin
- **Opened from:** AdminSignInScreen (navigate)
- **Exits:** AdminSignInScreen (navigate to `/admin`); BlockUserDialog (opens it); UsersScreen (link to `/admin/users`)
- **States:** default, user, needsReview, blockedUser, nothingFound, empty, loading, error
- **Data:** `useUsersScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Admins find a user, see what they did in the app, and block or unblock them (E6-3). It's a web page for a computer that also works on a tablet and a phone.

## Behaviour for developers

- Users are sorted by last active, newest first. Search looks in names, emails and user IDs as you type and works together with the filter. The numbers on the filters follow the search.
- Three statuses: Active, Needs review (the system noticed a violation and no admin has looked yet) and Blocked.
- A click on a row opens the user on the right: what to review, facts, activity by day. Close or Esc closes it.
- The user ID never changes, unlike the name and email. It can be copied.
- A profile picture opens large on a click, also one the system has removed.
- Show events on a violation sets the activity filter to Flagged and scrolls to it. With several violations its own events are highlighted.
- Activity filters: All, Flagged, Listening, Follows, Account (with admin actions). A filter that would find nothing is hidden. The filters stay in view while the activity scrolls.
- Mark as reviewed clears the violations at once, with Undo in the toast.
- Block user asks first (BlockUserDialog) and clears the violations. The panel then shows the reason and who blocked them. They're signed out on all devices and see "Your account is blocked" when they sign in.
- Unblock works at once, with Undo in the toast. Every action adds an entry to the activity.
- Width: from 1280 px the list and the user stand side by side; below that the user lies over the list. Below 1024 px the sidebar becomes a bar on top and controls get touch sizes. ID, Joined, Email (it moves under the name) and Last active leave the table when there's no room.
- Log out → `/admin`.

## Why this shape

- The user opens next to the list, so checking several users in a row takes one click each.
- Activity is a table with an icon for the kind of event. Listening and follows are quiet, account events are brighter, flagged ones have an orange mark: with a long history the eye finds what matters.
- Violations come first in the panel, with the two possible decisions right under them.
- Only statuses that need attention have a colour.
- Text can be selected here, unlike in the fan app (R10): admins copy emails.
- Compact sizes (text 13, controls 32): people work here with a mouse and scan long lists.

## Dropped alternatives

- The phone app's sizes: too large for a work tool (PO 2026-12-04).
- A page per user: going back and forth for every user.
- Managing shows, episodes and news: out of scope (PO 2026-12-04, users only).

## Open questions

- Dates in the activity filter: worth adding when the history is months long.
- Paging or endless scrolling for a real number of users.
- Which violations the system can really detect.
