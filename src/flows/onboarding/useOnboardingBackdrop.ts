import { useEffect, useRef, useState } from "react";
import { hexToUnit, unitToHex } from "@/shared/ui/coverPalette";

/**
 * Eases the hero's four tones toward the centred card's palette (6% of the
 * remaining distance per frame, as on Home), so the background drifts into
 * each new team's hue instead of jumping.
 */
export function useOnboardingBackdrop(target: string[]) {
  const [colors, setColors] = useState(target);
  const current = useRef(target.map(hexToUnit));
  const targetKey = target.join(",");

  useEffect(() => {
    const goal = targetKey.split(",").map(hexToUnit);
    let frame = 0;
    const tick = () => {
      let moving = false;
      current.current = current.current.map((tone, i) =>
        tone.map((channel, channelIndex) => {
          const delta = goal[i][channelIndex] - channel;
          if (Math.abs(delta) <= 0.001) return goal[i][channelIndex];
          moving = true;
          return channel + delta * 0.06;
        }),
      ) as typeof current.current;
      setColors(current.current.map(unitToHex));
      if (moving) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [targetKey]);

  return colors;
}
