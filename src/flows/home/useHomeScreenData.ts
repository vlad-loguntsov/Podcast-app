import { useLocation } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { homeIntro, homeMocks } from "@/flows/_mocks/home";
import type { HomeData } from "@/flows/_mocks/homeTypes";

// The screen's data types, for its parts (only this hook may import mocks).
export type {
  HomeData,
  HomeFeedEntry,
  HomeFilterTag,
  HomeShort,
  HomeTuneItem,
  HomeWaveEpisode,
} from "@/flows/_mocks/homeTypes";

/**
 * Home data: the deck, the Today feed, shorts and tags. During design it
 * picks the DevBar preview state; right after onboarding (?intro=1) it is the
 * new user's deck (no Continue listening). A developer replaces the lookup
 * with the real follows, wave and feed and keeps this return shape.
 */
export function useHomeScreenData(): HomeData {
  const variant = usePreviewVariant();
  const searchText = useLocation({
    select: (location) => location.searchStr,
  });
  if (/[?&]intro=1(&|$)/.test(String(searchText))) return homeIntro;
  return homeMocks[variant as keyof typeof homeMocks] ?? homeMocks.default;
}
