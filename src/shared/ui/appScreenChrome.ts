// Geometry of AppScreen's bottom chrome, for values Tailwind classes can't
// carry (the toaster's offset prop) and for screens that measure around the
// tab bar (Home). The theme is the source: `--safe-bottom` and `--tabbar-h`
// in theme.css (T-047); class names use those tokens, this file reads them.

/** Tab bar row height (icons + labels), without the bottom inset. Same
 * number as `--tabbar-h`, for scripts that measure in pixels. */
export const TAB_BAR_HEIGHT = 52;

/** Mini-player card height and its gap above the tab bar. */
export const MINI_PLAYER_HEIGHT = 64;
export const MINI_PLAYER_GAP = 4;

/**
 * Inner bottom padding of the flush tab bar (`--safe-bottom`): the
 * home-indicator inset minus 14px, at least 8px.
 */
export const CHROME_BOTTOM = "var(--safe-bottom)";

/** Toasts sit 12px above the tab bar. */
export const TOAST_OVER_TABS = `calc(${CHROME_BOTTOM} + var(--tabbar-h) + 12px)`;

/** With a mini-player: 12px above it. */
export const TOAST_OVER_MINI = `calc(${CHROME_BOTTOM} + var(--tabbar-h) + ${
  MINI_PLAYER_GAP + MINI_PLAYER_HEIGHT + 12
}px)`;
