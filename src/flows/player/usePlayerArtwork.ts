import { useEffect, useEffectEvent, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

/** Horizontal distance (px) that counts as a swipe to the next or previous episode. */
const SWIPE = 64;
/** The same at the first and last cover, where the pull is resisted. */
const EDGE_SWIPE = 24;

/**
 * Swipe on the artwork (E3-6): the covers follow the finger; past the
 * threshold left = next, right = previous, exactly like the two buttons.
 * Playback decides which episode is current (previous may restart the same
 * one), and the carousel then rests on its cover.
 */
export function usePlayerArtwork({
  index,
  count,
  hasNext,
  hasPrevious,
  onNext,
  onPrevious,
}: {
  index: number;
  count: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onNext: () => void;
  onPrevious: () => void;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [options] = useState({ startIndex: index });
  // The carousel takes its place only after the first paint: until then the
  // row is offset here, so the mini-player's morph finds the right cover.
  const [startRef] = useState(() => (row: HTMLDivElement | null) => {
    if (row) row.style.transform = `translate3d(${index * -100}%, 0, 0)`;
  });

  useEffect(() => {
    if (!api) return;
    const jump = Math.abs(api.selectedScrollSnap() - index) > 1;
    api.scrollTo(index, jump);
  }, [api, index]);

  const onRelease = useEffectEvent((carousel: NonNullable<CarouselApi>) => {
    const { location, scrollSnaps } = carousel.internalEngine();
    const travel = location.get() - scrollSnaps[index];
    carousel.scrollTo(index);
    const edge = travel < 0 ? index === count - 1 : index === 0;
    if (Math.abs(travel) < (edge ? EDGE_SWIPE : SWIPE)) return;
    if (travel < 0 && hasNext) onNext();
    if (travel > 0 && hasPrevious) onPrevious();
  });
  // Covers added to the queue re-measure the row: stay on the current one.
  const onMeasured = useEffectEvent((carousel: NonNullable<CarouselApi>) =>
    carousel.scrollTo(index, true),
  );
  useEffect(() => {
    if (!api) return;
    const release = (carousel: NonNullable<CarouselApi>) => onRelease(carousel);
    const measured = (carousel: NonNullable<CarouselApi>) =>
      onMeasured(carousel);
    api.on("pointerUp", release).on("reInit", measured);
    return () => {
      api.off("pointerUp", release).off("reInit", measured);
    };
  }, [api]);

  return { options, setApi, startRef };
}
