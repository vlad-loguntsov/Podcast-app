import type { EpisodeRowProps } from "@/shared/ui/EpisodeRow.types";
import type { FollowRowProps } from "./FollowRow.types";

export type LibrarySearchResultsProps = {
  follows: FollowRowProps[];
  continueRows: EpisodeRowProps[];
  historyRows: EpisodeRowProps[];
  noResults: boolean;
  noResultsTitle: string;
};
