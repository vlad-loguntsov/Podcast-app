import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  type EpisodeActionTarget,
  useEpisodeSheet,
} from "@/shared/hooks/useEpisodeActions";
import { useNewsActions } from "@/shared/hooks/useNewsActions";
import type { DeckEpisode } from "@/shared/ui/Deck.types";
import { longPressHandlers } from "@/shared/ui/longPress";
import type { HomeFeedGroup, HomeFeedItem } from "./HomeFeedList.types";
import type { HomeTagItem } from "./HomeTagBar.types";
import type { HomeData, HomeFeedEntry } from "./useHomeScreenData";

type EpisodeEntry = Extract<HomeFeedEntry, { kind: "episode" }>;

/**
 * The Today feed's behaviour: the tag filter (scrolls the feed up under the
 * bar), the update count, Retry after an error, and the episode actions
 * sheet (⋯ or a long press). Playing a row hands the episode to the deck
 * player; the row that is playing (from a row or a deck card) shows Pause
 * and its tap pauses or resumes it (PO 2026-12-03). News cards get ⋯ and a
 * long press too (the news actions sheet); Not interested takes the story
 * out of its slider, with Undo.
 */
export function useHomeFeed(
  data: HomeData,
  player: {
    nowPlaying?: DeckEpisode;
    playing: boolean;
    playEpisode: (episode: DeckEpisode) => void;
    toggle: () => void;
  },
  scrollToFeed: () => void,
) {
  const [activeTag, setActiveTag] = useState("all");
  const [retry, setRetry] = useState<"idle" | "loading" | "recovered">("idle");
  const retryTimer = useRef(0);

  const tagId = data.tags.some((tag) => tag.id === activeTag)
    ? activeTag
    : "all";
  const visible = data.feed.filter(
    (entry) => tagId === "all" || entry.filters.includes(tagId),
  );

  const status: "ready" | "loading" | "error" =
    data.status === "loading" || retry === "loading"
      ? "loading"
      : data.feedStatus === "error" && retry !== "recovered"
        ? "error"
        : "ready";

  const isCurrent = (entry: EpisodeEntry) =>
    player.nowPlaying?.id === entry.deck.id;
  const isPlaying = (entry: HomeFeedEntry) =>
    entry.kind === "episode" && isCurrent(entry) && player.playing;
  const playEntry = (entry: EpisodeEntry) => {
    if (isCurrent(entry)) {
      player.toggle();
      return;
    }
    player.playEpisode(entry.deck);
    toast(`Playing ${entry.row.title}`);
  };

  const actions = useEpisodeSheet<EpisodeActionTarget>({
    onPlay: (target) => {
      const entry = data.feed.find(
        (item): item is EpisodeEntry =>
          item.kind === "episode" && item.row.id === target.id,
      );
      if (entry) playEntry(entry);
    },
  });

  const news = useNewsActions();

  const openActions = (entry: HomeFeedEntry) => {
    if (entry.kind === "episode")
      actions.open({
        id: entry.row.id,
        title: entry.row.title,
        showName: entry.row.showName,
        showId: entry.deck.showId,
        artwork: entry.deck.artwork,
        progress: entry.row.progress,
        queued: entry.row.queued,
        playing: isPlaying(entry),
      });
  };
  const toItem = (entry: HomeFeedEntry): HomeFeedItem => ({
    ...(entry.kind === "episode"
      ? { ...entry, row: actions.currentRow(entry.row) }
      : entry),
    playing: isPlaying(entry),
    longPress: longPressHandlers(() => openActions(entry)),
    onPlay: () => {
      if (entry.kind === "episode") playEntry(entry);
    },
    onMore: () => openActions(entry),
  });

  /** A group's news (for its slider) and its episodes (the list below). */
  const groupOf = (
    entries: HomeFeedEntry[],
    group: HomeFeedEntry["group"],
  ): HomeFeedGroup => {
    const inGroup = entries.filter((entry) => entry.group === group);
    return {
      news: inGroup.flatMap((entry) =>
        entry.kind === "episode" || news.isHidden(entry.news.id)
          ? []
          : [news.itemProps(entry.news)],
      ),
      episodes: inGroup.filter((entry) => entry.kind === "episode").map(toItem),
    };
  };

  const tags: HomeTagItem[] = data.tags.map((tag) => ({
    ...tag,
    active: tag.id === tagId,
    onSelect: () => {
      setActiveTag(tag.id);
      scrollToFeed();
    },
  }));

  useEffect(() => () => window.clearTimeout(retryTimer.current), []);

  return {
    status,
    tags,
    today: groupOf(visible, "today"),
    earlier: groupOf(visible, "earlier"),
    empty: visible.length === 0,
    countLabel: visible.length === 1 ? "1 update" : `${visible.length} updates`,
    retry: () => {
      setRetry("loading");
      window.clearTimeout(retryTimer.current);
      retryTimer.current = window.setTimeout(() => setRetry("recovered"), 1200);
    },
    actions: actions.sheet,
    /** Props for <NewsActionsSheet />. */
    newsActions: news.sheet,
  };
}
