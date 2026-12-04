import { Carousel, CarouselContent } from "@/components/ui/carousel";
import type { RailProps } from "./Rail.types";
import { attachRailMotion, railOptions } from "./railMotion";

/**
 * A sideways row of cards that runs to the screen edges (D7): Carousel with
 * its `rail` variant. Cards keep their own width. A flick carries on past
 * several cards and stops with one at the left edge (railMotion.ts).
 */
export function Rail({ label, children, className }: RailProps) {
  return (
    <Carousel
      aria-label={label}
      opts={railOptions}
      setApi={attachRailMotion}
      className={`-mx-4 ${className ?? ""}`}
    >
      <CarouselContent variant="rail">{children}</CarouselContent>
    </Carousel>
  );
}
