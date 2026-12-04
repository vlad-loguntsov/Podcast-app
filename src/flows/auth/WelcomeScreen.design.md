# WelcomeScreen

Status: approved 2026-12-04 · c655fb377f36

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** WelcomeScreen (`src/flows/auth/WelcomeScreen.tsx`)
- **Kind:** page
- **Route:** `/welcome`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** AccountBlockedScreen (link); LaunchScreen (navigate); SettingsScreen (navigate); VerifyEmailSuccessScreen (navigate)
- **Exits:** LegalScreen (link to `/legal/privacy`); LegalScreen (link to `/legal/terms`); ProviderPromptScreen (link to `/welcome/apple`); ProviderPromptScreen (link to `/welcome/google`); SignUpScreen (link to `/sign-up`)
- **States:** default, noVideo
- **Data:** `useWelcomeScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

First screen after Launch for someone who is signed out (E1-1, E1-2, E1-3). It sells the product in one line over a stadium video and offers the three ways in: Apple, Google and email. Apple and Google serve new and returning fans alike; returning email fans reach Sign in from the email screen.

## Behaviour for developers

- Background: muted, looping, inline video (`/brand/welcome.mp4`) under a dark gradient. Variant `noVideo` shows the plain dark background only (video failed or reduced motion).
- Continue with Apple → `/welcome/apple`. Continue with Google → `/welcome/google`. Continue with email → `/sign-up` (its "Already have an account? Sign in" leads to email sign-in).
- PO decision 2026-12-03: one "Continue with Apple / Google" both signs up and signs in. A new provider account goes on to Onboarding; one that already has an account is signed in and lands on Home, with no extra screen.
- PO decision 2026-12-03: no "I have an account" on Welcome. Sign in exists only for email, so it lives on the email screen.
- Fine print: Terms → `/legal/terms`, Privacy Policy → `/legal/privacy` (pages with Back).
- PO decision 2026-12-03: the fine print stays on Welcome.
- Log out and Delete account in Settings land here, with a cross-fade (leaving the app frame, D6).
- Transitions (D6, T-044): Continue with email and the fine-print pages slide in from the right; Back slides them out. The whole frame moves. Continue with Apple / Google cross-fades into the provider sheet and Cancel fades back. While a page slides over Welcome, the video is held as a still of its current frame; on the way back the video shows its poster (`/brand/welcome.webp`, the first frame) until it plays, so the background never flashes dark.
- No tab bar, no mini-player. Dark only, like every screen.
- Apple and Google are equal (PO 2026-12-03): both are white primary pills, neither is preferred; Continue with email is the glass secondary under them.

## Why this shape

- Video first, buttons at the bottom within thumb reach: the pattern of mainstream media apps (PD-22). The brand moment is the stadium, not a logo.
- Three buttons, not four: with Apple and Google covering returning fans too, a separate "I have an account" would only serve email fans, and next to "Continue with Apple" it suggested Apple fans had to pick a side. Email sign-in is one tap away on the email screen.
- The app mark is plain white, like the primary button, so there is no second brand colour on the screen.
- Apple and Google buttons carry their own marks (PO 2026-12-03): both providers' guidelines allow these buttons only with their logo. Apple: the Apple logo in the button's text colour. Google: the standard four-colour G (an image file, `public/brand/google-g.svg`, so its fixed brand colours stay out of the theme). The provider stub screen stays neutral, without their marks, so the prototype never imitates a real Apple or Google sign-in screen.
- The fine print exists because Apple and Google skip the sign-up form, so this is where those users see the Terms.

## Dropped alternatives

- Apple as the only white primary button with Google on glass (until 2026-12-03): it ranked one provider above the other; the PO wants them equal.
- Wording-only provider buttons (until 2026-12-03): against Apple's and Google's sign-in button guidelines.
- A carousel of feature slides before the buttons: slower and not in the wireframe.
- "I have an account" as a fourth, quiet text button: dropped by the PO (2026-12-03), see above.

## Open questions

- None.
