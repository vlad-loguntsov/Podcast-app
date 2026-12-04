import type { ComponentProps } from "react";
import type { CityChips } from "@/flows/browse/CityChips";
import type { FeaturedBanner } from "@/flows/browse/FeaturedBanner";
import type { ReasonCards } from "@/flows/browse/ReasonCards";
import type { TileRail } from "@/flows/browse/TileRail";
import type { TopShowsList } from "@/flows/browse/TopShowsList";
import type { VideoRail } from "@/flows/browse/VideoRail";
import type { HomeNewsSlider } from "@/flows/home/HomeNewsSlider";
import type { OnboardingTeamPicker } from "@/flows/onboarding/OnboardingTeamPicker";
import type { PlayerTitle } from "@/flows/player/PlayerTitle";

type Reasons = ComponentProps<typeof ReasonCards>;
type Crest = ComponentProps<
  typeof OnboardingTeamPicker
>["groups"][number]["crests"][number];

/** Sample data the story passes to the previews of flow components. */
export type ComponentSamples = {
  browse: {
    cities: ComponentProps<typeof CityChips>["cities"];
    featured: Omit<
      ComponentProps<typeof FeaturedBanner>,
      "canPlay" | "playing"
    >;
    reasons: {
      title: string;
      cards: Omit<
        Reasons["cards"][number],
        "following" | "onFollow" | "onUnfollowRequest"
      >[];
    };
    tiles: ComponentProps<typeof TileRail>["tiles"];
    topShows: ComponentProps<typeof TopShowsList>["shows"];
    videos: ComponentProps<typeof VideoRail>["videos"];
  };
  team: { id: string; name: string; logo?: string; monogram: string };
  teams: Omit<Crest, "picked" | "onPick">[];
  teamTag: ComponentProps<typeof PlayerTitle>["tag"];
  show: { id: string; title: string; cover: string; description: string };
  episode: { id: string; title: string; showName: string; time: string };
  news: ComponentProps<typeof HomeNewsSlider>["news"];
};
