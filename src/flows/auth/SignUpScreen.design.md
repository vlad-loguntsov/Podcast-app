# SignUpScreen

Status: approved 2026-12-04 · 471fc1d1a5ff

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** SignUpScreen (`src/flows/auth/SignUpScreen.tsx`)
- **Kind:** page
- **Route:** `/sign-up`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** SignInScreen (link); WelcomeScreen (link)
- **Exits:** LegalSheet (opens it); SignInScreen (link to `/sign-in`); VerifyEmailScreen (navigate to `/verify-email`); a computed address (navigate)
- **States:** default, filled, weakPassword, emailTaken, loading, error
- **Data:** `useSignUpScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

The email screen ("Continue with email" on Welcome). New fans create an account with email and password (E1-3) and accept the Terms and Privacy Policy (E1-5, E1-6); returning email fans go to Sign in from here.

## Behaviour for developers

- PO decision 2026-12-03: Sign in exists only for email, so this screen is the only way to reach email sign-in. "Already have an account? Sign in" sits right under the title and goes to `/sign-in`.

- Email, Password (show/hide toggle) and the required "I agree to the Terms and Privacy Policy" checkbox.
- Live strength under the password: four segments (red Weak, orange Fair, mint Good and Strong), the level with a hint ("add a symbol for strong") and the checklist 8+ characters / upper and lower case / a number. A symbol is a bonus that makes it Strong.
- Create account is enabled when the email looks valid, all three checklist rules are met and the box is checked. Submit shows "Creating account…" with a spinner, then → `/verify-email`.
- Terms and Privacy Policy open as sheets over the form (Done or swipe down closes them); what the user typed stays.
- `emailTaken`: error under the email with a Sign in link; the button stays disabled until the email changes. `error`: "Couldn't create your account" banner above the button, the button retries. `loading`: submitting. `weakPassword`, `filled`: review states.
- Back → previous screen (Welcome; also Sign in when the fan came from its Create account).

## Why this shape

- "Already have an account? Sign in" moved from under the button to under the title: it is now the only door to email sign-in, so it has to be seen before the fan starts typing, and at the top it stays visible when the keyboard covers the bottom of the screen. It is a text link, not a button, so Create account stays the one primary.
- One screen with both fields, the meter and the checkbox, as in mainstream apps (PD-22) and wireframe frame 2.
- The meter is segmented and coloured so the level reads at a glance; the checklist says exactly what is missing, so there is no error after submit.
- Legal documents open as sheets, not pages, so the form is not lost.
- Terms and Privacy Policy in the checkbox line are underlined: with primary now white, the link colour equals the text colour, so the underline is what marks them as tappable.
- The primary button sits at the bottom, in thumb reach, like on every auth screen.

## Dropped alternatives

- Two checkboxes (Terms, Privacy) from the wireframe: the card asks for one line covering both.
- A confirm-password field: the show/hide toggle covers typos with less typing.
- The Sign in link under the Create account button: hidden by the keyboard and read last, too quiet for the only way into email sign-in.
- A separate "Sign in" secondary button: competes with Create account for a minority of visitors.

## Open questions

- None.
