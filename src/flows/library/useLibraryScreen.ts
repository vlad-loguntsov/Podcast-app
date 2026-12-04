import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { FollowRowData, FollowRowProps } from "./FollowRow.types";
import type { FollowFilter, FollowSort } from "./FollowingHeader.types";
import { useMiniPlayback } from "@/shared/hooks/useMiniPlayback";
import { useShare } from "@/shared/hooks/useShare";
import { longPressHandlers } from "@/shared/ui/longPress";
import { useRetry } from "@/flows/_shell/useRetry";
import type { useLibraryScreenData } from "./useLibraryScreenData";
import { useLibrarySearch } from "./useLibrarySearch";

type LibraryData = ReturnType<typeof useLibraryScreenData>;

const sortLabels: Record<FollowSort, string> = { recent: "Recent", az: "A–Z" };
const filterEmpty: Record<FollowFilter, string> = {
  all: "",
  team: "You don't follow any teams yet.",
  show: "You don't follow any shows yet.",
};

/**
 * Library behaviour: search over the fan's own library, sort (Recent / A–Z) and chips (All · Teams ·
 * Shows) over the follows, ⋯ or a long press → follow actions (Play latest,
 * Go to, Share) → Unfollow confirm (never one tap, PD-25). Unfollow is simulated locally and resets with the preview state.
 */
export function useLibraryScreen(data: LibraryData) {
  useDarkFirst();
  const navigate = useNavigate();
  const retry = useRetry();
  const playback = useMiniPlayback(data.nowPlaying, data.key);
  const [sort, setSort] = useState<FollowSort>("recent");
  const [filter, setFilter] = useState<FollowFilter>("all");
  const share = useShare();
  // The ids stay after a sheet closes, so it keeps its content while it
  // slides away; `sheet` says which one is open.
  const [state, setState] = useState<{
    key: string;
    unfollowed: string[];
    sheet?: "actions" | "confirm";
    actionsId?: string;
    confirmId?: string;
  }>({ key: data.key, unfollowed: [] });
  const current: typeof state =
    state.key === data.key ? state : { key: data.key, unfollowed: [] };

  const follows: FollowRowData[] = data.follows.filter(
    (follow) => !current.unfollowed.includes(follow.id),
  );
  const visible = follows
    .filter((follow) => filter === "all" || follow.kind === filter)
    .sort((first, second) =>
      sort === "az" ? first.name.localeCompare(second.name) : 0,
    );

  const actionsFollow = data.follows.find(
    (follow) => follow.id === current.actionsId,
  );
  const confirmFollow = data.follows.find(
    (follow) => follow.id === current.confirmId,
  );
  const closeSheet = (open: boolean) => {
    if (!open) setState({ ...current, sheet: undefined });
  };

  const openActions = (follow: FollowRowData) =>
    setState({ ...current, sheet: "actions", actionsId: follow.id });
  const toRow = (follow: FollowRowData): FollowRowProps => ({
    ...follow,
    // A long press opens the same sheet as ⋯ (PO 2026-12-03).
    longPress: longPressHandlers(() => openActions(follow)),
    onMore: () => openActions(follow),
  });
  const latest = actionsFollow
    ? data.latestByFollow[actionsFollow.id]
    : undefined;
  const rows = visible.map(toRow);
  // Search looks through every follow, whatever chip is selected.
  const search = useLibrarySearch(
    data,
    follows.map(toRow),
    playback.play,
    playback.isPlaying,
  );

  return {
    status: data.status,
    retry,
    search,
    pinned: data.pinned,
    hasFollows: follows.length > 0,
    rows,
    filterEmptyText: rows.length === 0 ? filterEmpty[filter] : "",
    header: {
      sort,
      sortLabel: sortLabels[sort],
      onSortChange: (value: string) => setSort(value as FollowSort),
      filter,
      // A single-select ToggleGroup sends "" when the active chip is tapped again: keep it.
      onFilterChange: (value: string) => {
        if (value) setFilter(value as FollowFilter);
      },
    },
    browse: () => void navigate({ to: "/browse" }),
    actions: {
      open: current.sheet === "actions" && Boolean(actionsFollow),
      onOpenChange: closeSheet,
      kind: actionsFollow?.kind ?? "team",
      name: actionsFollow?.name ?? "",
      meta: actionsFollow?.meta ?? "",
      image: actionsFollow?.image,
      monogram: actionsFollow?.monogram ?? "",
      // Plays the follow's newest episode (a team: across its shows) in
      // the mini-player, then the sheet closes.
      onPlayLatest: latest
        ? () => {
            setState({ ...current, sheet: undefined });
            if (!playback.isPlaying(latest.id))
              playback.play(latest.id, latest.mini);
            toast(`Playing ${latest.title}`);
          }
        : undefined,
      onOpen: () => {
        if (actionsFollow) void navigate({ to: actionsFollow.to });
      },
      onShare: () => {
        if (!actionsFollow) return;
        setState({ ...current, sheet: undefined });
        share(actionsFollow.name, actionsFollow.to);
      },
      onUnfollow: () =>
        setState({
          ...current,
          sheet: "confirm",
          confirmId: current.actionsId,
        }),
    },
    /** Props for <UnfollowSheet />: full name, kind and artwork of the follow. */
    unfollow: {
      open: current.sheet === "confirm" && Boolean(confirmFollow),
      name: confirmFollow?.name ?? "",
      kind: confirmFollow?.kind ?? ("team" as const),
      artwork: confirmFollow?.image,
      monogram: confirmFollow?.monogram,
      onOpenChange: closeSheet,
      onUnfollow: () => {
        if (!confirmFollow || current.sheet !== "confirm") return;
        setState({
          ...current,
          sheet: undefined,
          unfollowed: [...current.unfollowed, confirmFollow.id],
        });
        toast(`Unfollowed ${confirmFollow.name}`);
      },
    },
    mini: playback.mini,
  };
}
