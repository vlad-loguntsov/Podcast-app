import { ErrorState } from "@/shared/ui/ErrorState";
import { FeedSkeleton } from "@/shared/ui/FeedSkeleton";
import { Text } from "@/shared/ui/typography";
import type { HomeFeedListProps } from "./HomeFeedList.types";
import { HomeFeedSection } from "./HomeFeedSection";
import { RowTitle } from "@/shared/ui/RowTitle";

/**
 * The Today feed (T-027): Today's news slider, then Today's audio episodes;
 * a centred "Earlier" label with clear space around it and no rules
 * (T-035); Earlier's news slider, then its episodes.
 */
export function HomeFeedList({
  status,
  today,
  earlier,
  empty,
  onRetry,
}: HomeFeedListProps) {
  return (
    <div className="min-h-(--list-min) px-4">
      {status === "loading" && <FeedSkeleton withCard />}
      {status === "error" && (
        <ErrorState
          title="Couldn't load your feed"
          description="Check your connection and try again."
          onRetry={onRetry}
        />
      )}
      {status === "ready" && empty && (
        <Text
          variant="muted"
          className="py-10 text-center text-subtle-foreground"
        >
          Nothing new here today
        </Text>
      )}
      {status === "ready" && (
        <HomeFeedSection group={today} label="Today's news" />
      )}
      {status === "ready" &&
        (earlier.news.length > 0 || earlier.episodes.length > 0) && (
          <>
            <RowTitle tone="utility" className="mt-14 mb-5 text-center">
              Earlier
            </RowTitle>
            <HomeFeedSection group={earlier} label="Earlier news" />
          </>
        )}
    </div>
  );
}
