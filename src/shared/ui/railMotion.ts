// Makes Carousel move like a native scroller with snap points (T-050).
//
// - `dragFree` gives a flick its momentum, across several cards. On its own it
//   would stop anywhere, so on release the resting point moves to the nearest
//   card.
// - A trackpad's sideways scroll moves the rail too; up and down stay page
//   scrolls. At either end the gesture goes to the browser, as it does natively.

import type { CarouselApi } from "@/components/ui/carousel";

export const railOptions = {
  align: "start",
  containScroll: "trimSnaps",
  dragFree: true,
} as const;

/** A trackpad scroll has ended when nothing came for this long. */
const WHEEL_IDLE_MS = 120;

/** `setApi` of the rail's Carousel. */
export function attachRailMotion(api: CarouselApi) {
  if (!api) return;
  const viewport = api.rootNode();
  let idle = 0;

  const snap = () => api.internalEngine().scrollTo.distance(0, true);

  const onWheel = (event: WheelEvent) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const { limit, target, scrollBody, scrollTo } = api.internalEngine();
    const distance =
      limit.constrain(target.get() - event.deltaX) - target.get();
    if (!distance) return;
    event.preventDefault();
    scrollBody.useDuration(0);
    scrollTo.distance(distance, false);
    window.clearTimeout(idle);
    idle = window.setTimeout(() => {
      scrollBody.useBaseDuration().useBaseFriction();
      snap();
    }, WHEEL_IDLE_MS);
  };

  viewport.addEventListener("wheel", onWheel, { passive: false });
  api.on("pointerUp", snap);
  api.on("destroy", () => {
    window.clearTimeout(idle);
    viewport.removeEventListener("wheel", onWheel);
  });
}
