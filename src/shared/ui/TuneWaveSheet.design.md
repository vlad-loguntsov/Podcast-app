# TuneWaveSheet

Status: approved 2026-12-04 · d6a66447ff72

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** TuneWaveSheet (`src/shared/ui/TuneWaveSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over HomeScreen, PreferencesScreen)
- **Flow:** Home, Settings
- **Role:** fan, logged-in
- **Opened from:** HomeScreen (opens it); PreferencesScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `cover: string`; `title: string`; `summary: string`; `teams: TuneWaveItem[]`; `topics: TuneWaveItem[]`; `mix: string`; `mixOptions: TuneWaveOption[]`; `onMixChange: (value: string) => void`; `length: string`; `lengthOptions: TuneWaveOption[]`; `onLengthChange: (value: string) => void`; `preview: TuneWavePreviewRow[]`; `canPlay: boolean`; `onPlay: () => void`; `changed: boolean`; `onReset: () => void`; `action?: "play" | "save"`; `onAllPreferences?: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Lets the listener shape their wave without leaving Home: which teams and topics it plays, more news or more deep dives, and how long the episodes are. They see the result before they play it.

## Behaviour for developers
- Opens from "Tune your wave" in the deck controls, shown when the wave is the centre card, and from the Tune your wave row in Settings → Preferences → Your wave (PO decision 2026-12-03).
- The tuning is remembered (PO decision 2026-12-03): the sheet always opens on the saved tuning; the wave card holds the pool with the saved tuning. Home and Preferences edit the same setting. Storage is the developer's; in the prototype the mock's saved tuning (Game recap off, so Reset shows at once) is where both start, and a change lives for the page. Shared parts: `src/shared/ui/waveTuning.ts` (types, options, how a tuning picks the wave), `src/shared/hooks/useTuneWave.ts`.
- Header: the wave card's art (blurred, fading into the sheet), its title, "Tune your wave" and a live summary of the result ("4 episodes · 1 h 47 min") with the covers of those episodes. The summary is announced to screen readers when it changes.
- Teams and Topics: chips, all on by default. On = white fill with dark text, full-colour logo, check. Off = soft fill, grey logo, plus. An episode about a team that is off, or tagged with a topic that is off, leaves the wave. League-wide episodes stay unless their topic is off.
- Mix: More news · Balanced · Deep dives (segmented, one always on). More news puts news first, Deep dives puts analysis first; Balanced keeps the wave's own order.
- Episode length: Any length · Under 25 min · 25 min+.
- In your wave: the first four episodes the wave will play (number, cover, title, show and length, a News or Deep dive tag). Reset appears once anything differs from the default and puts every control back.
- Nothing matches: In your wave shows "Nothing matches" with a hint, the summary says "Nothing to play" and Play wave is disabled.
- Play wave (Home): saves the tuning, the wave card takes the In your wave episodes, plays from the first one, the sheet closes, toast "Your wave is updated". All preferences goes to `/settings/preferences`.
- Save (Preferences): saves the tuning, the sheet closes, toast "Your wave is saved", the Preferences row shows the new values. Cancel closes it.
- Closing any other way drops the changes; the next open starts from the saved tuning again.
- The wave is audio only: video episodes never appear here (they stay in the feed, on shows and in the player).
- Empty state (no followed teams): the Teams group is hidden; topics, mix and length still work on the curated wave.

## Why this shape
- A control panel, not a settings list: each control changes In your wave right away, so the listener sees what a choice does before committing. That is why there is one clear primary action (Play wave) instead of a switch that saves silently.
- Chips instead of switches: teams and topics are things in the wave, so they look like the tags on Home (same fill, round logos) and wrap in a few rows instead of one long list.
- Segmented controls for mix and length: three clear options, one always on; a slider would suggest precision the wave does not have.
- The wave's own art in the header ties the sheet to the card the listener just tapped.
- In your wave is at the end of the panel, and the summary with covers is in the header, so the result is visible even before scrolling.
- Text emphasis (D25): the sheet title is the focus; section labels (Teams, Topics, Mix, Episode length, In your wave) are content (88%), the same shared label as the team About sheet (T-038); the episode titles in "In your wave" are content, their meta meta (48%).
- One sheet for both entries (T-039): Preferences opens this sheet instead of its own copy of the controls, so the live preview explains a change in both places and the two can never disagree. The sheet moved to shared UI for that. Only the footer differs: Play wave on Home (the wave is right there), Save and Cancel in Settings.
- T-040: the line the PO saw under Teams was the header art's blur. A blurred image paints a few px past its own box, and the fade into the sheet only covered the box, so the bleed showed as a band just under the art's bottom edge (where Teams sits). The art box now clips its blur; the art and its fade stay, so the sheet still carries the wave card's look.
- T-038: the footer no longer sits on a hairline; the list fades out under it (the shared scroll footer of every sheet with a scrolling body and a footer), and the body ends with room so the last row clears the fade.
- T-043 (PO 2026-12-03): where the scrolling body meets the fixed header, content now fades out softly instead of being cut by a hard edge, with no line. It is a mask on the body (the shared `sheet-scroll-fade` edge of every scrolling sheet body), on the same eased curve as the app's other fades, so nothing is painted over the header art or the popover fill that could show as a seam. The top fade appears only once content is under the header, and the bottom fade above the footer goes away when the last row is reached, so the first and last rows are fully visible at the ends of the scroll.

## Dropped alternatives
- Switch rows that save at once with a "Saved" toast (the first version): looked like a settings page, and the listener never saw what changed.
- A slider from news to analysis: too fine for three real choices.
- Sending the listener to Preferences: too far for a quick change; it stays one tap away.
- Today's wave only, forgetting the tuning (T-039): the PO chose remembered tuning; a fan who mutes a topic once should not mute it every morning.
- Play wave from Preferences (T-039): playing from a settings page would start audio the fan did not ask for; Save there, Play on Home.
- The whole sheet scrolls, its top edge going off-screen (T-043): dropped by the PO; sheets keep the iOS system behaviour (top edge below the status bar, header and footer fixed, only the body scrolls).

## Open questions
- None.
