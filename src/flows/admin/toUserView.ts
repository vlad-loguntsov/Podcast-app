import type { OpenUser, UserStatus } from "./adminUser";
import type { useUsersScreenData } from "./useUsersScreenData";

export type AdminUser = ReturnType<typeof useUsersScreenData>["users"][number];

/** "Jordan Davis" → "JD". */
const initialsOf = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

const count = (value: number, noun: string) =>
  `${value} ${noun}${value === 1 ? "" : "s"}`;

export function statusOf(user: AdminUser): UserStatus {
  if (user.blocked) return "blocked";
  return user.violations?.length ? "review" : "active";
}

/** The reason an admin starts from: what the system noticed. */
export const reasonFor = (user: AdminUser) =>
  [
    ...new Set(
      user.violations?.map(({ title, detail }) => `${title}. ${detail}.`),
    ),
  ].join("\n");

/** Wording and derived fields of one user. */
export function toUserView(user: AdminUser): OpenUser {
  const { teams, shows } = user.follows;
  return {
    id: user.id,
    uid: user.uid,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    initials: initialsOf(user.name),
    status: statusOf(user),
    blockLabel: user.blocked ? "Unblock" : "Block user",
    joined: user.joined,
    lastActive: user.lastActive,
    canDismiss: statusOf(user) === "review",
    violations: (user.violations ?? []).map((violation) => ({
      ...violation,
      detail: `${violation.detail} · ${violation.date}`,
    })),
    block: user.blocked && {
      reason: user.blocked.reason,
      detail: `${user.blocked.date} by ${user.blocked.by}`,
    },
    facts: [
      { label: "Joined", value: user.joined },
      { label: "Signs in with", value: user.signsInWith },
      {
        label: "Follows",
        value: `${count(teams, "team")}, ${count(shows, "show")}`,
      },
      { label: "Last active", value: user.lastActive },
      { label: "Devices this week", value: String(user.devices) },
    ],
    activity: user.activity,
  };
}

/** Adds what the admin just did on top of the user's activity. */
export function withEvent(user: AdminUser, action: string): AdminUser {
  const event = { type: "admin" as const, action, time: "Now" };
  const [first, ...rest] = user.activity;
  return {
    ...user,
    activity:
      first?.label === "Today"
        ? [{ ...first, events: [event, ...first.events] }, ...rest]
        : [{ label: "Today", events: [event] }, ...user.activity],
  };
}
