import type { LongPressHandlers } from "./longPress";
import type { TeamTagData } from "./TeamTag.types";

export type EpisodeRowData = {
  id: string;
  title: string;
  showName: string;
  tag: TeamTagData;
  /** Right end of the meta line: a duration ("24 min") or time left ("12 min left"). */
  time: string;
  /** Full length ("24 min"): what `time` falls back to once a started episode leaves Continue listening. */
  duration?: string;
  /** Listening progress 0–100; omit when not started. */
  progress?: number;
  /** In the queue: the actions sheet offers Remove from queue. */
  queued?: boolean;
  /** The show's cover (square); shown when `leading` is "cover". */
  cover?: string;
};

export type EpisodeRowProps = EpisodeRowData & {
  /**
   * What starts the row and plays the episode: a round Play button (default)
   * or the show's cover with a small play mark on it (T-035, Home's feed).
   * Without a `cover` the row falls back to the Play button.
   */
  leading?: "play" | "cover";
  /** Title lines before it truncates: 2 by default, 1 for compact feeds. */
  titleLines?: 1 | 2;
  /**
   * This episode is playing now (PO 2026-12-03): the Play badge becomes a
   * Pause badge, and `onPlay` pauses it.
   */
  playing?: boolean;
  /**
   * Long press handlers (`longPressHandlers(onMore)` from longPress.ts): a
   * long press opens the actions sheet, the same as ⋯ (PO 2026-12-03).
   */
  longPress?: LongPressHandlers;
  onPlay?: () => void;
  /** Opens the episode actions sheet; the parent owns it. */
  onMore?: () => void;
};
