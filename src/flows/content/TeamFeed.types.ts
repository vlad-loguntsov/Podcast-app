import type { Icon } from "@phosphor-icons/react";
import type { EpisodeRowProps } from "@/shared/ui/EpisodeRow.types";
import type { NewsItemProps } from "@/shared/ui/NewsCard.types";

/** One item of the team feed, ready to render with the shared cards (PD-21). */
export type TeamFeedRow =
  | { kind: "episode"; id: string; episode: EpisodeRowProps }
  | { kind: "news-card" | "news-row"; id: string; news: NewsItemProps };

export type TeamFeedChip = {
  name: string;
  icon?: Icon;
  active: boolean;
  onSelect: () => void;
};

export type TeamFeedProps = {
  /** "All" first, then this team's event tags. */
  chips: TeamFeedChip[];
  today: TeamFeedRow[];
  earlier: TeamFeedRow[];
};
