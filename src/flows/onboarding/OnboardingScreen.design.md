# OnboardingScreen

Status: approved 2026-12-04 · 458159680f79

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** OnboardingScreen (`src/flows/onboarding/OnboardingScreen.tsx`)
- **Kind:** page
- **Route:** `/onboarding`
- **Flow:** Onboarding
- **Role:** logged-in
- **Opened from:** VerifyEmailSuccessScreen (navigate)
- **Exits:** HomeScreen (navigate to `/home`); a computed address (link); a computed address (navigate)
- **States:** default, leagues, teams, shows, notifications, ready, empty, loading, error
- **Data:** `useOnboardingScreenData()` returns `OnboardingData`
- **Custom components:** Deck (`src/shared/ui/Deck.tsx`); DeckControls (`src/shared/ui/DeckControls.tsx`); HeroBackground (`src/shared/ui/HeroBackground.tsx`); OnboardingLeaguesPanel (`src/flows/onboarding/OnboardingLeaguesPanel.tsx`)
<!-- facts:end -->

## Purpose

A new fan's first minute in the app (E2-1). They pick leagues, teams, shows and alerts, and watch their Home deck being built while they do it. At the end they press Play and are on Home, with their wave ready. Anyone who doesn't want to set things up can skip at any point and gets the curated default (E3-2).

## Behaviour for developers

- One route, `/onboarding`, with six steps kept in local state: intro, leagues, teams, shows, notifications, ready. The deck sits at the exact place and size Home uses on that phone height (only Teams makes it smaller) and never leaves the screen.
- Top bar: Back on the left from Teams on, five progress dots in the centre (current = wide pill) and Skip on the right (PO 2026-12-04). On ready only Back stays. Back goes one step back and keeps the picks. Skip goes to `/home`.
- Bottom button: "Let's go" on intro. On leagues and teams it reads "Skip for now" until something is picked, then "Continue · 2 leagues", "Continue · 3 teams". On shows, while there are more cards to set up, a wider "Next: <team>" leads to the next card and Continue stays small beside it; on the last card Continue grows over the whole row and turns white (PO 2026-12-04). On notifications it reads "Continue". It is hidden on ready, and disabled while leagues are loading.
- Intro: the deck is five empty dashed slots; title "Let's build your wave".
- Leagues: a panel slides up over the deck. Big tiles, any number can be on; an on tile lights up in white with a check. Continue (or Skip for now) slides the panel away and reveals Teams. Loading shows tile skeletons; error shows "Couldn't load leagues" with Retry.
- Teams, the layout: the deck opens smaller and shrinks with the finger as the list scrolls, down to a small card above the pinned search. When the search has focus, the top bar hides, the small deck takes its place and the page doesn't move for the keyboard. Picking a team keeps the keyboard open.
- Until ready, cards have no "N new" label and no episode segments (PO 2026-12-04).
- Teams: search (city or nickname) and the crests of the chosen leagues, grouped by league when there are several (all leagues if none were chosen). When the step opens, the deck spins from the middle slot to the first slot. Tapping a crest spins the deck to the next free slot while a copy of the crest flies into it; the team's card grows into that slot. So the first pick is the first card, the second pick the second, and the deck always rests on the newest. The deck keeps five places while picking (cards plus dashed slots), and at least two dashed slots after the last card. Tapping a picked crest removes its card. A search with no match shows "No teams match "…"". Skip for now with no teams goes straight to notifications; the deck stays as dashed slots.
- The Wave card is not in the deck on Teams, Shows or Notifications: the deck holds only the user's picks, in pick order.
- Shows: the deck spins to the first team. Under it, the centred team's shows as chips, then its league's shows when the league has any: each picked team's daily show starts selected (check), others show a plus. Swiping or tapping a side card changes the chips.
- Notifications: the deck rests on the first team; "Stay in the game" with three switches (New episodes on, Game day and playoffs on, Breaking news off). Nothing is sent: push is simulated (PD-28), and there is no OS permission prompt (PD-30).
- Ready: the Wave card grows in at the front of the deck and the deck spins back to it. Under it, only the pulsing Play, at Home's Play position, and "Your wave is ready" with "3 teams · 4 shows · 12 new episodes" (with no teams, "A starter mix of popular shows"). The user can still swipe the deck; Play takes the colour and the label of the centred card. Play fades the text and opens `/home?intro=1&start=<id of the centred card>` (`start=wave` for the Wave, a team's id for its mix: the same ids as Home's deck). Home shows the same deck with that card already playing and brings in its header, feed and tab bar.
- The background, the centre card's tint and Play take the colour of the centred card, as on Home.
- Picks live only while the wizard is open. A developer saves them (follows, shows, alert settings) on Continue and Play.
- States for review: default (intro), leagues, teams, shows, notifications, ready, empty (team search with no match), loading and error (leagues).
- Skip (PO decision 2026-12-03): lands on Home's curated state (an editors' pick), since nothing is chosen yet. A developer must open that state on Skip (E3-2; Home's `empty` state shows it). In the prototype Skip opens the regular Home.

## Why this shape

- Building the deck instead of filling in a form: each choice changes the thing the fan will use every day, so they see what a pick is for (a card they can play) instead of answering a questionnaire. The deck is the product's main object, so onboarding teaches it before Home does.
- The deck stays put from the first frame at its Home position (Teams shrinks it for the list), so the last step is already Home without its chrome. Pressing Play doesn't change screens; nothing jumps.
- The deck fills from the first card (PO feedback on T-018): before, the deck rested on the middle slot, the first pick landed in the second place and the Wave filled the first by itself, so the order looked random and the Wave looked like a pick the user hadn't made. Now the deck moves to the first slot as Teams opens and every pick lands in the next slot, centred, so the order the user sees is the order they picked.
- The Wave arrives only on Ready: it is the result of all the picks (a mix of their teams and shows), so it appears when the picks are done, in front, as the thing to press Play on. Before that, the deck shows only what the user chose.
- Play follows the centred card: if the user swipes to a team on Ready, that is what they want to hear first, so Home starts on that card instead of forcing the Wave.
- Leagues come first and in a panel over the deck: leagues add no cards, so they get a full-height list of big tiles that is easy to scan, then they get out of the way. They also shorten the team list that follows.
- Crests (not a list of names) for teams: fans recognise logos faster than names, and the crest is what flies into the deck, so the pick and its result are visibly linked.
- Shows per centred team: the deck already holds one card per team, so swiping it is the natural way to move between teams, and only a few chips show at a time. The daily show is pre-selected because it is what most fans of a team follow. League shows sit after each team's own shows, since there is no Wave card to hold them on this step.
- The deck shrinks instead of hiding while the list scrolls: the list gets the screen, and a pick still flies into a deck the fan can see.
- The wide button on shows leads to the next card, so it is clear each team has its own shows.
- Switches for alerts, under the same deck: the same control Settings uses for the same three alerts, and keeping the layout keeps the deck in sight up to the end.
- "Skip for now" in the main button until something is chosen, so the fan never has to look for a way past a step; the top Skip leaves the whole setup.
- Text emphasis (D25 levels, T-033): each step's title is the focus. Sub-headings in a step ("Stay in the game", show chips title) are content (88%), descriptions utility, so the step reads title first.

## Dropped alternatives

- A classic wizard of separate pages (leagues, teams, shows, done): the result appears only at the end, and the move to Home is a screen change.
- One long form with sections: fastest to build, but it doesn't show what the picks are for.
- An OS permission prompt frame after the switches: dropped by the product owner (PD-30); push is simulated.
- A summary page with the picks before Home: the deck itself is the summary.
- The Wave added with the first pick (the T-018 version): it filled a place the user didn't pick and made the first pick land second.
- Tappable dots to go back: replaced by a Back button, which is easier to find and hit.
- Play always starting the Wave: ignored a card the user had just centred on purpose.

## Open questions
- None.

