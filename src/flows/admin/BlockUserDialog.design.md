# BlockUserDialog

Status: approved 2026-12-04 · 01c6c68db0b9

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** BlockUserDialog (`src/flows/admin/BlockUserDialog.tsx`)
- **Kind:** modal (shadcn AlertDialog)
- **Route:** none (opens over UsersScreen)
- **Flow:** Admin
- **Role:** admin
- **Opened from:** UsersScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `user: OpenUser`; `reason: string`; `canBlock: boolean`; `onReasonChange: (event: ChangeEvent<HTMLTextAreaElement>) => void`; `onConfirm: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

An admin confirms blocking a user and writes down why.

## Behaviour for developers

- The reason starts with the violations to review, if there are any. The admin can change it.
- Block user is enabled once there's a reason. The user is blocked at once and the toast says so.
- Cancel or Esc closes the dialog; the user stays open.

## Why this shape

- It asks first because it throws someone out of the app. Unblocking harms no one, so it doesn't ask.
- The reason is required: the next admin who opens the user needs it. The user never sees it.

## Dropped alternatives

- A list of ready-made reasons: no one knows the common ones yet.

## Open questions

- None.
