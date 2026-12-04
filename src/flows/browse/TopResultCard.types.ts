import type { SearchResultItem } from "./SearchResultRow.types";

export type TopResultCardProps = SearchResultItem & {
  /** Cities have nothing to play: the Play button is hidden. */
  canPlay: boolean;
  playing: boolean;
  onPlay?: () => void;
};
