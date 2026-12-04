import type { HomeFilterTag } from "./useHomeScreenData";

/** A tag in the bar, with its state and handler from the screen hook. */
export type HomeTagItem = HomeFilterTag & {
  active: boolean;
  onSelect: () => void;
};
