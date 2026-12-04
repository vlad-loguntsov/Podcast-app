/** What can be followed, and so unfollowed: decides the artwork's shape (D10)
 *  and what the sheet says will change. */
export type UnfollowKind = "team" | "show" | "host";

/** The object the Unfollow sheet is about, as the page that opened it shows it. */
export type UnfollowTarget = {
  /** Full name: "Harbor City Hawks", not "Hawks". */
  name: string;
  kind: UnfollowKind;
  /** Team crest, show cover or host photo. */
  artwork?: string;
  /** Shown when there is no artwork. */
  monogram?: string;
};

export type UnfollowSheetProps = UnfollowTarget & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The parent unfollows, closes the sheet and shows the toast. */
  onUnfollow?: () => void;
};
