# LinkExpiredScreen

Status: approved 2026-12-03 · a4c03e60993c

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LinkExpiredScreen (`src/flows/auth/LinkExpiredScreen.tsx`)
- **Kind:** page
- **Route:** `/reset-password/expired`; `/verify-email/expired`
- **Flow:** Auth
- **Role:** logged-out, unregistered
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** ForgotPasswordScreen (navigate to `/forgot-password`); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useLinkExpiredScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Shown when an old email link is opened (E1-4, E1-10): verification at `/verify-email/expired`, password reset at `/reset-password/expired`. It explains why and gives one way forward.

## Behaviour for developers

- Request new link: for verification, "Sending…" briefly, then → `/verify-email?resent=1` with a toast "New link sent"; Verify email opens with its Resend cooldown already running (an email just went out). For a reset → `/forgot-password` (the user enters the email again).
- `loading`: sending. `error`: "Couldn't send a new link" banner, the button retries.
- Back → previous screen (Welcome or Sign in when there is no history).

## Why this shape

- One screen for both links: same problem, same fix, only the sentence differs.
- Orange clock icon: a warning, not an error the user caused.
- No cooldown on this screen: Request new link leaves it right away, so the countdown belongs to the Resend button on the next screen.

## Dropped alternatives

- A banner on Verify email (wireframe variant): a link opened from the inbox needs its own landing screen.

## Open questions

- None.
