import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

export type ContentMenuItem = {
  label: string;
  icon: Icon;
  onSelect: () => void;
  destructive?: boolean;
};

export type ContentTopBarProps = {
  /** Scrolled past the hero: solid bar with the compact title. */
  compact: boolean;
  /** The page starts on imagery: buttons sit on glass until compact. */
  overImage?: boolean;
  onBack: () => void;
  /** Compact title block (thumb + name), shown once compact. */
  title?: ReactNode;
  /** Compact action next to ⋯ (e.g. a Follow pill), shown once compact. */
  action?: ReactNode;
  /** Items of the ⋯ menu. */
  menu: ContentMenuItem[];
};
