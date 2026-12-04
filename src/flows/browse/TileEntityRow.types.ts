/** A show or team on a tile page: opens its page, Follow at the right end. */
export type TileEntityRowProps = {
  id: string;
  title: string;
  /** "Hawks · Daily" or "Coastal Pro League". */
  meta: string;
  image?: string;
  monogram: string;
  /** Decides the picture's shape (D10). */
  kind: "team" | "show";
  to: string;
  following: boolean;
  onFollow: () => void;
  onUnfollowRequest: () => void;
};
