import {
  ArrowCounterClockwiseIcon,
  CheckCircleIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { useRef, useState, type PointerEvent, type UIEvent } from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { ShortSource, ShortView, ShortsFeedId } from "./ShortSlide.types";
import type { useShortsScreenData } from "./useShortsScreenData";

type ShortsData = ReturnType<typeof useShortsScreenData>;

/** Toasts go to the top here: the island covers the usual bottom spot. */
const TOAST = { position: "top-center" } as const;

/** A horizontal drag longer than this (px) switches the feed. */
const SWIPE_DISTANCE = 60;

const sourceKey = (source: ShortSource) => `${source.kind}:${source.id}`;

/**
 * Viewer behaviour: which feed, which short is on screen, pause, mute (starts
 * muted, kept while in the viewer), follow, ⋯ sheet, horizontal swipe.
 */
export function useShortsScreen(data: ShortsData) {
  useDarkFirst();
  const navigate = useNavigate();

  // Reset when the DevBar state (or the opened short) changes the data.
  const signature = [
    data.startFeed,
    ...data.feeds.following.map((short) => short.id),
    "|",
    ...data.feeds["for-you"].map((short) => short.id),
    ...data.feeds.following
      .filter((short) => short.failed)
      .map((short) => short.id),
  ].join(",");
  const [seenSignature, setSeenSignature] = useState(signature);
  const [feed, setFeed] = useState<ShortsFeedId>(data.startFeed);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [muted, setMuted] = useState(true);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [followOverrides, setFollowOverrides] = useState<
    Record<string, boolean>
  >({});
  const [moreOpen, setMoreOpen] = useState(false);
  // The source stays after closing so the sheet keeps its content while it
  // slides away.
  const [unfollow, setUnfollow] = useState<{
    open: boolean;
    source: ShortSource | null;
  }>({ open: false, source: null });
  if (seenSignature !== signature) {
    setSeenSignature(signature);
    setFeed(data.startFeed);
    setActiveIndex(0);
    setPaused(false);
    setHiddenIds([]);
    setFollowOverrides({});
  }

  const pagerRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  // A source followed in For you brings its shorts to Following right away
  // (PO 2026-12-03).
  const followedNow = data.feeds["for-you"].filter(
    (short) =>
      followOverrides[sourceKey(short.source)] &&
      !data.feeds.following.some((item) => item.id === short.id),
  );
  const hasFollows =
    data.hasFollows || Object.values(followOverrides).includes(true);

  const shorts: ShortView[] = (
    feed === "following"
      ? [...data.feeds.following, ...followedNow]
      : data.feeds["for-you"]
  )
    .filter((short) => !hiddenIds.includes(short.id))
    .map((short) => ({
      ...short,
      source: {
        ...short.source,
        following:
          followOverrides[sourceKey(short.source)] ?? short.source.following,
      },
    }));
  const activeShort = shorts.at(activeIndex);

  const switchFeed = (next: ShortsFeedId) => {
    if (next === feed) return;
    setFeed(next);
    setActiveIndex(0);
    setPaused(false);
  };

  const handleFeedChange = (value: string) => switchFeed(value as ShortsFeedId);

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const pager = event.currentTarget;
    const index = Math.round(pager.scrollTop / Math.max(pager.clientHeight, 1));
    if (index !== activeIndex) {
      setActiveIndex(index);
      setPaused(false);
    }
  };

  const handleNext = () => {
    const pager = pagerRef.current;
    pager?.scrollBy({ top: pager.clientHeight, behavior: "smooth" });
  };

  const handleStartOver = () => {
    pagerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTogglePause = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    if (paused) setFlashKey((key) => key + 1);
    setPaused(!paused);
  };

  const handleToggleMute = () => setMuted(!muted);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swiped.current = false;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5)
      return;
    swiped.current = true;
    switchFeed(dx < 0 ? "for-you" : "following");
  };

  const handleFollow = (source: ShortSource) => {
    setFollowOverrides({ ...followOverrides, [sourceKey(source)]: true });
    toast(`Following ${source.name}`, TOAST);
  };

  const handleUnfollowRequest = (source: ShortSource) =>
    setUnfollow({ open: true, source });

  const handleUnfollowOpenChange = (open: boolean) => {
    if (!open) setUnfollow({ ...unfollow, open: false });
  };

  const handleUnfollow = () => {
    const source = unfollow.source;
    if (!unfollow.open || !source) return;
    setFollowOverrides({ ...followOverrides, [sourceKey(source)]: false });
    toast(`Unfollowed ${source.name}`, TOAST);
    setUnfollow({ ...unfollow, open: false });
  };

  /** Props for <UnfollowSheet />: the source's full name, kind and artwork. */
  const unfollowSheet = {
    open: unfollow.open,
    name: unfollow.source?.name ?? "",
    kind: unfollow.source?.kind ?? ("team" as const),
    artwork: unfollow.source?.avatar,
    monogram: unfollow.source?.monogram,
    onOpenChange: handleUnfollowOpenChange,
    onUnfollow: handleUnfollow,
  };

  const handleMore = () => setMoreOpen(true);

  const handleGoToSource = () => {
    if (activeShort) void navigate({ to: activeShort.source.to });
  };

  const handleNotInterested = () => {
    if (!activeShort) return;
    const { id } = activeShort;
    setHiddenIds([...hiddenIds, id]);
    setPaused(false);
    toast("Got it. You'll see fewer shorts like this.", {
      ...TOAST,
      action: {
        label: "Undo",
        onClick: () =>
          setHiddenIds((hidden) => hidden.filter((item) => item !== id)),
      },
    });
  };

  const handleWatchForYou = () => switchFeed("for-you");
  const handleFindTeams = () => void navigate({ to: "/browse" });

  const endSlide =
    feed === "for-you"
      ? {
          icon: ArrowCounterClockwiseIcon,
          title: "You've seen them all",
          description: "New shorts land after every game.",
          actionLabel: "Start over",
          onAction: handleStartOver,
        }
      : hasFollows
        ? {
            icon: CheckCircleIcon,
            title: "You're all caught up",
            description: "You've seen new shorts from your teams.",
            actionLabel: "Watch For you",
            onAction: handleWatchForYou,
          }
        : {
            icon: UsersThreeIcon,
            title: "Nothing in Following yet",
            description: "Follow teams and shows to see their shorts here.",
            actionLabel: "Find teams",
            onAction: handleFindTeams,
          };
  const endBackdrop = shorts.at(-1)?.poster;

  return {
    pagerRef,
    pagerKey: `${feed}-${signature}`,
    feed,
    handleFeedChange,
    shorts,
    activeIndex,
    activeShort,
    paused,
    flashKey,
    muted,
    note:
      !hasFollows && feed === "for-you"
        ? "Follow teams to fill Following"
        : undefined,
    endSlide: { ...endSlide, backdrop: endBackdrop },
    handleScroll,
    handleNext,
    handleTogglePause,
    handleToggleMute,
    handlePointerDown,
    handlePointerUp,
    handleFollow,
    handleUnfollowRequest,
    moreOpen,
    setMoreOpen,
    handleMore,
    handleGoToSource,
    handleNotInterested,
    unfollowSheet,
  };
}
