import { ShareFatIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ContentMenuItem } from "./ContentTopBar.types";
import type { ShowTileProps } from "./ShowTile.types";
import { useCompactHeader } from "./useCompactHeader";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useFollows } from "@/shared/hooks/useFollows";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import { useRetry } from "@/flows/_shell/useRetry";
import type { useHostScreenData } from "./useHostScreenData";

type HostData = ReturnType<typeof useHostScreenData>;

/** Host page behaviour: bio More, Follow on the host's shows (no host follow, PD-26). */
export function useHostScreen(data: HostData) {
  useDarkFirst();
  const onBack = useGoBack("/home");
  const onRetry = useRetry();
  const share = useShare();
  const compact = useCompactHeader(240);
  const playback = useMiniPlayback(data.nowPlaying, data.key);

  const follows = useFollows(
    data.key,
    Object.fromEntries(data.shows.map((show) => [show.id, show.following])),
  );
  const [bio, setBio] = useState({ key: data.key, open: false });
  const bioOpen = bio.key === data.key && bio.open;

  const actions = useEpisodeActions(
    data.episodes,
    playback.play,
    playback.isPlaying,
  );

  const shows: ShowTileProps[] = data.shows.map((show) => ({
    ...show,
    layout: "square",
    following: follows.isFollowing(show.id),
    onFollow: () => follows.follow(show.id, show.title),
    onUnfollowRequest: () =>
      follows.requestUnfollow(show.id, {
        name: show.title,
        kind: "show",
        artwork: show.cover,
        monogram: show.title.charAt(0),
      }),
  }));

  const menu: ContentMenuItem[] = [
    {
      label: "Share",
      icon: ShareFatIcon,
      onSelect: () => share(data.host.name),
    },
  ];

  return {
    onBack,
    onRetry,
    compact,
    menu,
    bioOpen,
    onToggleBio: () => setBio({ key: data.key, open: !bioOpen }),
    shows,
    episodes: data.episodes.map(actions.rowProps),
    episodeSheet: actions.sheet,
    unfollow: follows.sheet,
    mini: playback.mini,
  };
}
