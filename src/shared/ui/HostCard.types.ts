export type HostCardData = {
  id: string;
  name: string;
  /** e.g. "Host, Hawks Daily" or "Analyst". */
  role: string;
  photo: string;
};

export type HostCardProps = HostCardData & {
  /** large: team page, up to 3 in a row · compact: round photo for show pages and rails. */
  size?: "large" | "compact";
};
