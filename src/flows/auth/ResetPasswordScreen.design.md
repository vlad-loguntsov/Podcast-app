# ResetPasswordScreen

Status: approved 2026-12-04 · de61a624f82b

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ResetPasswordScreen (`src/flows/auth/ResetPasswordScreen.tsx`)
- **Kind:** page
- **Route:** `/reset-password/:token` (sample `/reset-password/k7f2q9`)
- **Flow:** Auth
- **Role:** logged-out
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** HomeScreen (navigate to `/home`); SignInScreen (navigate to `/sign-in`)
- **States:** default, filled, weakPassword, loading, error
- **Data:** `useResetPasswordScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Where the reset link lands (E1-10): the user sets a new password and is signed in right away (SITEMAP 7b Q6).

## Behaviour for developers

- Reads `token` from the address; the developer checks it and sends an old or used token to `/reset-password/expired`.
- New password with show/hide and the same live strength as Sign up. Save and sign in is enabled when all three checklist rules are met; submit shows "Saving…", then → `/home` with a toast "Password saved".
- `error`: "Couldn't save your password" banner. `loading`: saving. `weakPassword`, `filled`: review states.
- Back → `/sign-in` (the user came from an email, there is no history).

## Why this shape

- The account email is shown under the title so the user knows which account they are changing.
- One field with show/hide instead of new + confirm: less typing on a phone, typos visible.

## Dropped alternatives

- Sending the user back to Sign in after saving: an extra step; the spec signs them in.

## Open questions

- None.
