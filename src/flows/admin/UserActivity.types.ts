import type { RefObject } from "react";
import type { Icon } from "@phosphor-icons/react";
import type { UserEvent } from "./adminUser";

export type UserEventRow = UserEvent & {
  icon: Icon;
  /** Routine events are quiet, flagged ones stand out. */
  tone: "focus" | "content" | "utility";
  isFlagged: boolean;
  /** Part of the violation the admin asked to see. */
  isFocused: boolean;
};

export type UserActivityProps = {
  sectionRef: RefObject<HTMLElement | null>;
  filter: string;
  filters: { value: string; label: string; count?: number }[];
  onFilterChange: (value: string) => void;
  days: { label: string; events: UserEventRow[] }[];
};
