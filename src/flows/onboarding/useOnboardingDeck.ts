import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type WheelEvent,
} from "react";
import type { CoverPalette } from "@/shared/ui/coverPalette";
import {
  DECK_CARD_STEP_PX,
  clampIndex,
  deckPose,
  deckRelease,
  easeOutCubic,
  rubberBand,
} from "@/shared/ui/deckMotion";

type DragState = {
  x: number;
  from: number;
  start: number;
  index: number | null;
  moved: boolean;
  history: [number, number][];
};

type Options = {
  /** Cards plus empty slots. */
  count: number;
  startIndex: number;
  palettes: CoverPalette[];
  onIndexChange: (index: number) => void;
};

/** Glow alpha: 12% of the hue at the centre, none at the sides. */
const glowAlpha = (centre: number) =>
  Math.round(centre * 0.12 * 255)
    .toString(16)
    .padStart(2, "0");

/**
 * The onboarding deck's motion: the same arc, poses and release maths as
 * Home (shared/ui/deckMotion.ts), so the deck feels identical before and
 * after the hand-over. Onboarding adds jumpTo (re-pose after cards or slots
 * change) and popIn (a new card grows into its place). Drag, flick, trackpad
 * wheel and arrows move it; tapping a side card flips to it.
 * Same shape as Home's useHomeDeck; a shared hook is proposed (P7).
 */
export function useOnboardingDeck(options: Options) {
  const [deckElement, attachDeck] = useState<HTMLDivElement | null>(null);
  const latest = useRef(options);
  const position = useRef(options.startIndex);
  const shown = useRef(-1);
  const frame = useRef(0);
  const wheelTimer = useRef(0);
  const drag = useRef<DragState | null>(null);
  const pressed = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    latest.current = options;
  });

  const cardElements = useCallback(
    () =>
      deckElement
        ? [...deckElement.querySelectorAll<HTMLElement>("[data-deck-card]")]
        : [],
    [deckElement],
  );

  const render = useCallback(
    (at: number) => {
      const { count, palettes, onIndexChange } = latest.current;
      cardElements().forEach((card, i) => {
        const pose = deckPose(i - at);
        card.style.transform = pose.transform;
        card.style.zIndex = pose.zIndex;
        card.style.opacity = pose.opacity;
        card.style.filter = pose.filter;
        card.style.setProperty("--dim", pose.dim);
        card.style.setProperty("--ctr", pose.centre);
        const palette = palettes[i];
        if (palette) {
          card.style.setProperty("--c-top", palette.top);
          card.style.setProperty("--c-mid", palette.middle);
          card.style.setProperty("--c-bottom", palette.bottom);
          card.style.setProperty(
            "--glow",
            palette.accent + glowAlpha(Number(pose.centre)),
          );
        }
      });
      const nearest = clampIndex(Math.round(at), count);
      if (nearest !== shown.current) {
        shown.current = nearest;
        onIndexChange(nearest);
      }
    },
    [cardElements],
  );

  const animateTo = useCallback(
    (target: number, duration = 320, ease = easeOutCubic) => {
      cancelAnimationFrame(frame.current);
      const from = position.current;
      const startedAt = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        position.current = from + (target - from) * ease(progress);
        render(position.current);
        if (progress < 1) frame.current = requestAnimationFrame(step);
        else {
          position.current = target;
          render(target);
        }
      };
      frame.current = requestAnimationFrame(step);
    },
    [render],
  );

  /** Spins along the arc to a card (longer trips take a little longer). */
  const flipTo = useCallback(
    (index: number) =>
      animateTo(
        clampIndex(index, latest.current.count),
        380 + 70 * Math.abs(index - position.current),
      ),
    [animateTo],
  );

  /** Re-poses the cards at a position without animating (cards changed). */
  const jumpTo = useCallback(
    (at?: number) => {
      cancelAnimationFrame(frame.current);
      position.current = clampIndex(
        Math.round(at ?? position.current),
        latest.current.count,
      );
      shown.current = -1;
      render(position.current);
    },
    [render],
  );

  /** The card that has just been added grows into its place. */
  const popIn = useCallback(
    (index: number) => {
      const card = cardElements()[index];
      card?.animate(
        [
          { scale: "0.55", translate: "0 60px" },
          { scale: "1.04", translate: "0 -6px", offset: 0.7 },
          { scale: "1", translate: "0 0" },
        ],
        { duration: 520, easing: "cubic-bezier(.3,1.2,.5,1)" },
      );
    },
    [cardElements],
  );

  const go = (direction: number) =>
    animateTo(
      clampIndex(
        Math.round(position.current) + direction,
        latest.current.count,
      ),
    );

  const tap = (index: number | null) => {
    if (index === null || index === shown.current) return;
    flipTo(index);
  };

  const unpress = () => {
    if (pressed.current) pressed.current.dataset.pressed = "false";
    pressed.current = null;
  };

  const cardIndexOf = (target: EventTarget | null) => {
    const card = (target as HTMLElement | null)?.closest<HTMLElement>(
      "[data-deck-card]",
    );
    return card ? { card, index: Number(card.dataset.index) } : null;
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelAnimationFrame(frame.current);
    const hit = cardIndexOf(e.target);
    if (hit) {
      pressed.current = hit.card;
      hit.card.dataset.pressed = "true";
    }
    drag.current = {
      x: e.clientX,
      from: position.current,
      start: Math.round(position.current),
      index: hit?.index ?? null,
      moved: false,
      history: [[e.timeStamp, e.clientX]],
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current) return;
    const deltaX = e.clientX - current.x;
    if (Math.abs(deltaX) > 6) {
      current.moved = true;
      unpress();
    }
    position.current = rubberBand(
      current.from - deltaX / DECK_CARD_STEP_PX,
      latest.current.count,
    );
    render(position.current);
    current.history.push([e.timeStamp, e.clientX]);
    while (
      current.history.length > 2 &&
      e.timeStamp - current.history[0][0] > 100
    )
      current.history.shift();
  };

  const handleRelease = (e: PointerEvent<HTMLDivElement>) => {
    unpress();
    const current = drag.current;
    drag.current = null;
    if (!current) return;
    if (!current.moved) {
      if (
        e.type === "pointerup" &&
        current.index !== null &&
        current.index !== shown.current
      )
        flipTo(current.index);
      else animateTo(current.start);
      return;
    }
    const [firstTime, firstX] = current.history[0];
    const [lastTime, lastX] = current.history[current.history.length - 1];
    const velocity =
      lastTime > firstTime ? (lastX - firstX) / (lastTime - firstTime) : 0;
    const release = deckRelease({
      start: current.start,
      position: position.current,
      velocity,
      count: latest.current.count,
      barrier: 0,
    });
    animateTo(release.target, release.duration, release.ease);
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    cancelAnimationFrame(frame.current);
    position.current = rubberBand(
      position.current + e.deltaX / DECK_CARD_STEP_PX / 2,
      latest.current.count,
    );
    render(position.current);
    window.clearTimeout(wheelTimer.current);
    wheelTimer.current = window.setTimeout(
      () =>
        animateTo(
          clampIndex(Math.round(position.current), latest.current.count),
        ),
      140,
    );
  };

  // Clicks without a pointer (keyboard, screen readers) still flip.
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.detail !== 0) return;
    tap(cardIndexOf(e.target)?.index ?? null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  };

  // The deck element arrives through a callback ref: pose it once it does.
  useLayoutEffect(() => {
    render(position.current);
  }, [render]);

  // Colours arrive after the covers load: re-pose so the tint picks them up.
  useEffect(() => {
    render(position.current);
  }, [options.palettes, render]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(wheelTimer.current);
    },
    [],
  );

  return {
    attachDeck,
    deckElement,
    flipTo,
    jumpTo,
    popIn,
    handlePointerDown,
    handlePointerMove,
    handleRelease,
    handleWheel,
    handleClick,
    handleKeyDown,
  };
}
