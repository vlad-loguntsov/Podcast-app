import type { Icon } from "@phosphor-icons/react";

export type LibraryPinnedRowProps = {
  icon: Icon;
  label: string;
  /** One muted line under the label, e.g. "4 episodes in progress". */
  summary: string;
  to: string;
};
