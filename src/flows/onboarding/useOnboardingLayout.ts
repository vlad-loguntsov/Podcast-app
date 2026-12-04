import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { TAB_BAR_HEIGHT } from "@/shared/ui/appScreenChrome";
import type { OnboardingStep } from "./useOnboardingScreenData";

// Home's first-screen geometry (home/useHomeScroll.ts fit()), repeated here
// so the deck sits at exactly the pixel where Home will show it (PD-30).
// If Home's fit changes, change these with it.
/** Today title + tag bar under Home's hero. */
const HOME_BELOW_HERO = 86;
/** Home header (top offset + height) + gap above the deck. */
const HOME_MIN_DECK_TOP = 58;
const CARD_HEIGHT = 344;
const CONTROLS_HEIGHT = 76;

/** Teams: the deck opens smaller and folds to a strip as the list scrolls. */
const TEAMS_TOP = 54;
const TEAMS_SCALE = 0.58;
const FOLDED_TOP = 50;
const FOLDED_SCALE = 0.3;
/** While searching the top bar is hidden and the deck takes its place. */
const SEARCH_TOP = 4;
/** Gap between the deck and the step's content. */
const GAP = 18;

type Pose = { top: number; scale: number };
const bottomOf = ({ top, scale }: Pose) =>
  Math.round(top + CARD_HEIGHT * scale + GAP);

/**
 * Places the deck and Play where Home puts them on this phone height. On
 * Teams the deck gives way to the list: it opens smaller, and scrolling the
 * list folds it in step with the finger, down to a small fan of cards at the
 * top. The search goes there at once (`handleSearchFocus`), and the deck takes
 * the top bar's place, so the results keep the space above the keyboard.
 *
 * Publishes CSS variables on the root: --hero-h, --ctl-top (Play row),
 * --deck-top and --deck-s (the deck now), --stage-h (the deck's place above
 * the content), --fold-h (the same, folded) and --cut (how much of the list
 * has gone under the search).
 */
export function useOnboardingLayout(step: OnboardingStep) {
  const [root, attachRoot] = useState<HTMLElement | null>(null);
  const [scroller, attachScroller] = useState<HTMLElement | null>(null);
  const home = useRef<Pose>({ top: HOME_MIN_DECK_TOP, scale: 1 });
  const searching = useRef(false);
  const teams = step === "teams";

  /** Poses the deck; on Teams, for how far the list is scrolled. */
  const pose = useCallback(() => {
    if (!root) return;
    const open = teams
      ? {
          top: TEAMS_TOP,
          scale: Math.min(TEAMS_SCALE, home.current.scale * 0.7),
        }
      : home.current;
    const folded = {
      top: searching.current ? SEARCH_TOP : FOLDED_TOP,
      scale: FOLDED_SCALE,
    };
    const distance = bottomOf(open) - bottomOf(folded);
    const scrolled = teams ? Math.max(0, scroller?.scrollTop ?? 0) : 0;
    const share = Math.min(1, scrolled / distance);
    const mix = (from: number, to: number) => from + (to - from) * share;
    const set = (name: string, value: string) =>
      root.style.setProperty(name, value);
    set("--deck-top", `${mix(open.top, folded.top).toFixed(1)}px`);
    set("--deck-s", mix(open.scale, folded.scale).toFixed(4));
    set("--stage-h", `${bottomOf(open)}px`);
    set("--fold-h", `${bottomOf(folded)}px`);
    set("--cut", `${Math.max(-20, Math.round(scrolled - distance - 14))}px`);
  }, [root, scroller, teams]);

  const fit = useCallback(() => {
    if (!root) return;
    const height = window.innerHeight;
    const tabBar = document.querySelector('nav[aria-label="Main"]');
    const chrome = tabBar?.parentElement?.parentElement;
    const tabBarPad = chrome
      ? parseFloat(getComputedStyle(chrome).paddingBottom) || 16
      : 16;
    const heroTop = root.getBoundingClientRect().top + window.scrollY;
    const tabTop = height - tabBarPad - TAB_BAR_HEIGHT;
    const heroHeight = Math.round(tabTop - 8 - HOME_BELOW_HERO - heroTop);
    const controlsTop = heroHeight - CONTROLS_HEIGHT - 40;
    const extra = controlsTop - 382 - HOME_MIN_DECK_TOP;
    home.current =
      extra >= 0
        ? { top: HOME_MIN_DECK_TOP + extra / 2, scale: 1 }
        : {
            top: HOME_MIN_DECK_TOP,
            scale: Math.max(
              0.72,
              (controlsTop - 38 - HOME_MIN_DECK_TOP) / CARD_HEIGHT,
            ),
          };
    root.style.setProperty("--hero-h", `${heroHeight}px`);
    root.style.setProperty("--ctl-top", `${controlsTop}px`);
    pose();
  }, [root, pose]);

  // A new step starts at the top, and the deck glides to its new place.
  useLayoutEffect(() => {
    searching.current = false;
    if (root) root.setAttribute("data-searching", "false");
    if (root) root.setAttribute("data-tracking", "false");
    if (scroller) scroller.scrollTo(0, 0);
    fit();
  }, [root, scroller, fit]);

  // The DevBar publishes its height on the root element; re-fit when it does.
  useEffect(() => {
    const observer = new MutationObserver(fit);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style"],
    });
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [fit]);

  /** While the list scrolls, the deck follows the finger, not a transition. */
  const handleScroll = () => {
    if (!teams || !root) return;
    root.setAttribute("data-tracking", String(!searching.current));
    pose();
  };

  const setSearching = useCallback(
    (next: boolean) => {
      searching.current = next;
      root?.setAttribute("data-searching", String(next));
      root?.setAttribute("data-tracking", "false");
      pose();
    },
    [root, pose],
  );

  /** Folds the deck so the search and its results get the screen. */
  const handleSearchFocus = () => {
    if (!root || !scroller) return;
    setSearching(true);
    const value = (name: string) =>
      parseFloat(root.style.getPropertyValue(name));
    const top = value("--stage-h") - value("--fold-h");
    if (scroller.scrollTop < top) scroller.scrollTo(0, top);
  };
  const handleSearchBlur = () => setSearching(false);

  // iOS pushes the page up for the keyboard; the search is above it already.
  useEffect(() => {
    const viewport = window.visualViewport;
    const settle = () => {
      if (searching.current) window.scrollTo(0, 0);
    };
    viewport?.addEventListener("resize", settle);
    viewport?.addEventListener("scroll", settle);
    return () => {
      viewport?.removeEventListener("resize", settle);
      viewport?.removeEventListener("scroll", settle);
    };
  }, []);

  return {
    root,
    attachRoot,
    attachScroller,
    handleScroll,
    handleSearchFocus,
    handleSearchBlur,
  };
}
