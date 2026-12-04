import { useNavigate } from "@tanstack/react-router";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { formatTime } from "./formatTime";
import type { PlayerData, PlayerEpisode } from "./playerTypes";
import { SPEEDS, usePlayback } from "./usePlayback";
import { useCoverAccent } from "./useCoverAccent";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import { longPressHandlers } from "@/shared/ui/longPress";
import { collapseToMini } from "@/shared/ui/miniPlayerMorph";
import {
  type EpisodeActionTarget,
  type EpisodeQueueChange,
  useEpisodeSheet,
} from "@/shared/hooks/useEpisodeActions";

/** Downward travel (px) that collapses the player. */
const SWIPE_DOWN = 110;

/**
 * Behaviour of the full player: real playback, follow, sheets, notices, the
 * compact bar on scroll and navigation out of the player.
 */
export function usePlayerView(data: PlayerData) {
  const navigate = useNavigate();
  const { audioRef, videoRef, ...playback } = usePlayback({
    initialQueue: data.queue,
    startIndex: data.currentIndex,
    initialStatus: data.status,
  });
  const current = playback.current;
  const accentClassName = useCoverAccent(current?.artwork);
  const [notice, setNotice] = useState(data.notice);
  // Full screen belongs to one video episode; moving on to another episode leaves it.
  const [fullscreenId, setFullscreenId] = useState<string>();
  const [followed, setFollowed] = useState<Record<string, boolean>>({});
  const [unfollowOpen, setUnfollowOpen] = useState(false);
  const removedAt = useRef<Record<string, number>>({});
  const controlsRef = useRef<HTMLDivElement>(null);
  const [scrolledPast, setScrolledPast] = useState(false);

  // The compact bar shows once the transport row has scrolled out at the top.
  useEffect(() => {
    const row = controlsRef.current;
    if (!row) return;
    // Fixed chrome above the page (the DevBar while designing) hides the row too (P6).
    const chrome =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--devbar-height",
        ),
      ) || 0;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setScrolledPast(
          !entry.isIntersecting && entry.boundingClientRect.top < chrome,
        ),
      { rootMargin: `-${chrome}px 0px 0px 0px` },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, [current?.id]);

  // Collapse (chevron, swipe down): Back, morphing into the mini-player.
  const goBack = useGoBack("/home");
  const leave = () => collapseToMini(goBack);
  const playWave = () => {
    toast("Playing your wave");
    navigate({ to: "/home" });
  };

  const showId = current?.show.id ?? "";
  const showFollowing = followed[showId] ?? current?.show.followed ?? false;
  const follow = () => {
    setFollowed({ ...followed, [showId]: true });
    toast("Followed");
  };
  const requestUnfollow = () => setUnfollowOpen(true);
  const unfollow = () => {
    setFollowed({ ...followed, [showId]: false });
    setUnfollowOpen(false);
    toast(`Unfollowed ${current?.show.title ?? "show"}`);
  };

  const changeQueue = (
    target: EpisodeActionTarget,
    change: EpisodeQueueChange,
  ) => {
    const episode = data.episodesById[target.id];
    if (!episode) return;
    if (change === "next") playback.playNext(episode);
    if (change === "end") playback.addToQueue(episode);
    if (change === "remove")
      removedAt.current[episode.id] = playback.removeFromQueue(episode.id);
    if (change === "restore")
      playback.restoreToQueue(episode, removedAt.current[episode.id] ?? 0);
  };
  const actions = useEpisodeSheet<EpisodeActionTarget>({
    onPlay: (target) => {
      const episode = data.episodesById[target.id];
      if (episode) playback.playEpisode(episode);
    },
    onQueueChange: changeQueue,
  });
  const openActions = (episode: PlayerEpisode | undefined) => {
    if (!episode) return;
    actions.open({
      id: episode.id,
      title: episode.title,
      showName: episode.showName,
      showId: episode.show.id,
      artwork: episode.artwork,
      progress: episode.id === current?.id ? 0 : episode.startProgress,
      queued: playback.isUpcoming(episode.id),
    });
  };

  const share = useShare();
  const shareCurrent = () => {
    if (current) share(current.title, `/episodes/${current.id}`);
  };

  const stopMix = () => {
    playback.stop();
    setNotice(undefined);
    toast("Playback stopped");
  };
  const expand = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const enterFullscreen = () => setFullscreenId(current?.id);
  const exitFullscreen = () => setFullscreenId(undefined);

  const fullscreen = Boolean(current?.video) && fullscreenId === current?.id;

  // Swipe down from the top half of the player, scrolled to the top,
  // collapses it like the chevron (touch only; mouse users have the chevron).
  const onSwipeDown = useEffectEvent(() => {
    if (!fullscreen) leave();
  });
  useEffect(() => {
    let start: { x: number; y: number } | null = null;
    const onStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      const inPlayer = (event.target as Element).closest?.(
        "[data-player-content]",
      );
      start =
        event.touches.length === 1 &&
        inPlayer &&
        window.scrollY <= 0 &&
        touch.clientY < window.innerHeight * 0.6
          ? { x: touch.clientX, y: touch.clientY }
          : null;
    };
    const onEnd = (event: TouchEvent) => {
      if (!start) return;
      const touch = event.changedTouches[0];
      const down = touch.clientY - start.y;
      const across = Math.abs(touch.clientX - start.x);
      start = null;
      if (down > SWIPE_DOWN && across < down / 2 && window.scrollY <= 0)
        onSwipeDown();
    };
    const cancel = () => (start = null);
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    window.addEventListener("touchcancel", cancel, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", cancel);
    };
  }, []);

  const upNext = playback.upNext;
  return {
    audioRef,
    videoRef,
    playback,
    current,
    empty: data.status === "empty" || !current,
    isVideo: Boolean(current?.video),
    loading: playback.status === "loading",
    error: playback.status === "error",
    mixName: data.mixName,
    accentClassName,
    notice,
    skipLabel: playback.hasNext
      ? `Skipping to the next one in ${playback.skipIn} s`
      : "It's the last one in the queue",
    seekValue: [playback.time],
    seekMax: playback.duration || 1,
    elapsed: formatTime(playback.time),
    remaining: `−${formatTime(playback.duration - playback.time)}`,
    speeds: SPEEDS,
    summary: current?.notes[0] ?? "",
    moreNotes: current?.notes.slice(1) ?? [],
    upNext: upNext && {
      title: upNext.title,
      artwork: upNext.artwork,
      meta: upNext.showName,
      time: upNext.row.time,
      onSelect: playback.next,
      longPress: longPressHandlers(() => openActions(upNext)),
      onMore: () => openActions(upNext),
    },
    moreEpisodes: (current?.moreEpisodes ?? []).map((row) => ({
      ...row,
      onPlay: () => playback.playEpisode(data.episodesById[row.id]),
      longPress: longPressHandlers(() =>
        openActions(data.episodesById[row.id]),
      ),
      onMore: () => openActions(data.episodesById[row.id]),
    })),
    showFollowing,
    follow,
    requestUnfollow,
    unfollow,
    unfollowOpen,
    setUnfollowOpen,
    actionsSheet: actions.sheet,
    shareCurrent,
    controlsRef,
    scrolledPast,
    expand,
    fullscreen,
    enterFullscreen,
    exitFullscreen,
    leave,
    playWave,
    stopMix,
  };
}
