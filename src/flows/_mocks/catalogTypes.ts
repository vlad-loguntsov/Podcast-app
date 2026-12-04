// Types of the shared mock catalog (catalog.ts). Named catalogTypes.ts: the
// pack reserves .types.ts for component companions.

export type League = {
  id: string;
  name: string;
  /** Short name used on tags, e.g. "League". */
  shortName: string;
  logo: string;
  badge?: string;
  context?: string;
};

export type City = {
  id: string;
  name: string;
  image: string;
  badge?: string;
  context?: string;
};

export type Category = {
  id: string;
  name: string;
  /** Phosphor icon name in PascalCase without the Icon suffix, e.g. "Microphone". */
  icon: string;
  /** What is on now: "Draft week". */
  badge?: string;
  /** Second line of the tile page header. */
  context?: string;
};

export type Team = {
  id: string;
  name: string;
  /** Nickname used on tags, e.g. "Hawks". */
  shortName: string;
  leagueId: string;
  cityId?: string;
  /** Round logo; clubs without one show their monogram. */
  logo?: string;
  monogram: string;
  /** Deck / hero artwork. */
  card?: string;
  /** Hero background for the team page. */
  background?: string;
  /** Looping hero video for the team page (T-012); its poster is the first frame. */
  backgroundVideo?: string;
  backgroundPoster?: string;
  about: string;
  achievements: string[];
  followed: boolean;
  /** "N new" badge in Library and on deck cards. */
  newCount?: number;
};

export type Show = {
  id: string;
  title: string;
  teamId?: string;
  leagueId?: string;
  categoryId: string;
  hostIds: string[];
  cover: string;
  description: string;
  /** The full description behind "More" on the show page. */
  descriptionMore?: string;
  /** The team's daily show is listed first on the team page. */
  daily: boolean;
  followed: boolean;
};

export type Host = {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
  showIds: string[];
};

export type Episode = {
  id: string;
  showId: string;
  title: string;
  description: string;
  /** Show notes; without them the page shows the description. */
  notes?: string[];
  /** Formatted duration, e.g. "24 min". */
  duration: string;
  durationSeconds: number;
  /** "Today", "Yesterday", "Nov 28". */
  published: string;
  /** Feed group. */
  group: "today" | "earlier";
  audio: string;
  /** Video episodes carry a clip and its poster. */
  video?: string;
  poster?: string;
  /** Listening progress 0–100, set when started. */
  progress?: number;
  /** Shown instead of the duration once started, e.g. "12 min left". */
  timeLeft?: string;
  /** Content tags for feed filters, e.g. "Trade rumors". */
  tags: string[];
};

export type NewsItem = {
  id: string;
  teamId: string;
  headline: string;
  image?: string;
  /** "1h ago", "Yesterday". */
  time: string;
  group: "today" | "earlier";
  body: string[];
  relatedEpisodeIds: string[];
  tags: string[];
};

export type Short = {
  id: string;
  title: string;
  video: string;
  poster: string;
  source: { kind: "show" | "team"; id: string };
  teamId: string;
  /** "Today", "2d ago". */
  date: string;
  episodeId?: string;
  isNew: boolean;
};

export type UserProfile = {
  name: string;
  initials: string;
  email: string;
};

export type NowPlaying = {
  episodeId: string;
  /** 0–100 */
  progress: number;
  playing: boolean;
};
