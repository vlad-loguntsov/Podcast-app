# InboxSheet

Status: approved 2026-12-03 · 52d83c5c05b4

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** InboxSheet (`src/flows/auth/InboxSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over ForgotPasswordScreen, VerifyEmailScreen)
- **Flow:** Auth
- **Role:** logged-out, unregistered
- **Opened from:** ForgotPasswordScreen (opens it); VerifyEmailScreen (opens it)
- **Exits:** a computed address (link); closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `address?: string`; `messages: { id: string; sender: string; subject: string; preview: string; time: string; unread?: boolean; to: string; }[]`; `onOpenChange: (open: boolean) => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

A simulated email app (PD-28) so the links in the verification and password reset emails can be clicked in the prototype.

## Behaviour for developers

- Opened by Open email app on Verify email and on Forgot password.
- Header: inbox tile, "Inbox", and the address the mail went to (`address`, the email on the screen behind).
- Lists two emails: the new one (unread, blue dot before its time, sender at the content level) opens the success or reset screen, the one from two days ago opens the expired-link screen.
- Each email: sender and time on top (meta), subject as a row title, one line of preview (meta).
- In the real app this sheet does not exist: Open email app opens the mail app, and the link opens the app by deep link.

## Why this shape

- Looks like an inbox list (sender, time at the right end, subject, preview), so it is obvious what it stands for. The two emails make both outcomes reachable without the DevBar.
- The emails sit on one soft-fill card with an envelope tile each, and the header has an inbox icon tile: the same list shape as every other sheet (T-030).
- T-038: the header said "Simulated email app. Tap an email to open its link.", prototype talk inside the product. It now shows the address, the way a mail app does, and the unread dot points at the email to tap. Subject and preview follow the typical row (D27): row title, then meta-level text.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.

## Dropped alternatives

- Only the DevBar for the expired state: the reviewer could not reach it by clicking.

## Open questions

- None.
