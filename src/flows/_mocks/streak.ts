// The app-wide listening streak (PD-9): one source for every tab, so the
// streak sheet looks the same on Home, Browse and Settings (PO 2026-12-03).
// Today is Thursday. Fictional data only.

import type {
  StreakDayState,
  StreakSheetData,
} from "@/shared/ui/StreakSheet.types";
import type { WaveEpisode } from "@/shared/ui/waveTuning";
import { streakDays } from "./catalog";
import { popularPool, wavePool } from "./wave";

const WEEK = [
  ["mon", "M", "Monday"],
  ["tue", "T", "Tuesday"],
  ["wed", "W", "Wednesday"],
  ["thu", "T", "Thursday"],
  ["fri", "F", "Friday"],
  ["sat", "S", "Saturday"],
  ["sun", "S", "Sunday"],
] as const;
const DAY_STATE_NAMES: Record<StreakDayState, string> = {
  done: "counted",
  "today-done": "today, counted",
  today: "today, not yet",
  missed: "missed",
  rest: "rest day, streak kept",
  upcoming: "coming up",
};
const MILESTONES = [3, 7, 14, 30, 50, 100, 365];
const BEST_STREAK = 21;
/** One missed day a week is a rest day (PO 2026-12-03). */
const REST_LEFT = { label: "1 rest day left this week", used: false };
const REST_USED = { label: "Rest day used this week", used: true };

const streakWeek = (...states: StreakDayState[]) =>
  WEEK.map(([id, label, name], i) => {
    const state = states[i] ?? "upcoming";
    return { id, label, name: `${name}, ${DAY_STATE_NAMES[state]}`, state };
  });

const milestoneFor = (days: number) => {
  const target = MILESTONES.find((step) => step > days) ?? days + 100;
  const left = target - days;
  return {
    label: `Next milestone: ${target} days`,
    caption: `${left} to go`,
    value: Math.round((days / target) * 100),
  };
};

/** Today's suggestion: the shortest episode in the wave. */
const shortestOf = (pool: WaveEpisode[]) => {
  const episode = [...pool].sort(
    (left, right) => left.durationSeconds - right.durationSeconds,
  )[0];
  return {
    title: episode.title,
    meta: `${episode.showName} · ${episode.duration}`,
    artwork: episode.artwork,
  };
};
const todayEpisode = shortestOf(wavePool);
/** No follows yet: today's episode comes from the curated wave. */
export const curatedTodayEpisode = shortestOf(popularPool);

/**
 * Streak sheet states (story, Home and its DevBar): pending, active,
 * rest-day, new, broken. A single missed day is the week's rest day and keeps
 * the streak; a second one ends it.
 */
export const streakStates = {
  pending: {
    status: "pending",
    title: `${streakDays}-day streak`,
    message: `Finish an episode today to make it ${streakDays + 1}.`,
    week: streakWeek("done", "done", "done", "today"),
    milestone: milestoneFor(streakDays),
    restDay: REST_LEFT,
    best: `Best streak: ${BEST_STREAK} days`,
    todayEpisode,
  },
  active: {
    status: "active",
    title: `${streakDays + 1}-day streak`,
    message: "Today counts. See you tomorrow.",
    week: streakWeek("done", "done", "done", "today-done"),
    milestone: milestoneFor(streakDays + 1),
    restDay: REST_LEFT,
    best: `Best streak: ${BEST_STREAK} days`,
    todayEpisode,
  },
  "rest-day": {
    status: "pending",
    title: `${streakDays}-day streak`,
    message: `Wednesday was your rest day. Finish an episode today to make it ${streakDays + 1}.`,
    week: streakWeek("done", "done", "rest", "today"),
    milestone: milestoneFor(streakDays),
    restDay: REST_USED,
    best: `Best streak: ${BEST_STREAK} days`,
    todayEpisode,
  },
  new: {
    status: "new",
    title: "1-day streak",
    message: "Day one. Come back tomorrow for day two.",
    week: streakWeek("done", "rest", "missed", "today-done"),
    milestone: milestoneFor(1),
    restDay: REST_USED,
    best: `Best streak: ${BEST_STREAK} days`,
    todayEpisode,
  },
  broken: {
    status: "broken",
    title: "Start a new streak",
    message: `Your ${streakDays}-day streak ended yesterday: the rest day was already used. One episode today starts a new one.`,
    week: streakWeek("done", "rest", "missed", "today"),
    milestone: milestoneFor(0),
    restDay: REST_USED,
    best: `Best streak: ${BEST_STREAK} days`,
    todayEpisode,
  },
} satisfies Record<string, StreakSheetData>;

/** The streak every tab shows today (Home, Browse, Settings). */
export const currentStreak: StreakSheetData = streakStates.pending;
export { streakDays };
