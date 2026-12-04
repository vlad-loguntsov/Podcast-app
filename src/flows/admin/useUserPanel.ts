import { useRef, useState } from "react";
import { toast } from "sonner";
import type { OpenUser, UserEvent } from "./adminUser";
import type { UserEventRow } from "./UserActivity.types";
import { userEventIcon } from "./userEventIcons";

const matches: Record<string, (event: UserEvent) => boolean> = {
  all: () => true,
  flagged: (event) => Boolean(event.violation),
  listening: (event) => event.type === "listening",
  follows: (event) => event.type === "follows",
  account: (event) => event.type === "account" || event.type === "admin",
};

const labels: Record<string, string> = {
  all: "All",
  flagged: "Flagged",
  listening: "Listening",
  follows: "Follows",
  account: "Account",
};

function toneOf(event: UserEvent): UserEventRow["tone"] {
  if (event.violation) return "focus";
  return event.type === "listening" || event.type === "follows"
    ? "utility"
    : "content";
}

/**
 * The open user: the activity filter, and the way from a violation to the
 * events behind it.
 */
export function useUserPanel(user: OpenUser) {
  const activityRef = useRef<HTMLElement>(null);
  const [view, setView] = useState({ filter: "all", violation: "" });
  const events = user.activity.flatMap((day) => day.events);
  const count = (value: string) => events.filter(matches[value]).length;

  return {
    activityRef,
    showNotice: user.violations.length > 0 || Boolean(user.block),
    violations: user.violations.map((violation) => {
      const total = events.filter((e) => e.violation === violation.id).length;
      return {
        ...violation,
        showLabel: total === 1 ? "Show event" : `Show ${total} events`,
        onShow: () => {
          setView({ filter: "flagged", violation: violation.id });
          activityRef.current?.scrollIntoView({ behavior: "smooth" });
        },
      };
    }),
    onCopyId: () => {
      void navigator.clipboard?.writeText(user.uid).catch(() => undefined);
      toast("User ID copied");
    },
    filter: view.filter,
    // Only filters that find something; the number only where it matters.
    filters: Object.keys(matches)
      .filter((value) => count(value) > 0)
      .map((value) => ({
        value,
        label: labels[value],
        count: value === "flagged" ? count(value) : undefined,
      })),
    // A toggle group reports "" when its active item is pressed again.
    onFilterChange: (filter: string) =>
      filter && setView({ filter, violation: "" }),
    days: user.activity
      .map((day) => ({
        label: day.label,
        events: day.events.filter(matches[view.filter]).map((event) => ({
          ...event,
          icon: userEventIcon[event.type],
          tone: toneOf(event),
          isFlagged: Boolean(event.violation),
          isFocused:
            user.violations.length > 1 && view.violation === event.violation,
        })),
      }))
      .filter((day) => day.events.length > 0),
  };
}
