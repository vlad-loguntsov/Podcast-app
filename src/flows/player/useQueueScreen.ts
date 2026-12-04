import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { QueueData, QueueItem } from "./playerTypes";
import { useGoBack } from "@/shared/hooks/useGoBack";
import { longPressHandlers } from "@/shared/ui/longPress";
import {
  type EpisodeActionTarget,
  type EpisodeQueueChange,
  useEpisodeSheet,
} from "@/shared/hooks/useEpisodeActions";

type QueueKind = "history" | "current" | "upcoming";

/**
 * Queue behaviour: opens scrolled to the current item, "Jump to current"
 * when it is out of view, row tap plays, ⋯ opens the episode actions.
 * Play next, Add to queue and Remove from queue (with Undo) reorder the
 * upcoming list for the session (PD-27).
 */
export function useQueueScreen(data: QueueData) {
  useDarkFirst();
  const navigate = useNavigate();
  const currentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [retried, setRetried] = useState(false);
  const [jump, setJump] = useState<"up" | "down" | null>(null);
  const [order, setOrder] = useState({
    source: data.upcoming,
    ids: data.upcoming.map((item) => item.id),
  });
  const removedAt = useRef<Record<string, number>>({});
  const status = retried && data.status === "error" ? "ready" : data.status;

  useEffect(() => {
    const row = currentRef.current;
    if (!row) return;
    row.scrollIntoView({ block: "center" });
    // Chrome above the page hides the row too: the DevBar while designing
    // plus the sticky header with its status-bar area (--safe-top).
    const chrome =
      (parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--devbar-height",
        ),
      ) || 0) + (headerRef.current?.offsetHeight ?? 56);
    const observer = new IntersectionObserver(
      ([entry]) =>
        setJump(
          entry.isIntersecting
            ? null
            : entry.boundingClientRect.top < chrome
              ? "up"
              : "down",
        ),
      { rootMargin: `-${chrome}px 0px 0px 0px` },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, [status]);

  const leave = useGoBack("/player");
  const play = (item: QueueItem) => {
    toast(`Playing ${item.title}`);
    navigate({ to: "/player", state: { playEpisodeId: item.id } });
  };
  const openPlayer = () => navigate({ to: "/player" });
  const jumpToCurrent = () =>
    currentRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  const retry = () => setRetried(true);
  const playWave = () => {
    toast("Playing your wave");
    navigate({ to: "/player" });
  };

  const upcomingIds =
    order.source === data.upcoming
      ? order.ids
      : data.upcoming.map((item) => item.id);
  const allItems = [
    ...data.history,
    ...(data.current ? [data.current] : []),
    ...data.upcoming,
  ];
  const itemById = (id: string) => allItems.find((item) => item.id === id);
  const upcoming = upcomingIds.flatMap((id) => {
    const item = itemById(id);
    return item ? [item] : [];
  });

  const reorder = (target: EpisodeActionTarget, change: EpisodeQueueChange) => {
    const rest = upcomingIds.filter((id) => id !== target.id);
    const at = removedAt.current[target.id] ?? rest.length;
    if (change === "remove")
      removedAt.current[target.id] = upcomingIds.indexOf(target.id);
    const ids =
      change === "next"
        ? [target.id, ...rest]
        : change === "end"
          ? [...rest, target.id]
          : change === "restore"
            ? [...rest.slice(0, at), target.id, ...rest.slice(at)]
            : rest;
    setOrder({ source: data.upcoming, ids });
  };
  const actions = useEpisodeSheet<EpisodeActionTarget>({
    onPlay: (target) => {
      const item = itemById(target.id);
      if (item) play(item);
    },
    onQueueChange: reorder,
  });

  const openActions = (item: QueueItem) =>
    actions.open({
      id: item.id,
      title: item.title,
      showName: item.showName,
      showId: item.showId,
      artwork: item.artwork,
      progress: item.progress,
      queued: upcomingIds.includes(item.id),
    });
  const toRow = (item: QueueItem, kind: QueueKind) => ({
    ...item,
    kind,
    onSelect: kind === "current" ? openPlayer : () => play(item),
    // A long press opens the same sheet as ⋯ (PO 2026-12-03).
    longPress: longPressHandlers(() => openActions(item)),
    onMore: () => openActions(item),
  });

  return {
    currentRef,
    headerRef,
    status,
    empty: status === "empty" || !data.current,
    subtitle: `Playing from ${data.mixName}`,
    history: data.history.map((item) => toRow(item, "history")),
    current: data.current && toRow(data.current, "current"),
    upcoming: upcoming.map((item) => toRow(item, "upcoming")),
    hasHistory: data.history.length > 0,
    hasUpcoming: upcoming.length > 0,
    jumpVisible: jump !== null,
    jumpUp: jump === "up",
    jumpToCurrent,
    leave,
    retry,
    playWave,
    actionsSheet: actions.sheet,
  };
}
