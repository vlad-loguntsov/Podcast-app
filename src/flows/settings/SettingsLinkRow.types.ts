import type { Icon } from "@phosphor-icons/react";

export type SettingsLinkRowProps = {
  icon: Icon;
  label: string;
  /** Current value at the right end, e.g. the support address or the version. */
  value?: string;
  /** Second line under the label, at the meta level, e.g. a saved setting's summary. */
  description?: string;
  /** In-app destination. */
  to?: string;
  /** External destination, e.g. mailto:. */
  href?: string;
  /** Opens something over the page, e.g. the Tune your wave sheet. */
  onSelect?: () => void;
};
