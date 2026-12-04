import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ReasonCardItem } from "./ReasonCards.types";
import { useFollows } from "@/shared/hooks/useFollows";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useRetry } from "@/flows/_shell/useRetry";
import { useBrowseSearch } from "./useBrowseSearch";
import type { useBrowseScreenData } from "./useBrowseScreenData";

type BrowseData = ReturnType<typeof useBrowseScreenData>;

/** Height of the title row: past it the search bar is pinned. */
const TITLE_HEIGHT = 52;

/**
 * Browse tab behaviour: banner Play, Follow on cards, streak sheet, retry,
 * and search in place (T-034).
 *
 * Search mode: focusing the field (or tapping the Browse tab again) turns
 * this page into search. The title row collapses, Cancel slides in, the
 * Browse blocks give way to recent searches or results, and the page scrolls
 * to the top. Cancel restores Browse at the scroll position it had. No route
 * change: the URL stays `/browse`. `/browse/search` is a deep link that opens
 * this same page already in search mode; Cancel there replaces it with
 * `/browse`.
 *
 * Scrolling: search scrolls the document like any page (no fixed frame, no
 * transform, nothing follows `visualViewport`), so the drag direction is
 * always natural. While the field has focus the tab bar and mini-player are
 * hidden (iOS keeps the layout viewport under the keyboard, so fixed bottom
 * chrome could be panned into view); dragging the results closes the
 * keyboard, which brings them back.
 */
export function useBrowseScreen(data: BrowseData) {
  useDarkFirst();
  const onRetry = useRetry();
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });
  const deepLink = /\/browse\/search\/?$/.test(pathname);
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const search = useBrowseSearch(data.search, playback);
  const follows = useFollows(
    data.key,
    Object.fromEntries(
      data.reasons.cards.map((card) => [card.id, card.following]),
    ),
  );
  const [streakOpen, setStreakOpen] = useState(false);

  // Search mode, and the Browse scroll position to come back to.
  const [searching, setSearching] = useState(deepLink);
  const [focused, setFocused] = useState(false);
  // Arriving on the deep link while Browse is already mounted (the router
  // keeps the page) also enters search.
  const [wasDeepLink, setWasDeepLink] = useState(deepLink);
  if (wasDeepLink !== deepLink) {
    setWasDeepLink(deepLink);
    if (deepLink) setSearching(true);
  }
  // The title collapses with a short animation only when it is on screen;
  // when it has already scrolled away, the swap is instant.
  const [instant, setInstant] = useState(false);
  // Content fades in on a mode change, not on the first paint.
  const [toggled, setToggled] = useState(false);
  const browseScroll = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  const focusField = () =>
    barRef.current?.querySelector<HTMLInputElement>("input")?.focus();

  const enterSearch = () => {
    if (searching) return;
    browseScroll.current = window.scrollY;
    setInstant(window.scrollY > TITLE_HEIGHT);
    setToggled(true);
    setSearching(true);
  };

  const exitSearch = () => {
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
    setFocused(false);
    search.reset();
    // The deep link becomes plain /browse (the page stays mounted).
    if (deepLink) void navigate({ to: "/browse", replace: true });
    setInstant(browseScroll.current > TITLE_HEIGHT);
    setToggled(true);
    setSearching(false);
  };

  // The deep link focuses the field on mount (autoFocus), before the bar's
  // focus handler can see it: read the real focus once after mount.
  useEffect(() => {
    if (!deepLink) return;
    const frame = requestAnimationFrame(() =>
      setFocused(document.activeElement instanceof HTMLInputElement),
    );
    return () => cancelAnimationFrame(frame);
  }, [deepLink]);

  // Search starts at the top of the page; Cancel puts Browse back where it
  // was. Runs before paint, in the commit that swaps the content.
  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo(0, searching ? 0 : browseScroll.current);
  }, [searching]);

  // The bar's blur shows once something scrolls under it: past the title on
  // Browse, at once in search (there is no title).
  const [scrolled, setScrolled] = useState({ any: false, pastTitle: false });
  useEffect(() => {
    const onScroll = () => {
      const any = window.scrollY > 0;
      const pastTitle = window.scrollY > TITLE_HEIGHT;
      setScrolled((previous) =>
        previous.any === any && previous.pastTitle === pastTitle
          ? previous
          : { any, pastTitle },
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pinned = searching ? scrolled.any : scrolled.pastTitle;

  // Focus inside the bar: the field enters search; Cancel does not count.
  const onBarFocus = (event: FocusEvent<HTMLDivElement>) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    setFocused(true);
    enterSearch();
  };
  const onBarBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLInputElement) setFocused(false);
  };
  // Dragging the results closes the keyboard.
  const onResultsDrag = () => {
    const active = document.activeElement;
    if (active instanceof HTMLInputElement) active.blur();
  };
  // Browse tab tapped again: stay on the page, enter search, focus the field
  // (in the tap itself, so phones open the keyboard).
  const onTabReselect = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    focusField();
    enterSearch();
  };

  // Streak sheet: today's episode lives in the wave, so it opens Home.
  const playToday = () => {
    setStreakOpen(false);
    void navigate({ to: "/home" });
  };

  const featuredPlay = data.featured.play;
  const cards: ReasonCardItem[] = data.reasons.cards.map((card) => ({
    ...card,
    following: follows.isFollowing(card.id),
    onFollow: () => follows.follow(card.id, card.title),
    onUnfollowRequest: () =>
      follows.requestUnfollow(card.id, {
        name: card.title,
        kind: card.kind,
        artwork: card.kind === "team" ? card.logo : card.image,
        monogram: card.monogram,
      }),
  }));

  return {
    onRetry,
    pinned,
    searching,
    instant,
    animateContent: toggled,
    chromeHidden: focused,
    barRef,
    onTabReselect,
    bar: {
      searching,
      autoFocus: deepLink,
      value: search.query,
      onChange: search.onChange,
      onClear: search.onClear,
      onCancel: exitSearch,
      onFocus: onBarFocus,
      onBlur: onBarBlur,
    },
    search: { ...search, onDrag: onResultsDrag },
    streak: {
      open: streakOpen,
      onOpen: () => setStreakOpen(true),
      onOpenChange: setStreakOpen,
      playToday,
    },
    featured: {
      canPlay: Boolean(featuredPlay),
      playing: featuredPlay ? playback.isPlaying(featuredPlay.id) : false,
      onPlay: () => {
        if (featuredPlay) playback.play(featuredPlay.id, featuredPlay.mini);
      },
    },
    cards,
    unfollow: follows.sheet,
    mini: playback.mini,
  };
}
