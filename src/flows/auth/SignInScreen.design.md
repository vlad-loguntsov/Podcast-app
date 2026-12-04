# SignInScreen

Status: approved 2026-12-04 · 5aa01e001fa9

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** SignInScreen (`src/flows/auth/SignInScreen.tsx`)
- **Kind:** page
- **Route:** `/sign-in`
- **Flow:** Auth
- **Role:** logged-out
- **Opened from:** ForgotPasswordScreen (navigate); ResetPasswordScreen (navigate); SignUpScreen (link)
- **Exits:** ForgotPasswordScreen (link to `/forgot-password`); SignUpScreen (link to `/sign-up`); a computed address (navigate)
- **States:** default, filled, wrongPassword, loading, error
- **Data:** `useSignInScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Returning email users sign in (E1-7) or start a password reset (E1-10). Apple and Google fans never come here: "Continue with Apple / Google" on Welcome signs them in.

## Behaviour for developers

- Reached only from the email screen (`/sign-up`, "Already have an account? Sign in"), and from Forgot password, Reset password and Link expired on the way back.
- PO decision 2026-12-03: Sign in is email and password only. The Apple and Google buttons and the "or" divider are removed; those fans use Welcome.
- Email and Password (show/hide). Sign in is enabled when the email looks valid and the password is not empty; submit shows "Signing in…", then → `/home`. A blocked account → `/account-blocked`.
- Forgot password? → `/forgot-password`.
- PO decision 2026-12-03: "New here? Create account" → `/sign-up` (the email sign-up form), not Welcome.
- `wrongPassword`: "Wrong email or password. Try again or reset your password." under the password; typing clears it. `error`: "Couldn't sign you in" banner. `loading`: submitting. `filled`: review state.
- Back → previous screen (the email screen; `/sign-up` when there is no history).
- Transitions (D6, T-044): arriving here, Forgot password and Create account slide in from the right; Back slides out. Landing on Home after Sign in cross-fades (from the signed-out frame into the app), it doesn't slide.

## Why this shape

- Email only: the fan who opens this screen has already chosen email, so provider buttons here repeated Welcome and pushed the form down.
- Create account goes to the email form: the fan is already on the email path, so sending them back to Welcome to pick email again was a detour.
- Forgot password sits right under the password, where people look when it fails. It is white and underlined like every other text link: with a white primary, colour alone no longer marks a link.
- The wrong-password message names both fields: we never say which one was wrong.

## Dropped alternatives

- A "Remember me" switch: phones stay signed in by default.
- Apple and Google on top with an "or" divider (wireframe frame 4): dropped by the PO (2026-12-03), they live on Welcome.

## Open questions

- None.
