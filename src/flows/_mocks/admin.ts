// Mock data for the admin web panel (E6-3). The people come from the demo
// content; everything the admin does is simulated.

import { demoContent } from "./demoContent";
import type { AdminUser } from "./demoContentTypes";

export type { AdminUser } from "./demoContentTypes";

const { account, users } = demoContent.admin;

export const adminAccount = account;

/** Emails that can't sign in to the fan app. */
export const blockedEmails = users
  .filter((user) => user.blocked)
  .map((user) => user.email);

export type AdminSignInMock = {
  status: "ready" | "submitting" | "error";
  email: string;
  password: string;
  wrongPassword: boolean;
};

// An admin signs in every day, so the browser has filled the form in.
const filled: AdminSignInMock = {
  status: "ready",
  email: account.email,
  password: "Sample-2026",
  wrongPassword: false,
};

export const adminSignInMocks = {
  default: filled,
  empty: { ...filled, email: "", password: "" },
  wrongPassword: { ...filled, wrongPassword: true },
  loading: { ...filled, status: "submitting" },
  error: { ...filled, status: "error" },
} satisfies Record<string, AdminSignInMock>;

export type UsersMock = {
  status: "ready" | "loading" | "error";
  users: AdminUser[];
  query: string;
  /** The user open on the right. */
  openId: string | null;
};

const base: UsersMock = { status: "ready", users, query: "", openId: null };

export const usersMocks = {
  default: base,
  user: { ...base, openId: users[0]?.id ?? null },
  needsReview: {
    ...base,
    openId: users.find((user) => user.violations)?.id ?? null,
  },
  blockedUser: {
    ...base,
    openId: users.find((user) => user.blocked)?.id ?? null,
  },
  nothingFound: { ...base, query: "jordn@" },
  empty: { ...base, users: [] },
  loading: { ...base, status: "loading", users: [] },
  error: { ...base, status: "error", users: [] },
} satisfies Record<string, UsersMock>;
