# VerifyEmailSuccessScreen

Status: approved 2026-12-04 · 4a9132f1a221

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** VerifyEmailSuccessScreen (`src/flows/auth/VerifyEmailSuccessScreen.tsx`)
- **Kind:** page
- **Route:** `/verify-email/success`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** OnboardingScreen (navigate to `/onboarding`); WelcomeScreen (navigate to `/welcome`)
- **States:** default, loading, error
- **Data:** `useVerifyEmailSuccessScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Where the verification link lands (E1-4): confirms the email and moves the new user on to Onboarding.

## Behaviour for developers

- `default`: "Email verified", Continue → `/onboarding`.
- `loading`: the app is checking the link; spinner, "Verifying your email…", Cancel → `/welcome`.
- `error`: "Couldn't verify your email" with Retry (checks again, then shows verified).
- An expired or used link goes to `/verify-email/expired` instead (the developer decides from the token).

## Why this shape

- One clear success message and one button: nothing else to decide at this moment.
- No back button: the user arrives from an email link, there is nowhere meaningful to go back to.

## Dropped alternatives

- Jumping straight into Onboarding without this screen: the user would not know the link worked.

## Open questions

- None.
