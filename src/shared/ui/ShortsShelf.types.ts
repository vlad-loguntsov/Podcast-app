/** One vertical short preview on a shelf (PD-19). */
export type ShortsShelfItem = {
  id: string;
  /** The short's own clip name, not the episode title. */
  title: string;
  poster: string;
  /** Not watched yet and published under 48 h ago (PD-19). */
  isNew: boolean;
};

export type ShortsShelfProps = {
  /** Last 7 days, newest first, up to 10. An empty list hides the shelf. */
  shorts: ShortsShelfItem[];
  /** Section title; defaults to "Shorts". */
  title?: string;
  /** "See all" target, usually /shorts. Leave it out to hide the link. */
  seeAllTo?: string;
};
