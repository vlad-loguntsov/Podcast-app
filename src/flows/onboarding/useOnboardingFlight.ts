import { useCallback, useEffect, useRef, useState } from "react";

export type OnboardingFlyer = { logo?: string; monogram: string };

/** When the card lands in the deck, as a share of the flight. */
const LAND_AT_MS = 300;
const FLIGHT_MS = 560;

/**
 * A picked crest flies from the picker into the deck (PD-29 "crest flight"):
 * a copy of the crest arcs up from its place to the centre card, grows and
 * fades as the team's card pops into the deck. `launch` starts the flight
 * and calls `land` when the card should appear.
 */
export function useOnboardingFlight(deckElement: HTMLElement | null) {
  const [flyerElement, attachFlyer] = useState<HTMLDivElement | null>(null);
  const [flyer, setFlyer] = useState<OnboardingFlyer>({ monogram: "" });
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => {
      for (const timer of timers.current) window.clearTimeout(timer);
    },
    [],
  );

  const launch = useCallback(
    (from: HTMLElement, crest: OnboardingFlyer, land: () => void) => {
      const source = (
        from.querySelector("[data-crest]") ?? from
      ).getBoundingClientRect();
      const deck = deckElement?.getBoundingClientRect();
      if (!flyerElement || !deck) {
        land();
        return;
      }
      setFlyer(crest);
      const scale = deck.height / 370;
      const startX = source.left + source.width / 2 - 28;
      const startY = source.top + source.height / 2 - 28;
      const endX = deck.left + deck.width / 2 - 28;
      const endY = deck.top + 344 * scale * 0.42 - 28;
      const peakY = Math.min(startY, endY) - 36;
      flyerElement.animate(
        [
          {
            transform: `translate(${startX}px, ${startY}px) scale(1)`,
            opacity: 1,
          },
          {
            transform: `translate(${(startX + endX) / 2}px, ${peakY}px) scale(1.35)`,
            opacity: 1,
            offset: 0.45,
          },
          {
            transform: `translate(${endX}px, ${endY}px) scale(${Math.max(2.4 * scale, 0.9)})`,
            opacity: 0,
          },
        ],
        { duration: FLIGHT_MS, easing: "cubic-bezier(.45,0,.3,1)" },
      );
      timers.current.push(window.setTimeout(land, LAND_AT_MS));
    },
    [deckElement, flyerElement],
  );

  return { attachFlyer, flyer, launch };
}
