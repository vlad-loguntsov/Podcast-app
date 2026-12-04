/**
 * @custom Video episode with full-screen controls: shadcn has no video player.
 * @approved Vlad Loguntsov 2026-12-04
 */
import { CaretDownIcon, CornersOutIcon } from "@phosphor-icons/react";
import type { Ref } from "react";
import { Button } from "@/components/ui/button";
import { RowTitle } from "@/shared/ui/RowTitle";
import { PlayerControls } from "./PlayerControls";
import { SpeedControl } from "./SpeedControl";
import { usePlayerVideo } from "./usePlayerVideo";

/**
 * Video episode (PD-16): edge-to-edge 16:9 in place of the artwork, with a
 * full-screen button. Full screen = landscape with overlay controls (exit,
 * title, speed; the same five transport controls) that hide after 3 s; a tap
 * brings them back.
 */
export function PlayerVideo({
  video,
  poster,
  title,
  videoRef,
  fullscreen,
  onEnterFullscreen,
  onExitFullscreen,
  playing,
  loading,
  accentClassName,
  hasPrevious,
  hasNext,
  onPrevious,
  onSkipBack,
  onToggle,
  onSkipForward,
  onNext,
  speed,
  speeds,
  onSpeedChange,
}: {
  video: string;
  poster?: string;
  title: string;
  videoRef: Ref<HTMLVideoElement>;
  fullscreen: boolean;
  onEnterFullscreen: () => void;
  onExitFullscreen: () => void;
  playing: boolean;
  loading: boolean;
  accentClassName: string;
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onSkipBack: () => void;
  onToggle: () => void;
  onSkipForward: () => void;
  onNext: () => void;
  speed: number;
  speeds: number[];
  onSpeedChange: (speed: number) => void;
}) {
  const surface = usePlayerVideo({
    fullscreen,
    onEnterFullscreen,
    onExitFullscreen,
  });
  return (
    <div className={surface.frameClassName}>
      <div className={surface.stageClassName}>
        <video
          ref={videoRef}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          className={surface.videoClassName}
        />
        {fullscreen ? (
          <>
            <div
              aria-hidden
              className="absolute inset-0"
              onClick={surface.toggleControls}
            />
            <div
              data-visible={surface.controlsVisible}
              onPointerDown={surface.keepControls}
              className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-linear-to-b from-scrim via-transparent to-scrim px-6 py-5 transition-opacity duration-300 data-[visible=false]:opacity-0 [&_button]:pointer-events-auto data-[visible=false]:[&_button]:pointer-events-none"
            >
              <div className="flex items-center gap-3">
                <Button
                  variant="plain"
                  size="icon"
                  aria-label="Exit full screen"
                  onClick={surface.exit}
                  className="size-11 [&_svg:not([class*='size-'])]:size-6"
                >
                  <CaretDownIcon weight="bold" />
                </Button>
                <RowTitle tone="focus" className="min-w-0 flex-1 truncate">
                  {title}
                </RowTitle>
                <SpeedControl
                  inline
                  speed={speed}
                  speeds={speeds}
                  onChange={onSpeedChange}
                />
              </div>
              <PlayerControls
                playing={playing}
                loading={loading}
                accentClassName={accentClassName}
                hasPrevious={hasPrevious}
                hasNext={hasNext}
                onPrevious={onPrevious}
                onSkipBack={onSkipBack}
                onToggle={onToggle}
                onSkipForward={onSkipForward}
                onNext={onNext}
              />
            </div>
          </>
        ) : (
          <Button
            variant="glass"
            size="icon-lg"
            aria-label="Full screen"
            onClick={surface.enter}
            className="absolute right-3 bottom-3 [&_svg:not([class*='size-'])]:size-5"
          >
            <CornersOutIcon weight="bold" />
          </Button>
        )}
      </div>
    </div>
  );
}
