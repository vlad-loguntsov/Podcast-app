import type { UserStatus } from "./adminUser";

export const userStatusLabel: Record<UserStatus, string> = {
  active: "Active",
  review: "Needs review",
  blocked: "Blocked",
};

export const userStatusDotClass: Record<UserStatus, string> = {
  active: "bg-track",
  review: "bg-chart-4",
  blocked: "bg-destructive",
};
