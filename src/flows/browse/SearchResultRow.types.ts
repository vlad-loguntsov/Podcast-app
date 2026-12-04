export type SearchKind = "team" | "show" | "episode" | "host" | "city";

/** One search match. */
export type SearchResultItem = {
  id: string;
  kind: SearchKind;
  title: string;
  /** Type label + context: "Show · Hawks". */
  label: string;
  image?: string;
  monogram: string;
  to: string;
  /** Called when the fan opens the result (adds it to Recent searches). */
  onOpen?: () => void;
};
