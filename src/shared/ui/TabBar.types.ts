import type { MouseEventHandler } from "react";
import type { Icon } from "@phosphor-icons/react";

/** The five tabs of the logged-in app. */
export type AppTab = "home" | "browse" | "shorts" | "library" | "settings";

export type TabBarItem = {
  id: AppTab;
  label: string;
  to: string;
  /** Where the tab goes when tapped while it is already active (Browse → search, PD-23). */
  reselectTo?: string;
  icon: Icon;
};

export type TabBarProps = {
  /** The active tab; leave it out on pushed pages. */
  active?: AppTab;
  /**
   * Tapping the active tab again follows its `reselectTo` (Browse opens
   * search with the field focused). On by default; pass false to keep the
   * plain link.
   */
  reselect?: boolean;
  /**
   * Tapping the active tab again calls this instead of following
   * `reselectTo` (Browse enters search in place, T-034). Call
   * `event.preventDefault()` to stay on the page.
   */
  onReselect?: MouseEventHandler<HTMLAnchorElement>;
};
