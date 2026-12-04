# AccountBlockedScreen

Status: approved 2026-12-04 · b78d48b16250

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** AccountBlockedScreen (`src/flows/auth/AccountBlockedScreen.tsx`)
- **Kind:** page
- **Route:** `/account-blocked`
- **Flow:** Auth
- **Role:** logged-out
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** WelcomeScreen (link to `/welcome`)
- **States:** default
- **Data:** `useAccountBlockedScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Tells a fan that an admin blocked their account (E6-3) and how to dispute it.

## Behaviour for developers

- Opens after signing in with a blocked account, and at once for someone who is blocked while using the app.
- Contact support opens the mail app with the support address. Back to start → `/welcome`.
- In the prototype, sign in with casey.morgan@example.com to see it.

## Why this shape

- A screen of its own, not an error under the form: the password is right, and trying again won't help.
- The reason isn't shown: it's written for admins.

## Dropped alternatives

- An error under the password field.

## Open questions

- None.
