export type FeaturedBannerProps = {
  title: string;
  subtitle: string;
  /** Live context, e.g. "Playoffs". */
  badge: string;
  image: string;
  /** Tapping the banner opens this page. */
  to: string;
  /** Hides Play when the slot has nothing to play. */
  canPlay: boolean;
  playing: boolean;
  onPlay?: () => void;
};
