export type EpisodeActionsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  episodeTitle: string;
  showName: string;
  /** Episode or show cover for the header (48px, 7px corners); an icon tile stands in without one. */
  artwork?: string;
  /** Started (progress > 0): Play reads Resume and Remove from Continue listening shows. */
  started?: boolean;
  /** Playing now: Play reads Pause and `onPlay` pauses it. */
  playing?: boolean;
  /** In the queue: Remove from queue replaces Add to queue. */
  queued?: boolean;
  /** Each action closes the sheet; the parent shows the toast or navigates. */
  onPlay?: () => void;
  onPlayNext?: () => void;
  onAddToQueue?: () => void;
  /** Shown only when `queued`. */
  onRemoveFromQueue?: () => void;
  onGoToShow?: () => void;
  /** Opens the phone's share sheet (or copies the link on desktop). */
  onShare?: () => void;
  /** Shown only when `started`. */
  onRemoveFromContinue?: () => void;
};
