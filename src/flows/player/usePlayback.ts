import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import type { PlayerEpisode, PlayerStatus } from "./playerTypes";

/** Speeds offered by the speed control (PD-14), current one stays in place. */
export const SPEEDS = [0.8, 1, 1.2, 1.5, 2];
/** Seconds of the error countdown before the player skips (PD-17). */
export const SKIP_SECONDS = 3;
/** Previous restarts the episode when more than this many seconds played. */
const RESTART_AFTER = 3;

type PlaybackOptions = {
  initialQueue: PlayerEpisode[];
  startIndex: number;
  initialStatus: PlayerStatus;
};

/**
 * Real playback of the current queue item through an <audio> element (video
 * episodes also drive a muted <video> in step). Local to the player: the rest
 * of the app simulates playback (PD-27).
 */
export function usePlayback({
  initialQueue,
  startIndex,
  initialStatus,
}: PlaybackOptions) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const resumeAt = useRef(initialQueue[startIndex]?.startProgress ?? 0);
  const [queue, setQueue] = useState(initialQueue);
  const [index, setIndex] = useState(startIndex);
  const [status, setStatus] = useState(initialStatus);
  const [playing, setPlaying] = useState(initialStatus === "ready");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [scrubTime, setScrubTime] = useState<number | null>(null);
  const [speed, setSpeedValue] = useState(1);
  const [skipIn, setSkipIn] = useState(SKIP_SECONDS);
  const current = queue[index] as PlayerEpisode | undefined;
  const currentId = current?.id;

  useEffect(() => {
    const audio = audioRef.current;
    const video = videoRef.current;
    if (!audio) return;
    if (playing && status === "ready") {
      audio.play().catch(() => setPlaying(false));
      video?.play().catch(() => undefined);
    } else {
      audio.pause();
      video?.pause();
    }
  }, [playing, status, currentId]);

  const goTo = (target: number, episode = queue[target]) => {
    if (!episode) return;
    resumeAt.current = episode.startProgress;
    setIndex(target);
    setTime(0);
    setDuration(0);
    setStatus("ready");
    setSkipIn(SKIP_SECONDS);
    setPlaying(true);
  };

  // Error: count down, then skip to the next playable episode (E3-6). On
  // the last item there is nothing to skip to: the error stays with Retry.
  const canSkip = index < queue.length - 1;
  useEffect(() => {
    if (status !== "error" || !canSkip) return;
    const timer = window.setTimeout(() => {
      if (skipIn > 1) {
        setSkipIn(skipIn - 1);
        return;
      }
      resumeAt.current = 0;
      setIndex((at) => at + 1);
      setTime(0);
      setDuration(0);
      setStatus("ready");
      setSkipIn(SKIP_SECONDS);
      setPlaying(true);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [status, skipIn, canSkip]);

  const seekTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const target = Math.min(Math.max(value, 0), audio.duration || 0);
    audio.currentTime = target;
    setTime(target);
    const video = videoRef.current;
    if (video && video.duration) video.currentTime = target % video.duration;
  };

  const onLoadedMetadata = (event: SyntheticEvent<HTMLAudioElement>) => {
    const audio = event.currentTarget;
    audio.playbackRate = speed;
    if (resumeAt.current > 0)
      audio.currentTime = (audio.duration * resumeAt.current) / 100;
    resumeAt.current = 0;
    setDuration(audio.duration);
    setTime(audio.currentTime);
  };
  const onTimeUpdate = (event: SyntheticEvent<HTMLAudioElement>) =>
    setTime(event.currentTarget.currentTime);
  const onEnded = () => {
    if (index < queue.length - 1) goTo(index + 1);
    else setPlaying(false);
  };

  const retry = () => {
    setStatus("ready");
    setSkipIn(SKIP_SECONDS);
    setPlaying(true);
  };
  const togglePlay = () => {
    if (status === "error") retry();
    else setPlaying((value) => !value);
  };
  const stop = () => setPlaying(false);
  const skipBack = () => seekTo(time - 15);
  const skipForward = () => seekTo(time + 30);
  const previous = () => {
    if (time > RESTART_AFTER || index === 0) seekTo(0);
    else goTo(index - 1);
  };
  const next = () => {
    if (index < queue.length - 1) goTo(index + 1);
  };
  const setSpeed = (value: number) => {
    setSpeedValue(value);
    if (audioRef.current) audioRef.current.playbackRate = value;
  };
  const onSeekChange = ([value]: number[]) => setScrubTime(value);
  const onSeekCommit = ([value]: number[]) => {
    seekTo(value);
    setScrubTime(null);
  };

  const upcomingWithout = (id: string) =>
    queue.slice(index + 1).filter((item) => item.id !== id);
  const playEpisode = (episode: PlayerEpisode) => {
    if (episode.id === currentId) {
      setPlaying(true);
      return;
    }
    setQueue([
      ...queue.slice(0, index + 1),
      episode,
      ...upcomingWithout(episode.id),
    ]);
    goTo(index + 1, episode);
  };
  const playNext = (episode: PlayerEpisode) =>
    setQueue([
      ...queue.slice(0, index + 1),
      episode,
      ...upcomingWithout(episode.id),
    ]);
  const addToQueue = (episode: PlayerEpisode) =>
    setQueue([
      ...queue.slice(0, index + 1),
      ...upcomingWithout(episode.id),
      episode,
    ]);
  /** Takes an upcoming episode out; returns its place among the upcoming ones. */
  const removeFromQueue = (id: string) => {
    const at = queue.slice(index + 1).findIndex((item) => item.id === id);
    setQueue(queue.filter((item, i) => i <= index || item.id !== id));
    return at;
  };
  /** Puts an episode back at `at` among the upcoming ones (Undo). */
  const restoreToQueue = (episode: PlayerEpisode, at: number) => {
    const upcoming = upcomingWithout(episode.id);
    setQueue([
      ...queue.slice(0, index + 1),
      ...upcoming.slice(0, at),
      episode,
      ...upcoming.slice(at),
    ]);
  };
  const isUpcoming = (id: string) =>
    queue.slice(index + 1).some((item) => item.id === id);

  const shownTime = scrubTime ?? time;
  return {
    audioRef,
    videoRef,
    queue,
    index,
    current,
    upNext: queue[index + 1] as PlayerEpisode | undefined,
    status,
    playing: playing && status === "ready",
    time: shownTime,
    duration,
    progress: duration ? (shownTime / duration) * 100 : 0,
    speed,
    skipIn,
    hasPrevious: index > 0 || time > 0,
    hasNext: canSkip,
    onLoadedMetadata,
    onTimeUpdate,
    onEnded,
    togglePlay,
    retry,
    stop,
    skipBack,
    skipForward,
    previous,
    next,
    setSpeed,
    onSeekChange,
    onSeekCommit,
    playEpisode,
    playNext,
    addToQueue,
    removeFromQueue,
    restoreToQueue,
    isUpcoming,
  };
}
