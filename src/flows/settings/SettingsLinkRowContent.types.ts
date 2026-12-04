import type { Icon } from "@phosphor-icons/react";

export type SettingsLinkRowContentProps = {
  icon: Icon;
  label: string;
  value?: string;
  /** Second line under the label (meta level). */
  description?: string;
  /** Rows that open something show a chevron. */
  chevron: boolean;
};
