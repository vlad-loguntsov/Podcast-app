import type { HistoryState } from "@tanstack/react-router";

/** What the mini-player shows: the episode that is playing now. */
export type MiniPlayerEpisode = {
  title: string;
  showName: string;
  artwork: string;
  /**
   * Length in seconds, for the time readout while dragging to seek
   * ("12:40 / 24:00"). Required so every caller passes it; 0 = unknown (the
   * readout then shows the elapsed time only when it is known, never a percent).
   */
  duration: number;
};

export type MiniPlayerProps = {
  episode: MiniPlayerEpisode;
  playing: boolean;
  /** Listening progress 0–100. */
  progress: number;
  onToggle?: () => void;
  /**
   * Navigation state for the tap that opens the player, so the player opens
   * what the card shows (e.g. a team mix). Omit for the default "now playing".
   */
  openState?: HistoryState;
};
