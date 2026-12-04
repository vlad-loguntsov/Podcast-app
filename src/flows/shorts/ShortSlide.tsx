/**
 * @custom Full-height short that plays, pauses and reports progress: shadcn has no video player.
 * @approved Vlad Loguntsov 2026-12-04
 */
import { ArrowDownIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { ShortIsland } from "./ShortIsland";
import type { ShortSlideProps } from "./ShortSlide.types";
import { useShortSlide } from "./useShortSlide";

/**
 * One short, full height (one per screen, CSS scroll snap). The video fills
 * the space above the island and runs 80px under its glass (about its top
 * half), fading into the dark background there, so the glass has picture to
 * show while the lower rows sit on near-solid dark. Below that, only dark. Tap
 * the video to pause or play. A failed video shows "This short can't play"
 * with Next.
 */
export function ShortSlide({
  short,
  active,
  muted,
  paused,
  flashKey,
  onTogglePause,
  onFollow,
  onUnfollowRequest,
  onNext,
}: ShortSlideProps) {
  const {
    videoRef,
    progress,
    handleTimeUpdate,
    handleFollow,
    handleUnfollowRequest,
  } = useShortSlide({
    source: short.source,
    active,
    paused,
    muted,
    onFollow,
    onUnfollowRequest,
  });

  return (
    <section
      aria-label={short.title}
      className="relative flex h-full w-full shrink-0 snap-start snap-always flex-col overflow-hidden bg-background"
    >
      <div className="relative min-h-0 flex-1">
        {short.failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-8 text-center">
            <Heading level={3} as="h2">
              This short can't play
            </Heading>
            <Text variant="muted">
              Check your connection, or watch the next one.
            </Text>
            <Button
              variant="secondary"
              size="lg"
              className="mt-3 h-11 px-5"
              onClick={onNext}
            >
              <ArrowDownIcon weight="bold" data-icon="inline-start" />
              Next
            </Button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={short.video}
              poster={short.poster}
              muted
              playsInline
              loop
              preload={active ? "auto" : "metadata"}
              onTimeUpdate={handleTimeUpdate}
              className="absolute inset-0 size-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 -bottom-px h-40 edge-fade edge-fade-b" />
            <Button
              variant="link"
              aria-label={paused ? "Play" : "Pause"}
              onClick={onTogglePause}
              size="overlay"
            >
              {active && paused && (
                <span className="grid size-18 animate-in place-items-center glass rounded-full text-foreground duration-200 fade-in zoom-in-75">
                  <PlayIcon weight="fill" className="size-8!" />
                </span>
              )}
              {active && !paused && flashKey > 0 && (
                <span
                  key={flashKey}
                  className="grid size-18 animate-out place-items-center glass rounded-full text-foreground duration-700 fill-mode-forwards fade-out zoom-out-110"
                >
                  <PlayIcon weight="fill" className="size-8!" />
                </span>
              )}
            </Button>
          </>
        )}
      </div>
      <div className="relative -mt-20 shrink-0 px-4 pb-[calc(var(--safe-bottom)+var(--tabbar-h)+0.5rem)]">
        <ShortIsland
          short={short}
          progress={progress}
          onFollow={handleFollow}
          onUnfollowRequest={handleUnfollowRequest}
        />
      </div>
    </section>
  );
}
