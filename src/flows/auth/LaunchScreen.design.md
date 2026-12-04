# LaunchScreen

Status: approved 2026-12-04 · 16e951cb3d3d

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** LaunchScreen (`src/flows/auth/LaunchScreen.tsx`)
- **Kind:** page
- **Route:** `/`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** nothing links here yet (reachable by its address and the DevBar)
- **Exits:** WelcomeScreen (navigate to `/welcome`)
- **States:** default, noArtwork
- **Data:** `useLaunchScreenData()` (inferred return type)
- **Custom components:** LaunchStage (`src/flows/auth/LaunchStage.tsx`)
<!-- facts:end -->

## Purpose

The app's opening. While the app loads, everyone who opens it sees a short sound-and-stadium moment that ends on the app's name and leads to Welcome.

## Behaviour for developers

- The app opens here (`/`), whoever the user is (PO 2026-12-04). Home is `/home`. At integration, a signed-in fan goes from here to Home instead of Welcome.
- Plays for at least 3.2 seconds and, while it plays, loads the fonts and the pictures of the first screens (Welcome, onboarding, the top of Home) so nothing jumps later (PO 2026-12-04). The other pictures load in the background. If they need longer, the mark pulses, up to 9 seconds. Then it goes to Welcome and replaces itself, so Back never returns here. A tap skips ahead.
- The mark and the name fly from the centre to the Welcome header (view transition). A browser without view transitions changes the screen at once.
- With reduced motion, only the finished mark and name show for 1.2 seconds.

## Why this shape

- Five sound bars fill the screen with the crowd behind them, then close into the app mark: the same bars are the mark, the Play sign and a pennant.
- The colour comes from the stadium photo (R2), the same one Welcome opens on, so the two screens read as one scene.

## Dropped alternatives

- A spinner or a progress bar: it shows waiting, not the product.

## Open questions

- None.
