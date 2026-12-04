import { useEffect, useRef, useState } from "react";
import type { ShortSource } from "./ShortSlide.types";

/**
 * Video control for one slide: only the active, unpaused slide plays; a slide
 * that leaves the screen pauses and rewinds. Mute follows the viewer.
 */
export function useShortSlide({
  source,
  active,
  paused,
  muted,
  onFollow,
  onUnfollowRequest,
}: {
  source: ShortSource;
  active: boolean;
  paused: boolean;
  muted: boolean;
  onFollow: (source: ShortSource) => void;
  onUnfollowRequest: (source: ShortSource) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
  }, [muted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active && !paused) {
      video.play().catch(() => {
        // Autoplay refused (no gesture yet): the poster stays, a tap plays.
      });
    } else {
      video.pause();
      if (!active) video.currentTime = 0;
    }
  }, [active, paused]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleFollow = () => onFollow(source);
  const handleUnfollowRequest = () => onUnfollowRequest(source);

  return {
    videoRef,
    progress: active ? progress : 0,
    handleTimeUpdate,
    handleFollow,
    handleUnfollowRequest,
  };
}
