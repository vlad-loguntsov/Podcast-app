# ChangeEmailSheet

Status: approved 2026-12-03 · 812f22845d37

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ChangeEmailSheet (`src/flows/auth/ChangeEmailSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over VerifyEmailScreen)
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** VerifyEmailScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `value: string`; `canSubmit: boolean`; `onChange: (event: ChangeEvent<HTMLInputElement>) => void`; `onSubmit: (event: FormEvent<HTMLFormElement>) => void`; `onOpenChange: (open: boolean) => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

Fix the email address on Verify email (E1-4) without going back through the sign-up form.

## Behaviour for developers

- Opened by Change email. The field starts with the current address.
- Send link is enabled when the email looks valid; it closes the sheet, updates the address on Verify email and shows a toast "Link sent to …".
- Cancel (ghost) or swipe down closes without changes.

## Why this shape

- A small sheet with one field keeps the user on Verify email, which is still where they need to be.
- Send link is the white primary pill, Cancel a ghost button under it: the footer rule every sheet uses (T-030). An envelope tile heads the sheet.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.

## Dropped alternatives

- Back to the sign-up form: the password would have to be typed again.

## Open questions

- None.
