import { useEffect, useState } from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { TileEntityRowProps } from "./TileEntityRow.types";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useFollows } from "@/shared/hooks/useFollows";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useRetry } from "@/flows/_shell/useRetry";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import type { UnfollowTarget } from "@/shared/ui/UnfollowSheet.types";
import type { useTileScreenData } from "./useTileScreenData";

type TileData = ReturnType<typeof useTileScreenData>;

/** Tile page behaviour: Back, Follow on show and team rows, episode rows, retry. */
export function useTileScreen(data: TileData) {
  useDarkFirst();
  const onBack = useGoBack("/browse");
  const onRetry = useRetry();
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const follows = useFollows(
    data.key,
    Object.fromEntries([
      ...data.shows.map((show) => [`show:${show.id}`, show.following]),
      ...data.teams.map((team) => [`team:${team.id}`, team.following]),
    ]),
  );
  const episodes = useEpisodeActions(
    data.episodes,
    playback.play,
    playback.isPlaying,
  );

  const followProps = (key: string, target: UnfollowTarget) => ({
    following: follows.isFollowing(key),
    onFollow: () => follows.follow(key, target.name),
    onUnfollowRequest: () => follows.requestUnfollow(key, target),
  });

  const shows: TileEntityRowProps[] = data.shows.map((show) => ({
    id: show.id,
    title: show.title,
    meta: show.meta,
    image: show.cover,
    monogram: show.title.charAt(0),
    kind: "show",
    to: `/shows/${show.id}`,
    ...followProps(`show:${show.id}`, {
      name: show.title,
      kind: "show",
      artwork: show.cover,
      monogram: show.title.charAt(0),
    }),
  }));

  const teams: TileEntityRowProps[] = data.teams.map((team) => ({
    id: team.id,
    title: team.name,
    meta: team.meta,
    image: team.logo,
    monogram: team.monogram,
    kind: "team",
    to: `/teams/${team.id}`,
    ...followProps(`team:${team.id}`, {
      name: team.name,
      kind: "team",
      artwork: team.logo,
      monogram: team.monogram,
    }),
  }));

  // Once the tile header scrolls under the status bar, a blur strip keeps
  // the clock readable (D17, D19).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return {
    scrolled,
    onBack,
    onRetry,
    shows,
    teams,
    episodes: data.episodes.map(episodes.rowProps),
    episodeSheet: episodes.sheet,
    unfollow: follows.sheet,
    mini: playback.mini,
  };
}
