# ProviderPromptScreen

Status: approved 2026-12-04 · 37a82ed3f034

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** ProviderPromptScreen (`src/flows/auth/ProviderPromptScreen.tsx`)
- **Kind:** page, with an inline drawer (shadcn Drawer)
- **Route:** `/welcome/apple`; `/welcome/google`
- **Flow:** Auth
- **Role:** unregistered
- **Opened from:** WelcomeScreen (link)
- **Exits:** a computed address (navigate)
- **States:** default, existingAccount, loading, error
- **Data:** `useProviderPromptScreenData()` (inferred return type)
- **Custom components:** none
<!-- facts:end -->

## Purpose

Marks where the Apple or Google screen opens (E1-1, E1-2, E1-8, E1-9), so "Continue with Apple / Google" on Welcome can be clicked end to end without a real provider (PD-28). One path per provider serves new and returning fans.

## Behaviour for developers

- Routes: `/welcome/apple`, `/welcome/google`, opened only from Welcome. The former `/sign-up/apple`, `/sign-up/google`, `/sign-in/apple`, `/sign-in/google` are gone (PO decision 2026-12-03: one button both signs up and signs in, so one path is enough).
- A plain bottom sheet over an empty page with the app mark and name: title "Apple sign-in" or "Google sign-in", the line "The provider's own screen opens here.", Continue and Cancel.
- Continue: "Connecting…" with a spinner for about a second (simulated), then the provider's answer decides where the fan lands: a new account → `/onboarding`; an account that already exists → signed in, `/home`.
- PO decision 2026-12-03: an existing account signs in right away and lands on Home. No "Account exists" or "Welcome back" screen, no "Sign in instead" step. Mock: the `existingAccount` state (same sheet, Continue goes to Home).
- Cancel, swipe down or closing → back to where the user came from (Welcome when there is no history).
- Transitions (D6, T-044): opening and closing cross-fade, never slide: this is a system sheet over the app, not a pushed page. Continue landing on Onboarding or Home cross-fades too (leaving the signed-out frame).
- `error`: "Couldn't reach Apple/Google" banner, the button becomes Try again.
- Real integration: the developer replaces the sheet with the native provider screen; the outcomes (new account, existing account, cancel, error) stay the same.

## Why this shape

- An obvious stub, not a fake account chooser (PO): a finished-looking chooser made reviewers think we were designing Apple's and Google's screens, which we don't control and which will look different on every device. The stub says what happens here and nothing more.
- One title for new and returning fans ("Apple sign-in"): the real providers show their own sign-in screen in both cases; whether a new account is created is the app's decision after it returns.
- Continue and Cancel are the only two outcomes the app has to handle from the provider, so they are the only two buttons. Continue is the one white primary.
- No extra screen for an existing account: the fan already proved who they are with Apple or Google, so asking them to "sign in instead" was a step with nothing to decide.
- No provider logos and no provider colours.
- The sheet is non-modal so the DevBar stays usable for reviewing states.

## Dropped alternatives

- The mocked account chooser (Apple share or hide email, Google account list): looked finished and invited design feedback on screens that aren't ours.
- Skipping the stub and jumping straight to Onboarding: hides a step users will actually see, and the cancel and error outcomes.
- An "Account exists" sheet with "Sign in instead": dropped by the PO (2026-12-03), the fan is signed in automatically.
- Separate sign-up and sign-in paths per provider: the same sheet twice once one button does both.

## Open questions

- None.
