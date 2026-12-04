# LegalSheet

Status: approved 2026-12-03 · 6f340b4faf76

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LegalSheet (`src/flows/auth/LegalSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over SignUpScreen)
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** SignUpScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `document: { title: string; updated: string; intro: string; sections: LegalSectionData[]; }`; `onOpenChange: (open: boolean) => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose

Shows the Terms or the Privacy Policy over the sign-up form (E1-5, E1-6) so the user can read before agreeing without losing what they typed.

## Behaviour for developers

- Opened from the Terms and Privacy Policy links in the agreement line on Sign up.
- Title, last updated date, scrolling sections, Done. Done or swipe down closes it and returns to the form as it was.

## Why this shape

- A tall bottom sheet keeps the form in place underneath; reading and closing is one gesture.
- Opens at full height (the base maximum, below the status bar) because it is reading, not a choice. Done is the white primary pill: the only thing left to do after reading. A document icon tile heads it, like the other sheets (T-030).
- T-038: the text was cut by a hard edge at Done. It now fades out under the footer, the shared scroll footer used by Tune your wave and the team About sheet too.
- Built on the one sheet base (T-030, proposed D22): handle, 28px top corners, popover fill, scrim, left-aligned header with context media, actions as rows (7px icon tile + label) on soft-fill cards like Settings (D14), destructive rows in the destructive colour, white primary pill and ghost secondary at the bottom. Every popup in the app now reads the same, which the PO asked for.
- T-043 (PO 2026-12-03): where the scrolling body meets the fixed header, content now fades out softly instead of being cut by a hard edge, with no line. It is a mask on the body (the shared `sheet-scroll-fade` edge of every scrolling sheet body), on the same eased curve as the app's other fades, so nothing is painted over the header art or the popover fill that could show as a seam. The top fade appears only once content is under the header, and the bottom fade above the footer goes away when the last row is reached, so the first and last rows are fully visible at the ends of the scroll.

## Dropped alternatives

- Navigating to `/legal/*`: the typed email and password would be lost on Back.
- The whole sheet scrolls, its top edge going off-screen (T-043): dropped by the PO; sheets keep the iOS system behaviour (top edge below the status bar, header and footer fixed, only the body scrolls).

## Open questions

- None.
