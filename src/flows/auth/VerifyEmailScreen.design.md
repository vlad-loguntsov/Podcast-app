# VerifyEmailScreen

Status: approved 2026-12-03 · d7522d09b10d

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** VerifyEmailScreen (`src/flows/auth/VerifyEmailScreen.tsx`)
- **Kind:** page
- **Route:** `/verify-email`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** SignUpScreen (navigate)
- **Exits:** ChangeEmailSheet (opens it); InboxSheet (opens it); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useVerifyEmailScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

After Create account the user confirms the email address (E1-4): we tell them where the link went and give them ways to reach it, resend it or fix the address.

## Behaviour for developers

- Shows the address the link went to and that the link works for one day.
- Open email app → simulated inbox sheet: the new email → `/verify-email/success`, the older one → `/verify-email/expired`.
- Resend email → "Resending…" briefly, then toast "Email resent" and a 30-second cooldown: the button is disabled and reads "Resend in 0:29" … "0:01", then "Resend email" again. `loading`: resending; `error`: "Couldn't resend the email" banner, Resend retries (no cooldown, nothing was sent).
- Change email → sheet with the email field and Send link; sending updates the address on screen, shows a toast "Link sent to …" and starts the same cooldown (an email just went out).
- Arriving from Request new link (`/verify-email?resent=1`) starts with the cooldown running.
- Back → previous screen (Sign up).

## Why this shape

- Envelope, big title and the address, then the three actions from most to least likely: open the inbox, resend, change the address (wireframe frame 3).
- Change email is a sheet, so a typo is fixed without filling in the whole form again.
- Resend cooldown with a visible countdown (PO): it stops a user from sending five emails in a row when the first is just slow, and the countdown itself confirms that something was sent. The label stays on the same button, so the layout never jumps; digits are tabular so the countdown doesn't wobble.
- The cooldown starts after every send (Resend, Change email, Request new link), not on first arrival from Sign up: the user hasn't asked for anything yet, and a disabled button on the first look would read as broken.

## Dropped alternatives

- Hiding Resend during the cooldown: the user would wonder where it went; a disabled button with a timer explains itself.
- A toast only, no cooldown: doesn't stop repeated sends.
- A 6-digit code instead of a link: not in the spec; links are what the backlog describes.

## Open questions

- None.
