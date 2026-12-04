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
  count: number;
  startIndex: number;
  /** A spin back from the right stops here (Your wave). */
  barrier: number;
  /** Changes when the deck's cards change (preview state switch). */
  resetKey: unknown;
  palettes: CoverPalette[];
  onIndexChange: (index: number) => void;
  /** A tap on the centre card. */
  onOpen: (index: number) => void;
  /** Cards that open on any tap, even from the side (T-035: system cards). */
  actsOnTap?: (index: number) => boolean;
};

/** Glow alpha: 12% of the hue at the centre, none at the sides. */
const glowAlpha = (centre: number) =>
  Math.round(centre * 0.12 * 255)
    .toString(16)
    .padStart(2, "0");

/**
 * The Home deck's motion (hi-fi v15): the deck follows the finger, a drag
 * past half a card flips it, a hard flick spins it like a wheel (stopping at
 * Your wave on the way back), a horizontal trackpad wheel scrolls it, arrows
 * step it. Cards are posed imperatively, as in the hi-fi, so 60 fps dragging
 * never re-renders React. Candidate for shared/hooks once Team or Onboarding
 * uses the deck too (P7).
 */
export function useHomeDeck(options: Options) {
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
        if (palette)
          card.style.setProperty(
            "--glow",
            palette.accent + glowAlpha(Number(pose.centre)),
          );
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

  const flipTo = useCallback(
    (index: number) =>
      animateTo(index, 320 + 60 * Math.abs(index - position.current)),
    [animateTo],
  );

  const go = useCallback(
    (direction: number) =>
      animateTo(
        clampIndex(
          Math.round(position.current) + direction,
          latest.current.count,
        ),
      ),
    [animateTo],
  );

  const tap = (index: number | null) => {
    if (index === null) return;
    if (latest.current.actsOnTap?.(index)) latest.current.onOpen(index);
    else if (index !== shown.current) flipTo(index);
    else latest.current.onOpen(index);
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
      render(position.current);
      if (e.type === "pointerup") tap(current.index);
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
      barrier: latest.current.barrier,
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

  // Clicks without a pointer (keyboard, screen readers) still open or flip.
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.detail !== 0) return;
    tap(cardIndexOf(e.target)?.index ?? null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      tap(cardIndexOf(e.target)?.index ?? null);
    }
  };

  // New cards (first render or a preview state switch): back to the start.
  useLayoutEffect(() => {
    cancelAnimationFrame(frame.current);
    position.current = options.startIndex;
    shown.current = -1;
    render(options.startIndex);
  }, [options.resetKey, options.startIndex, render]);

  // Tint stops per card; re-pose so the glow picks up the new accent.
  useEffect(() => {
    cardElements().forEach((card, i) => {
      const palette = options.palettes[i];
      if (!palette) return;
      card.style.setProperty("--c-top", palette.top);
      card.style.setProperty("--c-mid", palette.middle);
      card.style.setProperty("--c-bottom", palette.bottom);
    });
    render(position.current);
  }, [options.palettes, options.resetKey, cardElements, render]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(wheelTimer.current);
    },
    [],
  );

  return {
    attachDeck,
    flipTo,
    handlePointerDown,
    handlePointerMove,
    handleRelease,
    handleWheel,
    handleClick,
    handleKeyDown,
  };
}
