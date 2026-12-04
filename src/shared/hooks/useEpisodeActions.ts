import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import type { EpisodeActionsSheetProps } from "@/shared/ui/EpisodeActionsSheet.types";
import type {
  EpisodeRowData,
  EpisodeRowProps,
} from "@/shared/ui/EpisodeRow.types";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import { longPressHandlers } from "@/shared/ui/longPress";
import { useShare } from "./useShare";

/** The episode the actions sheet is open for. */
export type EpisodeActionTarget = {
  id: string;
  title: string;
  showName: string;
  showId: string;
  /** Cover for the sheet header. */
  artwork?: string;
  /** Listening progress 0–100; started when above 0. */
  progress?: number;
  /** Waiting in the queue. */
  queued?: boolean;
  /** Playing now: the sheet offers Pause, as the row does. */
  playing?: boolean;
};

/** How a sheet action changed the queue; "restore" is Undo after "remove". */
export type EpisodeQueueChange = "next" | "end" | "remove" | "restore";

type SheetOptions<Target extends EpisodeActionTarget> = {
  onPlay: (target: Target) => void;
  /**
   * Screens that draw a real queue (the player, the Queue page) mirror the
   * change in their list. Their `queued` is then the source of truth.
   */
  onQueueChange?: (target: Target, change: EpisodeQueueChange) => void;
};

/**
 * The shared Episode actions sheet (E3-7) for any screen: Play (Resume once
 * started) · Play next · Add to queue or Remove from queue · Go to show ·
 * Share · Remove from Continue listening. Queue and Continue listening
 * changes are simulated for the session (PD-27); removals show a toast with
 * Undo. Returns the sheet props, `open(target)` and the state readers.
 */
export function useEpisodeSheet<Target extends EpisodeActionTarget>({
  onPlay,
  onQueueChange,
}: SheetOptions<Target>) {
  const navigate = useNavigate();
  const share = useShare();
  const [target, setTarget] = useState<Target>();
  const [queuedById, setQueuedById] = useState<Record<string, boolean>>({});
  const [clearedById, setClearedById] = useState<Record<string, boolean>>({});

  const isQueued = (episode: EpisodeActionTarget) =>
    onQueueChange
      ? Boolean(episode.queued)
      : (queuedById[episode.id] ?? Boolean(episode.queued));
  const isStarted = (episode: Pick<EpisodeActionTarget, "id" | "progress">) =>
    !clearedById[episode.id] && (episode.progress ?? 0) > 0;

  /** A row removed from Continue listening: no progress, its full length. */
  const currentRow = (row: EpisodeRowData): EpisodeRowData =>
    row.progress === undefined || isStarted(row)
      ? row
      : { ...row, progress: undefined, time: row.duration ?? row.time };

  const changeQueue = (episode: Target, change: EpisodeQueueChange) => {
    const queued = change !== "remove";
    setQueuedById((prev) => ({ ...prev, [episode.id]: queued }));
    onQueueChange?.(episode, change);
  };
  const setCleared = (episode: Target, cleared: boolean) =>
    setClearedById((prev) => ({ ...prev, [episode.id]: cleared }));

  const sheet: EpisodeActionsSheetProps = {
    open: Boolean(target),
    onOpenChange: (open: boolean) => {
      if (!open) setTarget(undefined);
    },
    episodeTitle: target?.title ?? "",
    showName: target?.showName ?? "",
    artwork: target?.artwork,
    started: target ? isStarted(target) : false,
    queued: target ? isQueued(target) : false,
    playing: target?.playing,
    onPlay: () => {
      if (target) onPlay(target);
    },
    onPlayNext: () => {
      if (!target) return;
      changeQueue(target, "next");
      toast("Playing next");
    },
    onAddToQueue: () => {
      if (!target) return;
      changeQueue(target, "end");
      toast("Added to queue");
    },
    onRemoveFromQueue: () => {
      if (!target) return;
      const episode = target;
      changeQueue(episode, "remove");
      toast("Removed from queue", {
        action: {
          label: "Undo",
          onClick: () => changeQueue(episode, "restore"),
        },
      });
    },
    onGoToShow: () => {
      if (target) void navigate({ to: `/shows/${target.showId}` });
    },
    onShare: () => {
      if (target) share(target.title, `/episodes/${target.id}`);
    },
    onRemoveFromContinue: () => {
      if (!target) return;
      const episode = target;
      setCleared(episode, true);
      toast("Removed from Continue listening", {
        action: { label: "Undo", onClick: () => setCleared(episode, false) },
      });
    },
  };

  return {
    sheet,
    open: (episode: Target) => setTarget(episode),
    isQueued,
    isStarted,
    currentRow,
  };
}

type EpisodeEntry = {
  row: EpisodeRowData;
  showId: string;
  mini: MiniPlayerEpisode;
};

const toTarget = (entry: EpisodeEntry): EpisodeActionTarget => ({
  id: entry.row.id,
  title: entry.row.title,
  showName: entry.row.showName,
  showId: entry.showId,
  artwork: entry.mini.artwork,
  progress: entry.row.progress,
  queued: entry.row.queued,
});

/**
 * Episode rows of any list: Play swaps the mini-player (resuming at the row's
 * progress when it was started), ⋯ or a long press opens the shared Episode
 * actions sheet. With `isPlaying` (useMiniPlayback), the row that is playing
 * shows Pause and its tap pauses (PO 2026-12-03).
 * A row removed from Continue listening loses its progress and shows its
 * full length again. Returns the row props builder, the sheet's props and
 * `isStarted` (Continue listening keeps only started rows).
 */
export function useEpisodeActions<Entry extends EpisodeEntry>(
  entries: Entry[],
  play: (id: string, episode: MiniPlayerEpisode, progress?: number) => void,
  isPlaying?: (id: string) => boolean,
) {
  const playEntry = (entry: Entry) =>
    play(entry.row.id, entry.mini, entry.row.progress);
  const actions = useEpisodeSheet<EpisodeActionTarget>({
    onPlay: (target) => {
      const entry = entries.find((item) => item.row.id === target.id);
      if (entry) playEntry(entry);
    },
  });
  const isStarted = (entry: Entry) => actions.isStarted(toTarget(entry));

  const rowProps = (entry: Entry): EpisodeRowProps => {
    const playing = isPlaying?.(entry.row.id) ?? false;
    const openActions = () => actions.open({ ...toTarget(entry), playing });
    return {
      ...actions.currentRow(entry.row),
      playing,
      longPress: longPressHandlers(openActions),
      onPlay: () => playEntry(entry),
      onMore: openActions,
    };
  };

  return {
    rowProps,
    isStarted,
    /** Props for <EpisodeActionsSheet />. */
    sheet: actions.sheet,
  };
}
