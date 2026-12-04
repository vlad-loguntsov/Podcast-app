# StreakSheet

Status: approved 2026-12-04 · b3c51ed990b6

<!-- facts:begin (generated from code; never edit by hand) -->
- **View:** StreakSheet (`src/shared/ui/StreakSheet.tsx`)
- **Kind:** drawer (shadcn Drawer)
- **Route:** none (opens over BrowseScreen, HomeScreen, SettingsScreen)
- **Flow:** Browse, Home, Settings
- **Role:** fan, logged-in
- **Opened from:** BrowseScreen (opens it); HomeScreen (opens it); SettingsScreen (opens it)
- **Exits:** closes back to the screen that opened it
- **States:** see the owning screen
- **Data:** `open: boolean`; `onOpenChange: (open: boolean) => void`; `days: number`; `streak?: StreakSheetData`; `onPlayToday?: () => void`
- **Custom components:** none
<!-- facts:end -->

## Purpose
Shows the fan their app-wide listening streak (E3-16, PD-9) as a small celebration, and makes keeping it easy: how this week went, how far the next milestone is, and one tap to play today's episode when today does not count yet. Opened by tapping the streak chip.

## Behaviour for developers
- Opened from the StreakChip in any tab header; the screen owns `open`.
- `days` alone gives the hero (flame, "N-day streak") and the rule. `streak` adds the week row, the milestone card and today's episode. Every tab with the streak chip passes the same `streak` (PO decision 2026-12-03): Home, Browse and Settings read one mock (`_mocks/streak.ts`, `currentStreak`), so the sheet is the same everywhere. Library has no streak chip (an earlier PO decision; see LibraryScreen), so it has no sheet. From Browse and Settings, "Play today's episode" opens Home, where the wave lives.
- States (`streak.status`):
  - active: today already counts. Bright flame, today's circle filled with a ring. Only "Got it".
  - pending: today does not count yet. Dimmer flame, today's circle dashed. Today's episode, "Play today's episode" (primary) and "Not now".
  - new: a streak of 1 (yesterday was missed, today counts). Like active, with a "Day one" message.
  - rest day used (Home's `rest-day` DevBar state, story RestDayUsed): still pending, Wednesday shows the shield, the message names the rest day, the line under the milestone says "Rest day used this week".
  - broken: the last streak ended. Grey flame, no glow, title "Start a new streak", milestone back to the first step (3 days). Shows the play action.
- Week row, Monday to Sunday: done (orange with a flame), today-done (same with a ring), today (dashed outline), rest (a soft orange circle with a shield: missed, but covered by the rest day), missed (grey dot), upcoming (empty).
- Rest day (PO decision 2026-12-03): one missed day per week does not break the streak. It shows as a shield on that day, and a line under the milestone (shield + text) says "1 rest day left this week" (orange shield) or "Rest day used this week" (grey shield). A second missed day in the same week ends the streak (states new and broken now show a rest day and then a missed day). Dev: the week runs Monday to Sunday; the rest day is spent automatically on the first missed day.
- Milestones: 3, 7, 14, 30, 50, 100, 365 days. The card shows the next one, days to go, a progress bar and the best streak.
- "Play today's episode" plays it in place (toast "Playing <title>") and closes the sheet. "Not now", "Got it" or a swipe down close it.
- A day counts at 90% of an episode (PD-7, Terms); one missed day a week is the rest day, a second one resets the streak to 1. The rule line in the sheet and the Support FAQ say so.
- Motion on open: the flame pops in (scale with a soft overshoot), its glow pulses slowly, the title rises, the week's days pop in left to right. All of it is off with reduced motion.

## Why this shape
Public research on streak design agrees on a few things, and the sheet takes them:
- **A big flame and number as the hero.** The number is the reward; showing it large is the celebration. No confetti: the app is used daily and a party every day turns into noise. A glow and one pop on open are enough.
- **The week row.** Every popular streak design shows the current week with done and missed days. It turns one number into a visible chain, and an empty dashed "today" is a gentle nudge without a warning.
- **The next milestone with progress.** Near goals work better than a far one; 14 is reachable, 365 is not. Steps are short at first (3, 7, 14) and longer later, so a new fan gets a first win within days.
- **One positive action, not a threat.** Retention research warns that streaks turn from pride into fear as they grow ("don't lose your streak"). The sheet never warns; it offers today's shortest wave episode and a "Not now" that is equally easy.
- **Best streak.** After a break the fan keeps their record, so a reset does not erase what they did. This is the "recovery-first" advice: a broken streak shows an invitation to start again, in grey, not red.
- **Orange flame.** The only warm colour on dark Home. It comes from the chart palette (chart-4) so the theme still owns it.

- Text emphasis (D25 levels, T-033): the streak count is the focus; today's episode title is content (88%), labels and days lower.
- The rest day as a shield (T-039, PO): the research's recovery mechanic, shown where the fan looks for missed days. A shield reads as "protected", not as a failure, and its line under the milestone answers "can I skip today?" before the fan has to ask. Orange while it is left, grey once used, so it is a resource, not a warning.
- T-038: today's episode floated loose above the button. It now sits on a soft-fill card like the week and the milestone, as a typical row (D27: row title, meta line at the meta level), so the button clearly plays that episode.
- T-043 (PO 2026-12-03): where the scrolling body meets the fixed header, content now fades out softly instead of being cut by a hard edge, with no line. It is a mask on the body (the shared `sheet-scroll-fade` edge of every scrolling sheet body), on the same eased curve as the app's other fades, so nothing is painted over the header art or the popover fill that could show as a seam. The top fade appears only once content is under the header, and the bottom fade above the footer goes away when the last row is reached, so the first and last rows are fully visible at the ends of the scroll.

## Dropped alternatives
- A full streak page with history: too heavy for one number; the week row gives the recent history.
- Confetti or a fanfare on every open: celebrates every day the same, becomes noise.
- A red "Your streak is at risk" warning: the research shows loss-framed messages drive burnout and churn.
- A calendar month grid: too much for a bottom sheet; a week is what the fan can still change.
- The whole sheet scrolls, its top edge going off-screen (T-043): dropped by the PO; sheets keep the iOS system behaviour (top edge below the status bar, header and footer fixed, only the body scrolls).

## Open questions
- Should Library get the streak chip back, now that every other tab shows the full sheet? (It was moved out by the PO earlier.)
