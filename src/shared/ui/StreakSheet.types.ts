/**
 * A day in the streak week row.
 * done = counted; today-done = today, already counted; today = today, not yet;
 * missed = no episode finished; rest = missed, but it was the week's one
 * rest day, so the streak goes on (PO 2026-12-03); upcoming = later this week.
 */
export type StreakDayState =
  | "done"
  | "today-done"
  | "today"
  | "missed"
  | "rest"
  | "upcoming";

export type StreakDay = {
  id: string;
  /** One letter: "M". */
  label: string;
  /** Spoken name with state: "Monday, counted". */
  name: string;
  state: StreakDayState;
};

/** Today's suggestion under the streak (a short wave episode). */
export type StreakTodayEpisode = {
  title: string;
  /** "Bears Today · 18 min" */
  meta: string;
  artwork: string;
};

/**
 * Everything the streak sheet shows beyond the number. The owning screen
 * builds it; the sheet only lays it out.
 * active = today counted; pending = today not yet; new = day one;
 * broken = the last streak ended.
 */
export type StreakSheetData = {
  status: "active" | "pending" | "new" | "broken";
  /** Sheet title, per Terms: "12-day streak" (broken: "Start a new streak"). */
  title: string;
  /** One line under the title. */
  message: string;
  week: StreakDay[];
  milestone: {
    /** "Next milestone: 15 days" */
    label: string;
    /** "3 to go" */
    caption: string;
    /** Progress to it, 0–100. */
    value: number;
  };
  /**
   * The week's rest day (one missed day a week keeps the streak, PO
   * 2026-12-03): "1 rest day left this week" or "Rest day used this week".
   */
  restDay?: { label: string; used: boolean };
  /** "Best streak: 21 days" */
  best: string;
  todayEpisode?: StreakTodayEpisode;
};

export type StreakSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  days: number;
  /** Optional, so screens that only know the number keep working. */
  streak?: StreakSheetData;
  /** Plays today's episode (shown unless today already counts). */
  onPlayToday?: () => void;
};
