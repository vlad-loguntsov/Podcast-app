# ForgotPasswordScreen

Status: approved 2026-12-04 · aa2ed27081ac

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ForgotPasswordScreen (`src/flows/auth/ForgotPasswordScreen.tsx`)
- **Kind:** page
- **Route:** `/forgot-password`
- **Flow:** Auth
- **Role:** logged-out
- **Opened from:** LinkExpiredScreen (navigate); SignInScreen (link)
- **Exits:** InboxSheet (opens it); SignInScreen (navigate to `/sign-in`); a computed address (navigate)
- **States:** default, sent, loading, error
- **Data:** `useForgotPasswordScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Users who forgot the password request a reset link (E1-10).

## Behaviour for developers

- Email field; Send link is enabled when the email looks valid. Submit shows "Sending…", then the screen turns into "Check your inbox" for that address.
- Check your inbox: Open email app → simulated inbox (new email → `/reset-password/k7f2q9`, older one → `/reset-password/expired`); Resend email → toast "Email resent", then a 30-second cooldown (disabled, "Resend in 0:30" counting down, then "Resend email" again); Back to sign in → `/sign-in`.
- `sent`: the inbox step directly. `error`: "Couldn't send the link" banner. `loading`: sending.
- The same message is shown whether or not an account exists for the email (developer rule, no account guessing).

## Why this shape

- One field and one button, then the same "Check your inbox" block as Verify email, so both email flows feel the same, cooldown included.
- Resend cooldown (PO): it stops repeated emails while the first one is still on its way, and the countdown tells the user an email was sent. It starts after Resend only: arriving on the sent step is the result of Send link, which has its own spinner.

## Dropped alternatives

- A separate route for the sent step: it is the same task; staying on one screen keeps Back simple.

## Open questions

- None.
