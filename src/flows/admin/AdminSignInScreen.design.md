# AdminSignInScreen

Status: approved 2026-12-04 · 93fcacda3f2a

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** AdminSignInScreen (`src/flows/admin/AdminSignInScreen.tsx`)
- **Kind:** page
- **Route:** `/admin`
- **Flow:** Admin
- **Role:** admin
- **Opened from:** UsersScreen (navigate)
- **Exits:** UsersScreen (navigate to `/admin/users`)
- **States:** default, empty, wrongPassword, loading, error
- **Data:** `useAdminSignInScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Company admins sign in here to look after the app's users (E6-3). It's separate from the fan sign-in.

## Behaviour for developers

- Sign in is enabled with an email and a password. "Signing in…" briefly, then → `/admin/users` (simulated).
- `wrongPassword`: one message under the password, whichever of the two was wrong. `error`: "Couldn't sign you in" banner, the button tries again.
- Only admins can open anything under `/admin` (a guard, not in the prototype).

## Why this shape

- No sign-up and no Apple or Google: admins get their accounts from the company.
- The form is already filled in the prototype, the way a browser fills it for someone who signs in every day.

## Dropped alternatives

- Signing in through the fan app with an admin role: a fan's phone app and a work tool shouldn't share a door.

## Open questions

- How an admin resets a forgotten password.
