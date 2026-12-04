# PrivacyScreen

Status: approved 2026-12-03 · 1c0c497baa95

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** PrivacyScreen (`src/flows/settings/PrivacyScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/legal/privacy`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** PlayerScreen (link to `/player`); a computed address (link); a computed address (navigate)
- **States:** default, loading, error
- **Data:** `usePrivacyScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
Privacy Policy (E5-2, E1-6): the fan reads the document they agreed to at sign-up, from Settings and About.

## Behaviour for developers
- Document viewer (shared `LegalDocument`): last-updated line, a lead paragraph, numbered sections with paragraphs and bullet lists. The same document as `/legal/privacy` and the Sign up sheet (one mock, `_mocks/legal.ts`). The text is fictional sample copy.
- Share (top right): opens the phone's share sheet with the page title and address (shared useShare, Web Share API); on desktop the link is copied with the toast "Link copied".
- States: `default`, `loading` (skeleton lines), `error` ("Couldn't load this document" + Retry, Retry shows the document). No versioning in MVP (wireframe).
- Back chevron: back, or `/settings`.
- Format (PO decision 2026-12-03): native text in the app; Share may still send the PDF.

## Why this shape
- Native, readable text instead of the wireframe's PDF: it follows the phone's text size, works in dark mode and needs no PDF viewer. Same header and back pattern as every pushed page.
- A heading per section lets people scan to what they need.
- Text emphasis (D25 levels, T-033): the document title is the focus; section headings are content (88%).

## Dropped alternatives
- An embedded PDF viewer (wireframe frame 5): tiny text, pinch-zooming, no dark mode.
- Opening a web page in the browser: leaves the app.

## Open questions
- None.
