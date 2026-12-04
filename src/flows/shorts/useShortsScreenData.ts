import { useParams } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  episodeById,
  leagueById,
  shortById,
  showById,
  teamById,
  toTeamTag,
} from "@/flows/_mocks/catalog";
import type { Short } from "@/flows/_mocks/catalogTypes";
import { shortsMocks, type ShortsVariant } from "@/flows/_mocks/shorts";
import type {
  ShortFunnel,
  ShortSource,
  ShortView,
  ShortsFeedId,
} from "./ShortSlide.types";

const toSource = (short: Short, hasFollows: boolean): ShortSource => {
  if (short.source.kind === "show") {
    const show = showById(short.source.id);
    const team = show?.teamId ? teamById(show.teamId) : undefined;
    return {
      kind: "show",
      id: short.source.id,
      name: show?.title ?? "",
      avatar: show?.cover,
      monogram: (show?.title ?? "?").slice(0, 1),
      to: `/shows/${short.source.id}`,
      tag: team ? toTeamTag(team) : undefined,
      following: hasFollows && Boolean(show?.followed),
    };
  }
  const team = teamById(short.source.id);
  return {
    kind: "team",
    id: short.source.id,
    name: team?.name ?? "",
    avatar: team?.logo,
    monogram: team?.monogram ?? "?",
    to: `/teams/${short.source.id}`,
    subtitle: team ? leagueById(team.leagueId)?.name : undefined,
    following: hasFollows && Boolean(team?.followed),
  };
};

const toFunnel = (short: Short): ShortFunnel => {
  const episode = short.episodeId ? episodeById(short.episodeId) : undefined;
  if (episode)
    return {
      kind: "episode",
      title: episode.title,
      time: episode.duration,
      to: `/episodes/${episode.id}`,
    };
  if (short.source.kind === "show") {
    const show = showById(short.source.id);
    return {
      kind: "show",
      label: `From ${show?.title ?? "the show"}`,
      to: `/shows/${short.source.id}`,
    };
  }
  const team = teamById(short.teamId);
  return {
    kind: "team",
    label: `More on ${team?.shortName ?? "the team"}`,
    to: `/teams/${short.teamId}`,
  };
};

/** /shorts/:id: the opened short first, then more from its source, then the rest. */
const startAt = (ids: string[], startId: string | undefined) => {
  const start = startId ? shortById(startId) : undefined;
  if (!start) return ids;
  const sameSource = (id: string) => {
    const short = shortById(id);
    return (
      short?.source.kind === start.source.kind &&
      short.source.id === start.source.id
    );
  };
  const rest = ids.filter((id) => id !== start.id);
  return [
    start.id,
    ...rest.filter(sameSource),
    ...rest.filter((id) => !sameSource(id)),
  ];
};

export function useShortsScreenData() {
  const variant = usePreviewVariant() as ShortsVariant;
  const mock = shortsMocks[variant] ?? shortsMocks.default;
  const { id } = useParams({ strict: false }) as { id?: string };

  const toView = (shortId: string): ShortView[] => {
    const short = shortById(shortId);
    if (!short) return [];
    return [
      {
        id: short.id,
        title: short.title,
        date: short.date,
        video: short.video,
        poster: short.poster,
        source: toSource(short, mock.hasFollows),
        funnel: toFunnel(short),
        failed: mock.failedIds.includes(short.id),
      },
    ];
  };

  // A short opened by id belongs to Following when the user follows anyone.
  const openedById = Boolean(id && shortById(id));
  const followingIds =
    openedById && mock.hasFollows
      ? startAt(mock.following, id)
      : mock.following;
  const forYouIds =
    openedById && !mock.hasFollows ? startAt(mock.forYou, id) : mock.forYou;

  const startFeed: ShortsFeedId =
    openedById && mock.hasFollows ? "following" : mock.startFeed;

  return {
    loading: mock.status === "loading",
    startFeed,
    hasFollows: mock.hasFollows,
    feeds: {
      following: followingIds.flatMap(toView),
      "for-you": forYouIds.flatMap(toView),
    } satisfies Record<ShortsFeedId, ShortView[]>,
  };
}
