import type { LongPressHandlers } from "@/shared/ui/longPress";
import type { NewsItemProps } from "@/shared/ui/NewsCard.types";
import type { HomeFeedEntry } from "./useHomeScreenData";

/** A feed entry with its row handlers from the screen hook. */
export type HomeFeedItem = HomeFeedEntry & {
  /** Playing now: the row shows Pause (PO 2026-12-03). */
  playing: boolean;
  /** A long press opens the actions sheet, the same as ⋯. */
  longPress: LongPressHandlers;
  onPlay: () => void;
  onMore: () => void;
};

/** One feed group (Today or Earlier): its news slider, then its episodes. */
export type HomeFeedGroup = {
  /** News with ⋯ and long press (PO 2026-12-03). */
  news: NewsItemProps[];
  episodes: HomeFeedItem[];
};

export type HomeFeedListProps = {
  status: "ready" | "loading" | "error";
  today: HomeFeedGroup;
  earlier: HomeFeedGroup;
  /** Shown when a tag leaves nothing. */
  empty: boolean;
  onRetry: () => void;
};
