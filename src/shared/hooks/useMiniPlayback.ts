import { useEffect, useEffectEvent, useState } from "react";
import type { MiniPlayerEpisode } from "@/shared/ui/MiniPlayer.types";
import {
  MINI_SEEK_EVENT,
  type MiniSeekDetail,
} from "@/shared/ui/miniPlayerSeek";

/** What the mini-player has loaded (PD-27: the same catalog "now playing" everywhere). */
export type PlaybackState = {
  id: string;
  episode: MiniPlayerEpisode;
  /** Listening progress 0–100. */
  progress: number;
  playing: boolean;
};

/** Share (0–100) of an episode that one second of listening covers. */
const secondShare = (durationSeconds: number) =>
  durationSeconds > 0 ? 100 / durationSeconds : FALLBACK_SHARE;
/** When the length is unknown: a 24-minute episode. */
const FALLBACK_SHARE = 100 / (24 * 60);

/**
 * Simulated playback behind the mini-player (PD-27): it starts on the
 * catalog "now playing"; Play on a row, a card or a banner swaps what it
 * shows (from `progress`, 0 by default), Play on the current one pauses or
 * resumes it. While playing, the listening line moves one second per second
 * of the episode's length and playback stops at the end. A drag on
 * the mini-player (miniPlayerSeek.ts) moves the position. State resets
 * when the page or its preview state changes (`key`).
 */
export function useMiniPlayback(initial: PlaybackState, key = "") {
  const [state, setState] = useState({ key, current: initial });
  const current = state.key === key ? state.current : initial;

  useEffect(() => {
    if (!current.playing) return;
    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.key !== key) return prev;
        // One second per second, like Home; it stops at the end.
        const progress = Math.min(
          100,
          prev.current.progress + secondShare(prev.current.episode.duration),
        );
        return {
          key,
          current: { ...prev.current, progress, playing: progress < 100 },
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [current.playing, key]);

  const update = (next: PlaybackState) => setState({ key, current: next });
  // Play on a finished episode starts it over.
  const toggle = () =>
    update(
      !current.playing && current.progress >= 100
        ? { ...current, progress: 0, playing: true }
        : { ...current, playing: !current.playing },
    );

  // Drag to seek on the mini-player: its release moves the position.
  const onSeek = useEffectEvent((event: Event) => {
    const progress = (event as CustomEvent<MiniSeekDetail>).detail?.progress;
    if (typeof progress === "number") update({ ...current, progress });
  });
  useEffect(() => {
    const listener = (event: Event) => onSeek(event);
    window.addEventListener(MINI_SEEK_EVENT, listener);
    return () => window.removeEventListener(MINI_SEEK_EVENT, listener);
  }, []);

  /** Start `id` (from `progress`), or pause/resume it if it is the current one. */
  const play = (id: string, episode: MiniPlayerEpisode, progress = 0) =>
    current.id === id
      ? toggle()
      : update({ id, episode, progress, playing: true });

  return {
    current,
    play,
    toggle,
    isPlaying: (id: string) => current.id === id && current.playing,
    /** Props for <MiniPlayer />. */
    mini: {
      episode: current.episode,
      playing: current.playing,
      progress: current.progress,
      onToggle: toggle,
    },
  };
}
