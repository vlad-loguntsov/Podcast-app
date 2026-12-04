import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { EpisodeRowData } from "@/shared/ui/EpisodeRow.types";
import { longPressHandlers } from "@/shared/ui/longPress";
import type { EpisodePageData } from "./playerTypes";
import { useCoverAccent } from "./useCoverAccent";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import {
  type EpisodeActionTarget,
  useEpisodeSheet,
} from "@/shared/hooks/useEpisodeActions";

/**
 * Episode page behaviour (PD-17): nothing plays until Play; Play shows a
 * toast and opens the player with this episode. Follow, actions sheet,
 * back, and the mini-player (playback continues there, drag to seek).
 */
export function useEpisodeScreen(data: EpisodePageData) {
  useDarkFirst();
  const navigate = useNavigate();
  const episode = data.episode;
  const accentClassName = useCoverAccent(episode?.artwork);
  const [retried, setRetried] = useState(false);
  // The simulated "now playing" in the mini-player (PD-27): it plays on,
  // and a drag on it moves the position (as on the other screens).
  const playback = useMiniPlayback(
    {
      id: data.nowPlayingId ?? "",
      episode: data.nowPlaying,
      progress: data.nowPlayingProgress,
      playing: data.nowPlayingActive,
    },
    data.status,
  );
  const miniPlaying = playback.current.playing;
  const [followed, setFollowed] = useState<Record<string, boolean>>({});
  const [unfollowOpen, setUnfollowOpen] = useState(false);
  const status =
    retried && data.status === "error" && episode ? "ready" : data.status;

  const back = useGoBack("/home");
  const playById = (id: string, title: string) => {
    toast(`Playing ${title}`);
    navigate({ to: "/player", state: { playEpisodeId: id } });
  };
  const play = () => {
    if (episode) playById(episode.id, episode.title);
  };
  const retry = () => setRetried(true);
  const toggleMini = playback.toggle;

  const showId = episode?.show.id ?? "";
  const showFollowing = followed[showId] ?? episode?.show.followed ?? false;
  const follow = () => {
    setFollowed({ ...followed, [showId]: true });
    toast("Followed");
  };
  const requestUnfollow = () => setUnfollowOpen(true);
  const unfollow = () => {
    setFollowed({ ...followed, [showId]: false });
    setUnfollowOpen(false);
    toast(`Unfollowed ${episode?.show.title ?? "show"}`);
  };

  const actions = useEpisodeSheet<EpisodeActionTarget>({
    onPlay: (target) => playById(target.id, target.title),
  });
  const openEpisodeActions = () => {
    if (episode)
      actions.open({
        id: episode.id,
        title: episode.title,
        showName: episode.showName,
        showId: episode.show.id,
        artwork: episode.artwork,
        progress: episode.row.progress,
        queued: episode.row.queued,
      });
  };

  // The row of the episode in the mini-player shows Pause while it plays and
  // its tap pauses it there; ⋯ or a long press opens the actions (PO 2026-12-03).
  const openRowActions = (row: EpisodeRowData) =>
    actions.open({
      id: row.id,
      title: row.title,
      showName: row.showName,
      showId,
      // More episodes are of the same show, so they share its cover.
      artwork: episode?.artwork,
      progress: row.progress,
      queued: row.queued,
    });
  const toRow = (row: EpisodeRowData) => {
    const current = row.id === data.nowPlayingId;
    return {
      ...actions.currentRow(row),
      playing: current && miniPlaying,
      longPress: longPressHandlers(() => openRowActions(row)),
      onPlay: () => (current ? toggleMini() : playById(row.id, row.title)),
      onMore: () => openRowActions(row),
    };
  };

  const progress = episode
    ? (actions.currentRow(episode.row).progress ?? 0)
    : 0;

  return {
    status,
    episode,
    isVideo: Boolean(episode?.poster),
    accentClassName,
    started: progress > 0,
    /** Resume once started (Terms), Play otherwise. */
    playLabel: progress > 0 ? "Resume" : "Play",
    progress,
    timeLabel: episode && progress > 0 ? episode.row.time : "",
    summary: episode?.notes[0] ?? "",
    moreNotes: episode?.notes.slice(1) ?? [],
    moreEpisodes: (episode?.moreEpisodes ?? []).map(toRow),
    back,
    play,
    retry,
    miniPlaying,
    toggleMini,
    /** Props for <MiniPlayer />. */
    mini: playback.mini,
    showFollowing,
    follow,
    requestUnfollow,
    unfollow,
    unfollowOpen,
    setUnfollowOpen,
    openEpisodeActions,
    actionsSheet: actions.sheet,
  };
}
