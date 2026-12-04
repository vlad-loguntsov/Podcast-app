# PreferencesScreen

Status: approved 2026-12-04 · dbbedb8793fd

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** PreferencesScreen (`src/flows/settings/PreferencesScreen.tsx`)
- **Kind:** page
- **Route:** `/settings/preferences`
- **Flow:** Settings
- **Role:** fan
- **Opened from:** HomeScreen (navigate)
- **Exits:** BrowseScreen (navigate to `/browse`); PlayerScreen (link to `/player`); TuneWaveSheet (opens it); a computed address (link); a computed address (navigate)
- **States:** default, empty, loading, error
- **Data:** `usePreferencesScreenData()` (inferred return type)
- **Custom components:** MiniPlayer (`src/shared/ui/MiniPlayer.tsx`); ProgressiveBlur (`src/shared/ui/ProgressiveBlur.tsx`)
<!-- facts:end -->

## Purpose
"Your teams and topics" (E2-2, E3-1, E3-2): the fan turns teams, shows and topics on or off after onboarding. This decides what the feed and the wave are built from.

## Behaviour for developers
- Your wave (PO decision 2026-12-03, one row since T-040), first group: the wave's tuning, the same setting as Home's Tune your wave. One row, "Tune your wave", with the 7px icon tile and a chevron (D14); its second line (meta level) sums up the saved tuning: teams and topics ("All on", "Game recap off", "2 off") · mix ("More news", "Balanced", "Deep dives") · length ("Any length", "Under 25 min", "25 min+"), e.g. "Game recap off · Balanced · Any length". The line wraps only between the parts. The row opens TuneWaveSheet with Save and Cancel (not Play wave). Save keeps the tuning (toast "Your wave is saved") and the summary shows it at once; Cancel or closing drops the changes. Tuning is remembered across visits, and a change here is the change on Home and the other way round; storage is the developer's. In the prototype the mock's saved tuning (Game recap off) is where both start, and a change lives for the page.
- Three groups after it: Teams, Shows, Topics. Each row: picture (team logo, show cover or topic icon), name, second line, switch. On = following.
- Followed items come first in each group. The order is fixed when the page opens; flipping a switch never moves a row.
- A switch applies at once (no Save). Dev: follow or unfollow the item.
- When nothing at all is on (state `empty`, or after turning everything off), a note sits on top: "Your wave plays curated picks", with a Browse teams button → `/browse`.
- States: `default`, `empty` (everything off, note shown), `loading` (skeleton groups), `error` (text + Retry).
- Back chevron: back to where the fan came from, or `/settings`.
- Long lists (PO decision 2026-12-03): once the catalog grows, add search and group teams by league.

## Why this shape
- Switches, not checkboxes or Follow buttons: a settings page lists on/off states, and the switch is the phone's on/off control.
- Every catalog item, followed first, so the fan can also add here without searching (the catalog is small). Onboarding's deck is fun once but slow for quick edits.
- The empty note (icon, text, button, PD-27) explains what happens without follows and offers the fuller way to find teams.
- Your wave is one row (T-040, PO: "three rows that lead to the same popup is wrong behaviour"). Three rows that all opened the same sheet promised three different places and delivered one. One row says what it does: there is one place to tune, the same as Home's right slot. The summary line keeps the at-a-glance answer the three values gave.
- Your wave opens the Tune sheet instead of repeating its controls as rows (T-039): one place for the controls and their live preview, so the two entries can't drift apart, and the fan sees what a change does before saving. The row's summary still shows the saved values, so the page answers "how is my wave tuned" at a glance. It sits first because the wave is the daily habit; the follow lists below are longer and change less often.
- Teams and topics in Your wave is not the same as following below: following decides what exists in the fan's world, Your wave only mutes some of it for the wave.
- Text emphasis (D25 levels, T-033): the page title is the focus; switch labels are content (88%) because the switches are what the page is for, descriptions are meta (48%).

## Dropped alternatives
- Three rows (Teams and topics, News or deep dives, Episode length) that all open the same sheet (T-039, dropped in T-040): each row looks like its own setting but opens the whole sheet, which reads as a mistake.
- Each of those rows opening its own picker (T-040): it would duplicate the sheet's controls in three small pickers, without the sheet's live "In your wave" preview, and Home would still tune in one place.
- Moving all the wave settings into the page as inline controls (T-040): Preferences would become a second copy of the sheet.
- Inline segmented controls for mix and length on this page (T-039): a second copy of the sheet's controls without its preview, and on a 390px row three segments do not fit beside a label.
- Sending the fan to Home to tune (T-039): leaves Settings for a setting.
- Only followed items plus a "Find more" button: turning one off would make it vanish, and adding it back needs another screen.
- Reusing onboarding's deck: playful for a first run, slow for a quick change.
- Title "Preferences" (T-040): dropped. The Settings row that opens the page and the Terms table both say "Your teams and topics" ("Preferences" is the Settings group, and listed under Avoid for this page), so the title keeps matching the row the fan tapped.

## Open questions
- None.
