// Shape of the content the backend will deliver. The demo pack
// (demo/content.json) and placeholder.json both follow it.

import type {
  Category,
  City,
  Episode,
  Host,
  League,
  NewsItem,
  Short,
  Show,
  Team,
  UserProfile,
} from "./catalogTypes";

export type DemoContent = {
  profile: UserProfile & { avatar: string };
  leagues: League[];
  cities: City[];
  categories: Category[];
  teams: Team[];
  hosts: Host[];
  shows: Show[];
  episodes: Episode[];
  news: NewsItem[];
  shorts: Short[];
  browse: {
    featured: { title: string; subtitle: string; badge: string; image: string };
    /** Why a show or a team is suggested, written per item (E3-14). */
    showReasons: { id: string; reason: string }[];
    teamReasons: { id: string; reason: string }[];
  };
  search: {
    /** Queries the preview states type in. */
    examples: { name: string; city: string; abbreviation: string };
    recent: {
      id: string;
      query: string;
      label: string;
      image?: string;
      monogram: string;
      kind: "team" | "show" | "episode" | "host" | "city";
    }[];
  };
  /** Texts of the playoff preview states. */
  playoff: { title: string; badge: string; series: string };
  onboarding: {
    leagues: {
      id: string;
      name: string;
      sport: string;
      teamCount: number;
    }[];
    /** Clubs that exist only in onboarding. */
    clubs: {
      id: string;
      name: string;
      shortName: string;
      leagueId: string;
      logo: string;
    }[];
    /** Covers of the clubs without their own art, by league. */
    covers: Record<string, string[]>;
  };
};
