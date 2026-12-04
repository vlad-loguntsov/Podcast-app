import { useEffect, useState } from "react";

/** Overlay controls hide after this many ms without a touch (PD-16). */
const HIDE_AFTER = 3000;

/**
 * Video episode surface: inline 16:9, or the landscape overlay. In portrait
 * the overlay turns the video a quarter turn so it reads as landscape (a
 * prototype cannot rotate the phone); in landscape it simply fills the screen.
 */
export function usePlayerVideo({
  fullscreen,
  onEnterFullscreen,
  onExitFullscreen,
}: {
  fullscreen: boolean;
  onEnterFullscreen: () => void;
  onExitFullscreen: () => void;
}) {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [touches, setTouches] = useState(0);

  useEffect(() => {
    if (!fullscreen || !controlsVisible) return;
    const timer = window.setTimeout(
      () => setControlsVisible(false),
      HIDE_AFTER,
    );
    return () => window.clearTimeout(timer);
  }, [fullscreen, controlsVisible, touches]);

  const enter = () => {
    setControlsVisible(true);
    onEnterFullscreen();
  };
  const exit = () => {
    setControlsVisible(true);
    onExitFullscreen();
  };
  const toggleControls = () => setControlsVisible((value) => !value);
  const keepControls = () => setTouches((count) => count + 1);

  return {
    controlsVisible,
    enter,
    exit,
    toggleControls,
    keepControls,
    frameClassName: fullscreen
      ? "fixed inset-0 z-50 bg-background"
      : "relative w-full",
    stageClassName: fullscreen
      ? "absolute top-1/2 left-1/2 h-[100dvw] w-[100dvh] -translate-x-1/2 -translate-y-1/2 rotate-90 landscape:h-dvh landscape:w-dvw landscape:rotate-0"
      : "relative aspect-video w-full overflow-hidden bg-card",
    videoClassName: fullscreen
      ? "size-full object-contain"
      : "size-full object-cover",
  };
}
