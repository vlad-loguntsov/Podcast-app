// Shorts viewer mocks (T-013). Feeds are lists of catalog short ids; the
// data hook maps them to what the viewer shows. Fictional data only.

export type ShortsFeedId = "following" | "for-you";

export type ShortsMock = {
  /** "loading" shows the dark skeleton; everything else renders the viewer. */
  status: "ready" | "loading";
  /** The feed the viewer opens on. */
  startFeed: ShortsFeedId;
  /** New shorts from followed sources (PD-9, PD-19), newest first. */
  following: string[];
  /** Recommended shorts after Following runs out. */
  forYou: string[];
  /** False when the user follows nothing: Follow "+" everywhere, note on For you. */
  hasFollows: boolean;
  /** Shorts whose video fails to play (error state). */
  failedIds: string[];
};

const following = ["s01", "s02", "s03"];
const forYou = ["s04", "s05", "s06", "s07"];

export type ShortsVariant =
  | "default"
  | "for-you"
  | "caught-up"
  | "empty"
  | "error"
  | "loading";

export const shortsMocks: Record<ShortsVariant, ShortsMock> = {
  default: {
    status: "ready",
    startFeed: "following",
    following,
    forYou,
    hasFollows: true,
    failedIds: [],
  },
  "for-you": {
    status: "ready",
    startFeed: "for-you",
    following,
    forYou,
    hasFollows: true,
    failedIds: [],
  },
  "caught-up": {
    status: "ready",
    startFeed: "following",
    following: [],
    forYou,
    hasFollows: true,
    failedIds: [],
  },
  empty: {
    status: "ready",
    startFeed: "for-you",
    following: [],
    forYou: [...following, ...forYou],
    hasFollows: false,
    failedIds: [],
  },
  error: {
    status: "ready",
    startFeed: "following",
    following,
    forYou,
    hasFollows: true,
    failedIds: ["s01"],
  },
  loading: {
    status: "loading",
    startFeed: "following",
    following: [],
    forYou: [],
    hasFollows: true,
    failedIds: [],
  },
};
