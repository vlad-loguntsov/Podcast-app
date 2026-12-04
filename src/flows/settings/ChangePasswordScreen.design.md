# ChangePasswordScreen

Status: approved 2026-12-03 · 91ffcf14cbec

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ChangePasswordScreen (`src/flows/settings/ChangePasswordScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/change-password`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** PlayerScreen (link to `/player`); a computed address (link); a computed address (navigate)
- **States:** default, error
- **Data:** `useChangePasswordScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
Change password (E5-5): the fan enters the current password and a new one; the app confirms and emails them about the change.

## Behaviour for developers
- Fields: Current password, New password. Each has a show / hide eye.
- Under New password: the shared strength meter (`PasswordField` with `strength`): four segments coloured by level, a verdict with a hint ("Fair · mix upper and lower case", "Good · add a symbol for strong", "Strong") and three rules with check marks: 8+ characters, upper and lower case, a number. Same component, rules and labels as Sign up and Reset password (`getPasswordStrength`).
- Save is disabled until Current is filled and all three rules are met. While saving: spinner and "Saving…".
- Wrong current password: red field and "That's not your current password. Try again."; it clears as soon as the fan edits the field.
- Success: back to the previous page (or `/settings`) and the toast "Password changed. We sent you an email about it."
- States: `default` (empty form), `error` (filled form showing the wrong-password message).
- Dev: verify the current password and send the email.

## Why this shape
- Two fields, no "repeat new password": the eye lets people check what they typed, which is what the repeat field was for.
- The rule checklist tells people what to do; a bar alone only says "weak".
- The error sits under the field it belongs to, not in a toast that disappears.

## Dropped alternatives
- A confirm-new-password field: extra typing on a phone; replaced by the eye.

## Open questions
