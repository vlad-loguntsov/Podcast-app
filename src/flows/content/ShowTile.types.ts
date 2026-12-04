/** A show listed on a team or host page, with its Follow handlers attached. */
export type ShowTileData = {
  id: string;
  title: string;
  cover: string;
  /** "Daily · 3 episodes" */
  meta: string;
  description: string;
  following: boolean;
  onFollow: () => void;
  onUnfollowRequest: () => void;
};

export type ShowTileProps = ShowTileData & {
  /** large: the team's daily show (cover, title, description) · row: other shows · square: host page cards. */
  layout: "large" | "row" | "square";
};
