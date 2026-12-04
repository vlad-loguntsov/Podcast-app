import { InfoIcon, ShareFatIcon, MinusCircleIcon } from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { type MouseEvent, useState } from "react";
import { expandCardToPlayer } from "@/shared/ui/miniPlayerMorph";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ContentMenuItem } from "./ContentTopBar.types";
import type { ShowTileProps } from "./ShowTile.types";
import type { TeamFeedChip, TeamFeedRow } from "./TeamFeed.types";
import { useCompactHeader } from "./useCompactHeader";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useEpisodeActions } from "@/shared/hooks/useEpisodeActions";
import { useFollows } from "@/shared/hooks/useFollows";
import { useNewsActions } from "@/shared/hooks/useNewsActions";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { useShare } from "@/shared/hooks/useShare";
import { useRetry } from "@/flows/_shell/useRetry";
import type { useTeamScreenData } from "./useTeamScreenData";

type TeamData = ReturnType<typeof useTeamScreenData>;
type FeedItem = TeamData["feed"]["today"][number];

/** Team page behaviour: Follow hybrid, mix playback, About, feed tags, ⋯ menu. */
export function useTeamScreen(data: TeamData) {
  useDarkFirst();
  const onBack = useGoBack("/home");
  const onRetry = useRetry();
  const share = useShare();
  const compact = useCompactHeader(360);
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const navigate = useNavigate();
  const { team, mix } = data;

  const follows = useFollows(data.key, {
    [team.id]: data.following,
    ...Object.fromEntries(data.shows.map((show) => [show.id, show.following])),
  });
  const following = follows.isFollowing(team.id);
  const onFollow = () => follows.follow(team.id, team.shortName);
  const onUnfollowRequest = () =>
    follows.requestUnfollow(team.id, {
      name: team.name,
      kind: "team",
      artwork: team.logo,
      monogram: team.monogram,
    });

  const [aboutOpen, setAboutOpen] = useState(false);
  const [filter, setFilter] = useState({ key: data.key, tag: "All" });
  const activeTag = filter.key === data.key ? filter.tag : "All";

  const feedItems = [...data.feed.today, ...data.feed.earlier];
  const episodeEntries = feedItems.flatMap((item) =>
    item.kind === "episode" ? [item.episode] : [],
  );
  const actions = useEpisodeActions(
    episodeEntries,
    playback.play,
    playback.isPlaying,
  );

  const news = useNewsActions(data.key, team.id);

  const toRow = (item: FeedItem): TeamFeedRow =>
    item.kind === "episode"
      ? {
          kind: "episode",
          id: item.id,
          episode: actions.rowProps(item.episode),
        }
      : { kind: item.kind, id: item.id, news: news.itemProps(item.news) };
  const visible = (items: FeedItem[]) =>
    items
      .filter((item) => activeTag === "All" || item.tags.includes(activeTag))
      .filter((item) => item.kind === "episode" || !news.isHidden(item.news.id))
      .map(toRow);

  const chips: TeamFeedChip[] = [
    { name: "All", icon: undefined },
    ...data.feedTags,
  ].map((tag) => ({
    name: tag.name,
    icon: tag.icon,
    active: tag.name === activeTag,
    onSelect: () => setFilter({ key: data.key, tag: tag.name }),
  }));

  const shows: ShowTileProps[] = data.shows.map((show, i) => ({
    ...show,
    layout: i === 0 && show.daily ? "large" : "row",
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
      label: `About ${team.shortName}`,
      icon: InfoIcon,
      onSelect: () => setAboutOpen(true),
    },
    {
      label: "Share",
      icon: ShareFatIcon,
      onSelect: () => share(team.name),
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

  const mixActive = playback.current.id === mix.id;
  const mixMinutesLeft = Math.max(
    1,
    Math.ceil(
      mix.minutes * (1 - (mixActive ? playback.current.progress : 0) / 100),
    ),
  );

  const mixPlaying = playback.isPlaying(mix.id);
  /**
   * Mix plate tap (T-036): the mix starts (or keeps playing) and the full
   * player opens with it, morphing out of the plate like the mini-player.
   */
  const openMix = (event: MouseEvent<HTMLElement>) => {
    if (!mixPlaying)
      playback.play(
        mix.id,
        mix.mini,
        mixActive ? playback.current.progress : 0,
      );
    const card =
      event.currentTarget.closest<HTMLElement>("[data-morph-card]") ??
      event.currentTarget;
    expandCardToPlayer(card, () =>
      navigate({ to: "/player", state: { playMixTeamId: team.id } }),
    );
  };
  /** The plate's round button: Pause pauses in place, Play opens the player. */
  const onMixButton = (event: MouseEvent<HTMLElement>) =>
    mixPlaying ? playback.toggle() : openMix(event);

  return {
    onBack,
    onRetry,
    compact,
    menu,
    following,
    onFollow,
    onUnfollowRequest,
    about: {
      open: aboutOpen,
      onOpenChange: setAboutOpen,
      onMore: () => setAboutOpen(true),
      onShare: () => share(team.name),
      onUnfollow: () => {
        setAboutOpen(false);
        onUnfollowRequest();
      },
    },
    mixPlate: {
      active: mixActive,
      playing: mixPlaying,
      progress: mixActive ? playback.current.progress : 0,
      timeLeft: `${mixMinutesLeft} min left`,
      onOpen: openMix,
      onPlay: onMixButton,
    },
    shows,
    chips,
    today: visible(data.feed.today),
    earlier: visible(data.feed.earlier),
    episodeSheet: actions.sheet,
    newsSheet: news.sheet,
    unfollow: follows.sheet,
    mini: {
      ...playback.mini,
      // While the mix is loaded, the mini-player opens the player with it.
      openState: mixActive ? { playMixTeamId: team.id } : undefined,
    },
  };
}
