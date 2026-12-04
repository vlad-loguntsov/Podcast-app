export type FollowSort = "recent" | "az";
export type FollowFilter = "all" | "team" | "show";

export type FollowingHeaderProps = {
  sort: FollowSort;
  /** "Recent" or "A–Z": the trigger shows the current order. */
  sortLabel: string;
  onSortChange: (value: string) => void;
  filter: FollowFilter;
  onFilterChange: (value: string) => void;
  /** Sort and chips only make sense when there is something to sort. */
  controls: boolean;
};
