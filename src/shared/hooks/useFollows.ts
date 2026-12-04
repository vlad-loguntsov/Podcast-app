import { useState } from "react";
import { toast } from "sonner";
import type { UnfollowTarget } from "@/shared/ui/UnfollowSheet.types";

const NO_TARGET: UnfollowTarget = { name: "", kind: "team" };

/**
 * Follow state for everything followable on one page (a team, a show, the
 * shows or cards listed on it). Follow is one tap + a "Followed" toast;
 * Unfollow always goes through the Unfollow sheet (PD-21, PD-25), which
 * shows the object by its full name and artwork. Local and simulated;
 * resets when the page or its preview state changes (`key`).
 */
export function useFollows(key: string, initial: Record<string, boolean>) {
  const [state, setState] = useState<{
    key: string;
    overrides: Record<string, boolean>;
    open?: boolean;
    pending?: { id: string; target: UnfollowTarget };
  }>({ key, overrides: {} });
  const current: typeof state =
    state.key === key ? state : { key, overrides: {} };

  const isFollowing = (id: string) =>
    current.overrides[id] ?? initial[id] ?? false;

  const set = (id: string, value: boolean) =>
    setState({ ...current, overrides: { ...current.overrides, [id]: value } });

  return {
    isFollowing,
    follow: (id: string, name: string) => {
      set(id, true);
      toast(`Followed ${name}`);
    },
    requestUnfollow: (id: string, target: UnfollowTarget) =>
      setState({ ...current, open: true, pending: { id, target } }),
    /** Props for <UnfollowSheet />. The last target stays while it closes. */
    sheet: {
      ...(current.pending?.target ?? NO_TARGET),
      open: Boolean(current.open),
      onOpenChange: (open: boolean) => {
        if (!open) setState({ ...current, open: false });
      },
      onUnfollow: () => {
        if (!current.pending || !current.open) return;
        setState({
          key,
          overrides: { ...current.overrides, [current.pending.id]: false },
          pending: current.pending,
          open: false,
        });
        toast(`Unfollowed ${current.pending.target.name}`);
      },
    },
  };
}
