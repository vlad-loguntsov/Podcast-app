// Deck geometry and gesture maths, ported 1:1 from the Home hi-fi (v15,
// render(p) and release()). Pure functions so Home, Team and Onboarding share
// one feel; the screen hook that owns the pointer state applies the result to
// the card elements.
//
// Cards sit on a wide arc (radius 560px) attached by their bottom centre; the
// tilt is the arc's tangent. Position is continuous: pos 2.4 means the deck is
// 40% of the way from card 2 to card 3.

export const DECK_CARD_STEP_PX = 130; // finger travel for one card
const TILT_DEG = 6.2;
const ARC_RADIUS = 560;
const LIFT_PX = 22;

/** Linear interpolation through a list of stops at 0, 1, 2… */
function lerpStops(stops: number[], at: number) {
  const index = Math.min(Math.floor(at), stops.length - 2);
  const fraction = Math.min(at - index, 1);
  return stops[index] + (stops[index + 1] - stops[index]) * fraction;
}

export type DeckPose = {
  transform: string;
  zIndex: string;
  opacity: string;
  filter: string;
  /** Cover brightness (side cards are darker). */
  dim: string;
  /** 1 at the centre, 0 at the side: tint, glow and text fade with it. */
  centre: string;
};

/** Pose of a card `offset` cards away from the current position. */
export function deckPose(offset: number): DeckPose {
  const distance = Math.abs(offset);
  const angle = (offset * TILT_DEG * Math.PI) / 180;
  const shiftX = ARC_RADIUS * Math.sin(angle);
  const shiftY =
    -LIFT_PX * Math.min(distance, 1) + ARC_RADIUS * (1 - Math.cos(angle));
  const scale = lerpStops([1, 0.86, 0.72, 0.6, 0.6], distance);
  return {
    transform: `translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px) rotate(${(offset * TILT_DEG).toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    zIndex: String(100 - Math.round(distance * 10)),
    opacity: lerpStops([1, 1, 0.6, 0, 0], distance).toFixed(3),
    filter:
      distance > 1
        ? `blur(${(Math.min(distance - 1, 1) * 2).toFixed(2)}px)`
        : "none",
    dim: `brightness(${lerpStops([1, 0.5, 0.25, 0.2, 0.2], distance).toFixed(3)})`,
    centre: Math.max(0, 1 - distance * 1.6).toFixed(3),
  };
}

export const clampIndex = (index: number, count: number) =>
  Math.max(0, Math.min(count - 1, index));

/** Drag position with a rubber band past either end. */
export function rubberBand(position: number, count: number) {
  if (position < 0) return position * 0.35;
  if (position > count - 1) return count - 1 + (position - (count - 1)) * 0.35;
  return position;
}

export const easeOutCubic = (time: number) => 1 - (1 - time) ** 3;
export const easeOutQuart = (time: number) => 1 - (1 - time) ** 4;

export type DeckRelease = {
  target: number;
  duration: number;
  ease: (time: number) => number;
};

/**
 * Where the deck settles after the finger lifts.
 * - velocity is px/ms, positive = finger moved right.
 * - A hard flick (> 0.9 px/ms) spins like a wheel: at least 2 cards, more the
 *   faster it was. A spin back from the right stops at `barrier` (Your wave);
 *   one more ordinary swipe opens the card before it (Continue).
 * - Otherwise: past half a card flips to the nearest card; a quick short swipe
 *   (> 0.35 px/ms) still flips one; anything else springs back.
 */
export function deckRelease(options: {
  start: number;
  position: number;
  velocity: number;
  count: number;
  barrier: number;
}): DeckRelease {
  const { start, position, velocity, count, barrier } = options;
  const direction = -Math.sign(velocity);
  const speed = Math.abs(velocity);
  if (speed > 0.9) {
    let target = clampIndex(
      start + direction * Math.max(2, Math.round(speed * 3.2)),
      count,
    );
    if (start > barrier && target < barrier) target = barrier;
    return {
      target,
      duration: 260 + 95 * Math.abs(target - position),
      ease: easeOutQuart,
    };
  }
  const moved = position - start;
  const nearest = Math.round(position);
  let target = start;
  if (Math.abs(moved) > 0.5)
    target = clampIndex(
      nearest === start ? start + Math.sign(moved) : nearest,
      count,
    );
  else if (speed > 0.35) target = clampIndex(start + direction, count);
  return { target, duration: 320, ease: easeOutCubic };
}
