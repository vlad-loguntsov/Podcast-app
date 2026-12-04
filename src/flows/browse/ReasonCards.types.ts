/** A large "Because you follow" / "Start with a team" card (E3-14). */
export type ReasonCardItem = {
  id: string;
  kind: "show" | "team";
  title: string;
  image?: string;
  /** Team crest, for the Unfollow sheet (teams only). */
  logo?: string;
  monogram: string;
  /** The personal explanation: "Rival · playing the Hawks on Sunday". */
  reason: string;
  to: string;
  following: boolean;
  onFollow: () => void;
  onUnfollowRequest: () => void;
};

export type ReasonCardsProps = {
  title: string;
  cards: ReasonCardItem[];
};
