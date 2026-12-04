import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import type { HomeFeedGroup } from "./HomeFeedList.types";
import { HomeNewsSlider } from "./HomeNewsSlider";

/**
 * One feed group (Today or Earlier, T-027): the group's news slider first,
 * then its audio episodes as rows. Rows lead with the show's cover (tap plays)
 * and keep the title to one line (T-035). A part with nothing in it (a tag
 * can leave no news) is left out.
 */
export function HomeFeedSection({
  group,
  label,
}: {
  group: HomeFeedGroup;
  label: string;
}) {
  return (
    <>
      {group.news.length > 0 && (
        <div className="pt-1.5 pb-2.5">
          <HomeNewsSlider news={group.news} label={label} />
        </div>
      )}
      <div className="flex flex-col">
        {group.episodes.map((item) =>
          item.kind === "episode" ? (
            <EpisodeRow
              key={item.id}
              {...item.row}
              leading="cover"
              titleLines={1}
              playing={item.playing}
              longPress={item.longPress}
              onPlay={item.onPlay}
              onMore={item.onMore}
            />
          ) : null,
        )}
      </div>
    </>
  );
}
