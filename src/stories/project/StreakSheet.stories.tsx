import { useState } from "react";
import { showById } from "@/flows/_mocks/catalog";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { StreakChip } from "@/shared/ui/StreakChip";
import { StreakSheet } from "@/shared/ui/StreakSheet";
import type {
  StreakDayState,
  StreakSheetData,
} from "@/shared/ui/StreakSheet.types";
import { withPhoneFrame } from "./storyFrame";

// Story fixtures (fictional). Today is Thursday.
const NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const week = (...states: StreakDayState[]) =>
  NAMES.map((name, i) => ({
    id: name,
    label: name[0],
    name: `${name}, ${states[i] ?? "upcoming"}`,
    state: states[i] ?? "upcoming",
  }));
const todayEpisode = {
  title: "Injury report and the Sunday outlook",
  meta: "Bears Today · 18 min",
  artwork: showById("bears-today")?.cover ?? "",
};
const best = "Best streak: 21 days";
// One missed day a week is a rest day (PO 2026-12-03).
const restLeft = { label: "1 rest day left this week", used: false };
const restUsed = { label: "Rest day used this week", used: true };

const states = {
  active: {
    status: "active",
    title: "13-day streak",
    message: "Today counts. See you tomorrow.",
    week: week("done", "done", "done", "today-done"),
    milestone: {
      label: "Next milestone: 14 days",
      caption: "1 to go",
      value: 93,
    },
    restDay: restLeft,
    best,
    todayEpisode,
  },
  pending: {
    status: "pending",
    title: "12-day streak",
    message: "Finish an episode today to make it 13.",
    week: week("done", "done", "done", "today"),
    milestone: {
      label: "Next milestone: 14 days",
      caption: "2 to go",
      value: 86,
    },
    restDay: restLeft,
    best,
    todayEpisode,
  },
  restDay: {
    status: "pending",
    title: "12-day streak",
    message:
      "Wednesday was your rest day. Finish an episode today to make it 13.",
    week: week("done", "done", "rest", "today"),
    milestone: {
      label: "Next milestone: 14 days",
      caption: "2 to go",
      value: 86,
    },
    restDay: restUsed,
    best,
    todayEpisode,
  },
  new: {
    status: "new",
    title: "1-day streak",
    message: "Day one. Come back tomorrow for day two.",
    week: week("done", "rest", "missed", "today-done"),
    milestone: {
      label: "Next milestone: 3 days",
      caption: "2 to go",
      value: 33,
    },
    restDay: restUsed,
    best,
    todayEpisode,
  },
  broken: {
    status: "broken",
    title: "Start a new streak",
    message:
      "Your 12-day streak ended yesterday: the rest day was already used. One episode today starts a new one.",
    week: week("done", "rest", "missed", "today"),
    milestone: {
      label: "Next milestone: 3 days",
      caption: "3 to go",
      value: 0,
    },
    restDay: restUsed,
    best,
    todayEpisode,
  },
} satisfies Record<string, StreakSheetData>;

function Demo({ days, streak }: { days: number; streak?: StreakSheetData }) {
  const [open, setOpen] = useState(true);
  const openSheet = () => setOpen(true);
  const playToday = () => setOpen(false);
  return (
    <>
      <StreakChip days={days} onClick={openSheet} />
      <StreakSheet
        open={open}
        onOpenChange={setOpen}
        days={days}
        streak={streak}
        onPlayToday={playToday}
      />
    </>
  );
}

const meta = {
  title: "Project/StreakSheet",
  component: StreakSheet,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof StreakSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Today already counts: no action, just "Got it". */
export const Active: Story = {
  args: { open: true, onOpenChange: () => {}, days: 13, streak: states.active },
  render: () => <Demo days={13} streak={states.active} />,
};

/** Today does not count yet: one gentle action, play today's episode. */
export const TodayNotDone: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    days: 12,
    streak: states.pending,
  },
  render: () => <Demo days={12} streak={states.pending} />,
};

/** Wednesday was missed: the week's rest day (shield) kept the streak. */
export const RestDayUsed: Story = {
  args: {
    open: true,
    onOpenChange: () => {},
    days: 12,
    streak: states.restDay,
  },
  render: () => <Demo days={12} streak={states.restDay} />,
};

/** A new streak: day one. */
export const NewStreak: Story = {
  args: { open: true, onOpenChange: () => {}, days: 1, streak: states.new },
  render: () => <Demo days={1} streak={states.new} />,
};

/** The last streak ended: grey flame, an invitation to start again. */
export const Broken: Story = {
  args: { open: true, onOpenChange: () => {}, days: 0, streak: states.broken },
  render: () => <Demo days={0} streak={states.broken} />,
};

/** A screen that passes only the number (Browse, Library, Settings today). */
export const NumberOnly: Story = {
  args: { open: true, onOpenChange: () => {}, days: 12 },
  render: () => <Demo days={12} />,
};
