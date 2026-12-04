import type { MouseEventHandler, ReactNode } from "react";
import type { AppTab } from "./TabBar.types";

export type AppScreenProps = {
  /** The active tab. Leave it out on pushed pages: the tab bar shows, nothing is active. */
  tab?: AppTab;
  /** A <MiniPlayer /> when the screen shows one; leave it out to hide it. */
  miniPlayer?: ReactNode;
  /** Slides the tab bar out (Home's onboarding intro, PD-30); it slides back in when false. */
  chromeHidden?: boolean;
  /** Toasts follow the app theme; "dark" on always-dark surfaces (Shorts). */
  toastTheme?: "light" | "dark";
  /** Tapping the active tab again (Browse enters search in place, T-034). */
  onTabReselect?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
};
