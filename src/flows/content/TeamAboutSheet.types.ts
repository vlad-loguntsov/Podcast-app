/** One fact tile in the team About sheet, e.g. Founded 1961. */
export type TeamAboutFact = { label: string; value: string };

/** An in-app link in the team About sheet: the daily show, the league, the city. */
export type TeamAboutLink = {
  id: string;
  label: string;
  /** What the link is: "Daily show", "League", "City". */
  meta: string;
  image?: string;
  /** Round for leagues and cities, square (7px) for shows (D10). */
  round: boolean;
  to: string;
};

export type TeamAboutSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Full team name, the sheet title. */
  name: string;
  /** League · City */
  meta: string;
  logo?: string;
  monogram: string;
  /** Hero poster, faded behind the header. */
  backdrop?: string;
  /** About text after the founding line. */
  story: string;
  facts: TeamAboutFact[];
  achievements: string[];
  links: TeamAboutLink[];
  following: boolean;
  /** Footer Follow, shown only while not following. Follows and keeps the sheet open. */
  onFollow: () => void;
  /** Opens the phone's share sheet. */
  onShare: () => void;
  /** Shown only while following: closes this sheet and opens the Unfollow confirm. */
  onUnfollow: () => void;
};
