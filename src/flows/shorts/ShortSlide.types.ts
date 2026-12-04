import type { TeamTagData } from "@/shared/ui/TeamTag.types";

/** The two feeds of the viewer. */
export type ShortsFeedId = "following" | "for-you";

/** Where a short came from (PD-27: a show or a team). */
export type ShortSource = {
  kind: "show" | "team";
  id: string;
  name: string;
  avatar?: string;
  /** Monogram when there is no avatar image. */
  monogram: string;
  /** Source page: /shows/:id or /teams/:id. */
  to: string;
  /** Team tag under a show's name; teams show their league instead. */
  tag?: TeamTagData;
  /** Line under a team's name, e.g. the league. */
  subtitle?: string;
  following: boolean;
};

/**
 * The funnel row (E4-3, PD-27 fallback): related episode first, else the
 * show, else the team.
 */
export type ShortFunnel =
  | { kind: "episode"; title: string; time: string; to: string }
  | { kind: "show" | "team"; label: string; to: string };

export type ShortView = {
  id: string;
  title: string;
  date: string;
  video: string;
  poster: string;
  source: ShortSource;
  funnel: ShortFunnel;
  /** The video can't play (error state). */
  failed: boolean;
};

export type ShortSlideProps = {
  short: ShortView;
  /** The slide fills the viewer now: only this one plays. */
  active: boolean;
  muted: boolean;
  paused: boolean;
  /** Bumps when playback resumes: the Play mark flashes once. */
  flashKey: number;
  onTogglePause: () => void;
  onFollow: (source: ShortSource) => void;
  onUnfollowRequest: (source: ShortSource) => void;
  onNext: () => void;
};
