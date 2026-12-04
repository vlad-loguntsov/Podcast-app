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

/** Something a user or an admin did; `target` is what it was done to. */
export type AdminUserEvent = {
  type: "listening" | "follows" | "account" | "admin";
  action: string;
  target?: string;
  time: string;
  /** Id of the violation this event is part of. */
  violation?: string;
  /** The profile picture that was set. */
  picture?: string;
};

export type AdminUser = {
  id: string;
  /** The account number: stays when the name or email changes. */
  uid: string;
  name: string;
  email: string;
  avatar?: string;
  joined: string;
  lastActive: string;
  signsInWith: string;
  /** Devices used in the last week. */
  devices: number;
  follows: { teams: number; shows: number };
  /** What the system noticed. Gone after an admin marks it as reviewed. */
  violations?: {
    id: string;
    title: string;
    detail: string;
    date: string;
    picture?: string;
  }[];
  /** Set while the user is blocked. */
  blocked?: { date: string; by: string; reason: string };
  /** By day, newest first. */
  activity: { label: string; events: AdminUserEvent[] }[];
};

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
  /** The admin panel: the signed-in admin and the app's users (E6-3). */
  admin: {
    account: { name: string; initials: string; email: string };
    users: AdminUser[];
  };
};
