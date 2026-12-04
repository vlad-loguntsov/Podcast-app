import { useCallback, useEffect, useRef } from "react";

/** Re-fits allowed in one second before the loop guard stops them. */
const MAX_REFITS_PER_SECOND = 12;

/**
 * Runs `refit` again whenever the first-screen measurement may have gone
 * stale (T-037): an observed element changes size (fonts, images, the safe
 * area, the intro), the fonts are ready, the page has loaded or comes back
 * from the back-forward cache, or the (visual) viewport resizes. At most one
 * run per frame. `refit` writes CSS variables that resize the observed
 * elements, so a burst guard stops a feedback loop; a fit that writes only
 * changed values settles after one extra pass. Returns a stable function
 * that schedules a run (for other triggers, e.g. the DevBar height).
 */
export function useRefitOnSizeChange(
  refit: () => void,
  observed: readonly (Element | null | undefined)[],
) {
  const schedule = useRef<() => void>(() => {});

  useEffect(() => {
    let frame = 0;
    let burstStart = 0;
    let burstCount = 0;
    let alive = true;
    const run = () => {
      frame = 0;
      const now = performance.now();
      if (now - burstStart > 1000) {
        burstStart = now;
        burstCount = 0;
      }
      burstCount += 1;
      if (burstCount > MAX_REFITS_PER_SECOND) return;
      refit();
    };
    const request = () => {
      if (alive && !frame) frame = requestAnimationFrame(run);
    };
    schedule.current = request;
    const observer = new ResizeObserver(request);
    for (const element of observed) if (element) observer.observe(element);
    void document.fonts?.ready.then(request);
    const viewport = window.visualViewport;
    window.addEventListener("load", request);
    window.addEventListener("pageshow", request);
    window.addEventListener("resize", request);
    viewport?.addEventListener("resize", request);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      schedule.current = () => {};
      window.removeEventListener("load", request);
      window.removeEventListener("pageshow", request);
      window.removeEventListener("resize", request);
      viewport?.removeEventListener("resize", request);
    };
  }, [refit, observed]);

  return useCallback(() => schedule.current(), []);
}
