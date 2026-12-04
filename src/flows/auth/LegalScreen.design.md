# LegalScreen

Status: approved 2026-12-03 · a46d12351150

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LegalScreen (`src/flows/auth/LegalScreen.tsx`)
- **Kind:** page
- **Route:** `/legal/privacy`; `/legal/terms`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** WelcomeScreen (link)
- **Exits:** a computed address (navigate)
- **States:** default, loading, error
- **Data:** `useLegalScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Read the Terms of Service or the Privacy Policy before having an account (E1-5, E1-6), opened from the fine print on Welcome.

## Behaviour for developers

- `/legal/terms` and `/legal/privacy`: title, then the shared document body (`LegalDocument`): last updated date, lead paragraph, numbered sections with bullets. One mock source (`_mocks/legal.ts`) for these pages, the Sign up sheets and `/settings/legal/*`.
- Back → previous screen (Welcome when there is no history).
- `loading`: skeleton lines. `error`: "Couldn't load this document" with Retry (Retry shows the document). The text is fictional placeholder.

## Why this shape

- A plain reading page with a large title and short sections: legal text should be easy to scan on a phone.
- Same document, date and layout as the Sign up sheets and the Settings pages: the text a fan agreed to is the text they find later. Only the frame differs (signed-out top bar here, Settings header there).
- Text emphasis (D25 levels, T-033): the document title is the focus; section headings are content (88%), body text as before.

## Dropped alternatives

- Opening a PDF (wireframe note): a PDF viewer on a phone is hard to read and leaves the app.

## Open questions
