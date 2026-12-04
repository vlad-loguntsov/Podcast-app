export type FollowButtonProps = {
  /** full: full-width under a title · icon: compact "+" next to a title · pill: small, on a meta line. */
  variant?: "full" | "icon" | "pill";
  following: boolean;
  /** What is followed, for the accessible label ("Follow Hawks Daily"). */
  name: string;
  /** Not following → follow. The parent shows the "Followed" toast. */
  onFollow?: () => void;
  /** Following → the parent opens the Unfollow sheet. */
  onUnfollowRequest?: () => void;
};
