import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { TAB_BAR_HEIGHT } from "@/shared/ui/appScreenChrome";
import { useRefitOnSizeChange } from "./useRefitOnSizeChange";

/** Scroll snap on the page only while the user is above (or at) the feed. */
const SNAP_ZONE_SLACK = 2;

/** Writes a CSS variable only when it changes, so an unchanged re-fit
 *  restyles nothing and can't wake the size observers again. */
function setVar(element: HTMLElement, name: string, value: string) {
  if (element.style.getPropertyValue(name) !== value)
    element.style.setProperty(name, value);
}

/**
 * Home's first screen and scroll (hi-fi v15 fit() and the scroll handler):
 * - The first screen adapts to the phone height so the tag bar ends 8px above
 *   the tab bar; the deck centres in the spare space (or shrinks to 72%).
 * - The tag bar hangs on the tab bar (sticky bottom) while Today scrolls up.
 *   The Shorts row grows in the gap Today leaves: its progress (--shorts-p,
 *   0–1) is the share of the row that is uncovered, so each item scales from
 *   its own centre with the finger, not on a timer.
 * - Magnetic between the first screen and the feed: native CSS scroll snap
 *   (two points, the top and the feed with the tags stuck), switched on only
 *   while the page is above or at the feed. In the feed the page has no snap
 *   at all, so it scrolls at native speed and can never be pulled back up
 *   (T-027: the old feed snap area ended above the page's bottom padding, so
 *   at the end the browser snapped back to a valid point).
 * - If a fling comes to rest between the two points (a browser that ignores a
 *   snap switched on mid-fling), it settles to the nearer one after the
 *   scroll ends.
 * - Reports whether the deck is in view (the mini-player shows when it isn't).
 * - Re-fits whenever a measured element (hero, header, Today, tags, stick, the
 *   page frame) changes size, after the fonts and the page load, on viewport
 *   and DevBar changes, and re-runs the scroll update after every fit, so the
 *   first screen and the Shorts values never stay on a stale first
 *   measurement (T-037, useRefitOnSizeChange). Fit writes only changed
 *   values, so a re-fit settles instead of looping.
 * Layout values go to CSS variables on the root (the stick for the per-frame
 * Shorts values, so only that subtree restyles). Elements arrive through
 * callback refs (attach*).
 */
export function useHomeScroll(layoutKey: unknown) {
  const [root, attachRoot] = useState<HTMLElement | null>(null);
  const [hero, attachHero] = useState<HTMLElement | null>(null);
  const [header, attachHeader] = useState<HTMLElement | null>(null);
  const [controls, attachControls] = useState<HTMLElement | null>(null);
  const [today, attachToday] = useState<HTMLElement | null>(null);
  const [stick, attachStick] = useState<HTMLElement | null>(null);
  const [tagBar, attachTagBar] = useState<HTMLElement | null>(null);
  const [shorts, attachShorts] = useState<HTMLElement | null>(null);
  const [shortsOpen, setShortsOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deckInView, setDeckInView] = useState(true);
  /** Measured in fit(): the feed snap point, the stick's top, the row height. */
  const metrics = useRef({ feedAt: 0, stickTop: 0, rowHeight: 1 });

  const fit = useCallback(() => {
    if (!root || !hero || !header || !today || !tagBar || !stick) return;
    const height = window.innerHeight;
    const tabBar = document.querySelector<HTMLElement>(
      'nav[aria-label="Main"]',
    );
    const chrome = tabBar?.parentElement?.parentElement;
    const bottomPad = chrome
      ? parseFloat(getComputedStyle(chrome).paddingBottom) || 16
      : 16;
    const tabTop = height - bottomPad - TAB_BAR_HEIGHT;
    const heroTop = hero.getBoundingClientRect().top + window.scrollY;
    const below = today.offsetHeight + tagBar.offsetHeight;
    const heroHeight = Math.round(tabTop - 8 - below - heroTop);
    const controlsTop = heroHeight - 76 - 40; // controls sit 40px above Today
    const minDeckTop = header.offsetTop + header.offsetHeight + 14;
    const extra = controlsTop - 382 - minDeckTop;
    let deckTop = minDeckTop;
    let scale = 1;
    if (extra >= 0) deckTop = minDeckTop + extra / 2;
    else scale = Math.max(0.72, (controlsTop - 38 - minDeckTop) / 344);
    setVar(root, "--hero-h", `${heroHeight}px`);
    setVar(root, "--ctl-top", `${controlsTop}px`);
    setVar(root, "--deck-top", `${deckTop}px`);
    setVar(root, "--deck-s", scale.toFixed(3));
    setVar(root, "--stick-b", `${height - tabTop + 8}px`);
    setVar(root, "--list-min", `${height}px`);
    // Snap points, relative to the root (read after the sizes above apply).
    const rootTop = root.getBoundingClientRect().top + window.scrollY;
    const stickTop = parseFloat(getComputedStyle(stick).top) || 0;
    const feedAt =
      today.getBoundingClientRect().bottom + window.scrollY - stickTop;
    setVar(root, "--snap-top", `${-rootTop}px`);
    setVar(root, "--snap-feed", `${feedAt - rootTop}px`);
    // The feed snap area runs to the very end of the page (over the frame's
    // bottom padding), so a jump to the end is never pulled back.
    const frame = root.parentElement;
    const tail = frame ? parseFloat(getComputedStyle(frame).paddingBottom) : 0;
    setVar(root, "--snap-tail", `${tail || 0}px`);
    metrics.current = {
      feedAt,
      stickTop,
      rowHeight: Math.max(1, shorts?.offsetHeight ?? 1),
    };
  }, [root, hero, header, today, tagBar, stick, shorts]);

  const scrollToFeed = useCallback(
    () => window.scrollTo({ top: metrics.current.feedAt, behavior: "smooth" }),
    [],
  );

  /** The scroll update (Shorts values, stuck, deck in view); set below. */
  const updateScroll = useRef<() => void>(() => {});
  // Every fit is followed by the scroll update, so the Shorts values match
  // the new geometry (they were only computed on scroll before T-037).
  const fitAndUpdate = useCallback(() => {
    fit();
    updateScroll.current();
  }, [fit]);
  const observed = useMemo(
    () => [hero, header, today, tagBar, stick, root?.parentElement],
    [hero, header, today, tagBar, stick, root],
  );
  const refit = useRefitOnSizeChange(fitAndUpdate, observed);

  useLayoutEffect(() => {
    fitAndUpdate();
  }, [fitAndUpdate, layoutKey]);

  // Leaving Home: the page gets its normal (snap-free) scrolling back.
  useEffect(() => {
    const page = document.documentElement;
    return () => {
      page.style.scrollSnapType = "";
    };
  }, []);

  // The DevBar publishes its height on the root element; re-fit when it does
  // (not when the snap switch below writes html's style).
  useEffect(() => {
    const page = document.documentElement;
    const devBarHeight = () => page.style.getPropertyValue("--devbar-height");
    let lastDevBar = devBarHeight();
    const observer = new MutationObserver(() => {
      if (devBarHeight() === lastDevBar) return;
      lastDevBar = devBarHeight();
      refit();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style"],
    });
    return () => observer.disconnect();
  }, [refit]);

  useEffect(() => {
    const page = document.documentElement;
    let lastY = window.scrollY;
    let direction = 0;

    const onScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY !== lastY) direction = scrollY > lastY ? 1 : -1;
      lastY = scrollY;
      const { feedAt, stickTop, rowHeight } = metrics.current;

      // Magnetic only above the feed; free, native scrolling inside it.
      const snap = scrollY <= feedAt + SNAP_ZONE_SLACK ? "y mandatory" : "none";
      if (page.style.scrollSnapType !== snap) page.style.scrollSnapType = snap;

      setScrolled(scrollY > 20);
      const isStuck = scrollY >= feedAt - 1;
      setStuck(isStuck);
      if (stick && today) {
        const gap =
          stick.getBoundingClientRect().top -
          today.getBoundingClientRect().bottom;
        // The part of the row Today still covers is cut away; the items
        // scale to the uncovered part, around its centre.
        const cut = Math.min(rowHeight, Math.max(0, -gap));
        const progress = 1 - cut / rowHeight;
        setVar(stick, "--shorts-cut", `${cut}px`);
        setVar(stick, "--shorts-p", progress.toFixed(3));
        setVar(stick, "--shorts-y", `${(cut / 2).toFixed(1)}px`);
        setVar(
          stick,
          "--shorts-o",
          Math.min(1, Math.max(0, (progress - 0.15) / 0.55)).toFixed(3),
        );
        setShortsOpen(progress > 0.9);
      }
      if (controls && stick) {
        // Hidden once the controls slide under the stuck Shorts and tags.
        const coveredTo = stickTop + (isStuck ? stick.offsetHeight : 0);
        setDeckInView(controls.getBoundingClientRect().bottom > coveredTo);
      }
    };

    // A fling that came to rest between the top and the feed settles to the
    // nearer point (in the direction it was going when it is close).
    const settle = () => {
      const { feedAt } = metrics.current;
      const scrollY = window.scrollY;
      if (scrollY <= 1 || scrollY >= feedAt - 1) return;
      const share = scrollY / feedAt;
      const toFeed = direction > 0 ? share > 0.25 : share > 0.75;
      window.scrollTo({ top: toFeed ? feedAt : 0, behavior: "smooth" });
    };
    // Without the scrollend event: a quiet moment after the last scroll
    // event, never while a finger is still on the screen.
    const hasScrollEnd = "onscrollend" in window;
    let settleTimer = 0;
    let touching = false;
    const onScrollForSettle = () => {
      window.clearTimeout(settleTimer);
      if (!touching) settleTimer = window.setTimeout(settle, 160);
    };
    const onTouchStart = () => {
      touching = true;
      window.clearTimeout(settleTimer);
    };
    const onTouchEnd = () => {
      touching = false;
      onScrollForSettle();
    };

    updateScroll.current = onScroll;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (hasScrollEnd) window.addEventListener("scrollend", settle);
    else {
      window.addEventListener("scroll", onScrollForSettle, { passive: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
    }
    return () => {
      updateScroll.current = () => {};
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("scroll", onScrollForSettle);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [stick, today, controls]);

  return {
    root,
    attachRoot,
    attachHero,
    attachHeader,
    attachControls,
    attachToday,
    attachStick,
    attachTagBar,
    attachShorts,
    shortsOpen,
    stuck,
    scrolled,
    deckInView,
    scrollToFeed,
  };
}
