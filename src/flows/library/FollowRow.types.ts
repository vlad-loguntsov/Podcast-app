import type { LongPressHandlers } from "@/shared/ui/longPress";

export type FollowRowData = {
  id: string;
  kind: "team" | "show";
  name: string;
  /** "Team · Coastal Pro League", "Show · Hawks". */
  meta: string;
  /** Team crest (round) or show cover (square). */
  image?: string;
  /** Shown when there is no image. */
  monogram: string;
  /** "3 new" (tone new) or a context like "Playoffs"; sits right after the name. */
  badge?: { label: string; tone: "new" | "context" };
  /** /teams/:id or /shows/:id. */
  to: string;
};

export type FollowRowProps = FollowRowData & {
  /**
   * Long press handlers (`longPressHandlers(onMore)` from longPress.ts): a
   * long press opens the follow actions sheet, the same as ⋯ (PO 2026-12-03).
   */
  longPress?: LongPressHandlers;
  /** Opens the follow actions sheet; the parent owns it. */
  onMore: () => void;
};
