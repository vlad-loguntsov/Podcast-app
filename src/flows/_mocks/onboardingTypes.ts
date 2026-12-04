// Types of the onboarding mocks (T-018). Named onboardingTypes.ts: the pack
// reserves .types.ts for component companions. Fictional data only.

import type { Icon } from "@phosphor-icons/react";
import type { DeckMediaCardData } from "@/shared/ui/Deck.types";

/** The wizard's steps, in order (PD-29, PD-30). */
export type OnboardingStep =
  | "intro"
  | "leagues"
  | "teams"
  | "shows"
  | "notifications"
  | "ready";

export type OnboardingLeague = {
  id: string;
  name: string;
  /** "Football" */
  sport: string;
  icon: Icon;
  teamCount: number;
};

export type OnboardingTeam = {
  id: string;
  name: string;
  shortName: string;
  leagueId: string;
  /** Round crest; teams without one show their monogram. */
  logo?: string;
  monogram: string;
  /** The team-coloured card the pick adds to the deck. */
  card: DeckMediaCardData;
};

export type OnboardingShow = {
  id: string;
  title: string;
  /** Team shows; league shows carry leagueId instead. */
  teamId?: string;
  leagueId?: string;
  /** The team's daily show is pre-selected. */
  daily: boolean;
};

export type OnboardingAlert = {
  id: string;
  label: string;
  description: string;
  /** Default position of the switch. */
  on: boolean;
};

export type OnboardingData = {
  status: "ready" | "loading" | "error";
  leagues: OnboardingLeague[];
  teams: OnboardingTeam[];
  shows: OnboardingShow[];
  alerts: OnboardingAlert[];
  /** Always the first card once a team is picked (as on Home). */
  waveCard: DeckMediaCardData;
  /** "12 new episodes" on the ready step. */
  newEpisodes: number;
  /** Where the wizard opens and what is already chosen (review states). */
  start: {
    step: OnboardingStep;
    leagueIds: string[];
    teamIds: string[];
    showIds: string[];
    query: string;
  };
};
