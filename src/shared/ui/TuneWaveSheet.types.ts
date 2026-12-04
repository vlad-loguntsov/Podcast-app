import type { WaveChip } from "./waveTuning";

/** A team or topic chip with its state and handler from the owning hook. */
export type TuneWaveItem = WaveChip & {
  checked: boolean;
  onToggle: (checked: boolean) => void;
};

/** One option of a segmented control (mix, length). */
export type TuneWaveOption = { value: string; label: string };

/** A row of the live preview: what the wave card will hold. */
export type TuneWavePreviewRow = {
  id: string;
  /** "1" … "4" */
  position: string;
  title: string;
  /** "Hawks Daily · 24 min" */
  meta: string;
  artwork: string;
  /** "News" or "Deep dive" */
  kind: string;
};

export type TuneWaveSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The wave card's art and title, for the header. */
  cover: string;
  title: string;
  /** "4 episodes · 1 h 31 min" */
  summary: string;
  teams: TuneWaveItem[];
  topics: TuneWaveItem[];
  mix: string;
  mixOptions: TuneWaveOption[];
  onMixChange: (value: string) => void;
  length: string;
  lengthOptions: TuneWaveOption[];
  onLengthChange: (value: string) => void;
  preview: TuneWavePreviewRow[];
  /** False when nothing matches: the primary button is disabled. */
  canPlay: boolean;
  /** Keeps the tuning; on Home it also plays the wave. */
  onPlay: () => void;
  /** Any control moved away from the default (shows Reset). */
  changed: boolean;
  onReset: () => void;
  /**
   * play (Home, default): "Play wave" with "All preferences" under it.
   * save (Settings → Preferences): "Save" with "Cancel" under it.
   */
  action?: "play" | "save";
  /** Home only: opens Settings → Preferences. */
  onAllPreferences?: () => void;
};
