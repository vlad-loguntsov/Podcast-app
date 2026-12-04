export type FollowActionsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kind: "team" | "show";
  name: string;
  meta: string;
  image?: string;
  monogram: string;
  /**
   * Plays the follow's newest episode (for a team, the newest across its
   * shows) in the mini-player and closes the sheet. Without it (nothing to
   * play) the row is left out.
   */
  onPlayLatest?: () => void;
  /** Goes to the team or show page. */
  onOpen: () => void;
  /** Opens the phone's share sheet with the page link, closes this sheet. */
  onShare: () => void;
  /** Closes this sheet and opens the Unfollow confirm. */
  onUnfollow: () => void;
};
