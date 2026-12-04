import { Link } from "@tanstack/react-router";
import type { Ref } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { HomeShort } from "./useHomeScreenData";
import { Caption } from "@/shared/ui/Caption";

/**
 * Shorts row (PD-19, hi-fi .shorts-wrap, T-027): one item per source (circle
 * + name, white ring = new). Each item fills the row's height in a fixed-width
 * slot, centred. The row appears in the gap Today leaves as the page scrolls:
 * the scroll hook sets --shorts-p (share of the row uncovered, 0–1), and every
 * item scales by it around the centre of the uncovered part (--shorts-y), so
 * it grows out of its own centre with the finger and shrinks back into it.
 * No timed animation. The covered part is cut away (--shorts-cut), so the row
 * never paints over the Today heading. Scrolls sideways, no "All" link. An
 * item opens that short in the Shorts viewer.
 */
export function HomeShortsRow({
  shorts,
  open,
  rowRef,
}: {
  shorts: HomeShort[];
  open: boolean;
  rowRef: Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={rowRef}
      data-open={open}
      className="pointer-events-none [clip-path:inset(var(--shorts-cut,0px)_0_0_0)] data-[open=true]:pointer-events-auto"
    >
      <div className="flex h-[94px] gap-2 overflow-x-auto px-3 no-scrollbar after:w-1 after:shrink-0 after:content-['']">
        {shorts.map((short) => (
          <div
            key={short.id}
            className="h-full w-16 shrink-0 origin-center [translate:0_var(--shorts-y,0px)] [scale:var(--shorts-p,0)] opacity-(--shorts-o,0) will-change-transform"
          >
            <Button
              asChild
              variant="plain"
              size="stack"
              className="size-full text-muted-foreground"
            >
              <Link
                to={`/shorts/${short.id}`}
                aria-label={`Short from ${short.label}`}
              >
                <span
                  data-new={short.isNew}
                  className="size-14 rounded-full bg-foreground/15 p-0.5 data-[new=true]:bg-foreground/90"
                >
                  <Avatar variant="story" className="size-full">
                    <AvatarImage
                      src={short.poster}
                      alt=""
                      className="object-cover"
                    />
                    <AvatarFallback />
                  </Avatar>
                </span>
                <Caption className="whitespace-nowrap">{short.label}</Caption>
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
