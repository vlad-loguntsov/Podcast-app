import {
  ShareFatIcon,
  MinusCircleIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ContentMenuItem } from "./ContentTopBar.types";
import { useCompactHeader } from "./useCompactHeader";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useFollows } from "@/shared/hooks/useFollows";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import { useRetry } from "@/flows/_shell/useRetry";
import type { useShowScreenData } from "./useShowScreenData";

type ShowData = ReturnType<typeof useShowScreenData>;

/** Show page behaviour: Play latest, Follow, description, episode sort, ⋯ menu. */
export function useShowScreen(data: ShowData) {
  useDarkFirst();
  const navigate = useNavigate();
  const onBack = useGoBack("/home");
  const onRetry = useRetry();
  const share = useShare();
  const compact = useCompactHeader(330);
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const { show } = data;

  const follows = useFollows(data.key, { [show.id]: data.following });
  const following = follows.isFollowing(show.id);
  const onFollow = () => follows.follow(show.id, show.title);
  const onUnfollowRequest = () =>
    follows.requestUnfollow(show.id, {
      name: show.title,
      kind: "show",
      artwork: show.cover,
      monogram: show.title.charAt(0),
    });

  const [view, setView] = useState({
    key: data.key,
    descriptionOpen: false,
    oldestFirst: false,
  });
  const current =
    view.key === data.key
      ? view
      : { key: data.key, descriptionOpen: false, oldestFirst: false };

  const actions = useEpisodeActions(
    data.episodes,
    playback.play,
    playback.isPlaying,
  );
  const ordered = current.oldestFirst
    ? [...data.episodes].reverse()
    : data.episodes;
  const latest = data.episodes[0];
  const latestStarted = latest ? actions.isStarted(latest) : false;

  const menu: ContentMenuItem[] = [
    ...(show.teamId
      ? [
          {
            label: `Go to ${show.teamName}`,
            icon: ArrowRightIcon,
            onSelect: () => void navigate({ to: `/teams/${show.teamId}` }),
          },
        ]
      : []),
    {
      label: "Share",
      icon: ShareFatIcon,
      onSelect: () => share(show.title),
    },
    ...(following
      ? [
          {
            label: "Unfollow",
            icon: MinusCircleIcon,
            destructive: true,
            onSelect: onUnfollowRequest,
          },
        ]
      : []),
  ];

  return {
    onBack,
    onRetry,
    compact,
    menu,
    following,
    onFollow,
    onUnfollowRequest,
    descriptionOpen: current.descriptionOpen,
    onToggleDescription: () =>
      setView({ ...current, descriptionOpen: !current.descriptionOpen }),
    latestPlaying: latest ? playback.isPlaying(latest.row.id) : false,
    playLatestLabel:
      latest && (latestStarted || playback.current.id === latest.row.id)
        ? "Resume"
        : "Play latest",
    onPlayLatest: () => {
      if (latest)
        playback.play(latest.row.id, latest.mini, latest.row.progress);
    },
    sortLabel: current.oldestFirst ? "Oldest" : "Newest",
    onToggleSort: () =>
      setView({ ...current, oldestFirst: !current.oldestFirst }),
    episodes: ordered.map(actions.rowProps),
    episodeSheet: actions.sheet,
    unfollow: follows.sheet,
    mini: playback.mini,
  };
}
