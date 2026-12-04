export type TopShowItem = {
  id: string;
  rank: number;
  title: string;
  cover: string;
  /** "Hawks · Daily" */
  meta: string;
  /** Movement since last week. */
  movement: "up" | "down" | "same";
};
