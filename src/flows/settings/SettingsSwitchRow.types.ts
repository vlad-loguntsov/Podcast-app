import type { ReactNode } from "react";

export type SettingsSwitchRowProps = {
  /** What the switch controls; passed back to onToggle. */
  id: string;
  label: string;
  description?: string;
  /** Left picture: team logo, show cover or topic icon tile. */
  media?: ReactNode;
  checked: boolean;
  onToggle: (id: string, checked: boolean) => void;
};
