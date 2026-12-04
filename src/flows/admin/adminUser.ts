export type UserStatus = "active" | "review" | "blocked";

/** A user as the list shows them. */
export type UserRow = {
  id: string;
  uid: string;
  name: string;
  email: string;
  avatar?: string;
  initials: string;
  status: UserStatus;
  joined: string;
  lastActive: string;
  openLabel: string;
  isOpen: boolean;
  onOpen: () => void;
};

export type UserViolation = {
  id: string;
  title: string;
  detail: string;
  picture?: string;
};

export type UserEventType = "listening" | "follows" | "account" | "admin";

export type UserEvent = {
  type: UserEventType;
  action: string;
  target?: string;
  time: string;
  violation?: string;
  picture?: string;
};

/** The user open on the right. */
export type OpenUser = Omit<UserRow, "openLabel" | "isOpen" | "onOpen"> & {
  /** The button that blocks or unblocks. */
  blockLabel: string;
  /** There are violations to mark as reviewed. */
  canDismiss: boolean;
  violations: UserViolation[];
  block?: { reason: string; detail: string };
  facts: { label: string; value: string }[];
  activity: { label: string; events: UserEvent[] }[];
};
