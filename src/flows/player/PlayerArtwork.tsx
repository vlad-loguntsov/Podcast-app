import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { usePlayerArtwork } from "./usePlayerArtwork";

/**
 * Large square artwork of the full player: a Carousel with one cover per
 * episode in the queue. Swipe left or right for the next or previous episode.
 */
export function PlayerArtwork({
  covers,
  index,
  hasNext,
  hasPrevious,
  onNext,
  onPrevious,
}: {
  /** The queue's covers, in order. */
  covers: { id: string; artwork: string; title: string }[];
  /** The episode that is playing. */
  index: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onNext: () => void;
  onPrevious: () => void;
}) {
  const { options, setApi, startRef } = usePlayerArtwork({
    index,
    count: covers.length,
    hasNext,
    hasPrevious,
    onNext,
    onPrevious,
  });
  return (
    <Carousel
      aria-label="Artwork"
      opts={options}
      setApi={setApi}
      className="select-none"
    >
      <CarouselContent ref={startRef} className="ml-0">
        {covers.map((cover, i) => (
          <CarouselItem
            key={`${cover.id}-${i}`}
            aria-hidden={i !== index}
            className="px-6 pt-2"
          >
            <AspectRatio ratio={1}>
              <img
                data-player-artwork={i === index ? "" : undefined}
                src={cover.artwork}
                alt={cover.title}
                draggable={false}
                loading={i === index ? "eager" : "lazy"}
                className="size-full rounded-xl object-cover shadow-cover"
              />
            </AspectRatio>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
