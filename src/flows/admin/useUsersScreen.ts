import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { UserStatus } from "./adminUser";
import {
  reasonFor,
  statusOf,
  toUserView,
  withEvent,
  type AdminUser,
} from "./toUserView";
import type { useUsersScreenData } from "./useUsersScreenData";

type Data = ReturnType<typeof useUsersScreenData>;
type UserFilter = "all" | UserStatus;

const filters: { value: UserFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "review", label: "Needs review" },
  { value: "active", label: "Active" },
  { value: "blocked", label: "Blocked" },
];

const emptyTitles: Record<UserFilter, string> = {
  all: "No users yet",
  review: "Nothing to review",
  active: "No active users",
  blocked: "No one is blocked",
};

type Local = {
  key: string;
  status: Data["status"];
  users: AdminUser[];
  query: string;
  filter: UserFilter;
  openId: string | null;
  blocking: boolean;
  reason: string;
};

const seed = (data: Data): Local => ({
  key: data.key,
  status: data.status,
  users: data.users,
  query: data.query,
  filter: "all",
  openId: data.openId,
  blocking: false,
  reason: "",
});

/**
 * Users (E6-3): search, filter, the open user, block and unblock. All of it
 * is local and simulated; it resets when the preview state changes.
 */
export function useUsersScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const [stored, setStored] = useState(() => seed(data));
  const local = stored.key === data.key ? stored : seed(data);
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.key === data.key ? previous : seed(data)),
      ...patch,
    }));
  const replace = (next: AdminUser) =>
    setStored((previous) => {
      const current = previous.key === data.key ? previous : seed(data);
      return {
        ...current,
        users: current.users.map((user) => (user.id === next.id ? next : user)),
        blocking: false,
      };
    });

  const query = local.query.trim().toLowerCase();
  const found = local.users.filter((user) =>
    `${user.name} ${user.email} ${user.uid}`.toLowerCase().includes(query),
  );
  const pick = (filter: UserFilter) =>
    found.filter((user) => filter === "all" || statusOf(user) === filter);
  const users = pick(local.filter);
  const open = local.users.find((user) => user.id === local.openId);

  // Escape closes the open user; a dialog on top takes the key first.
  const isOpen = Boolean(open);
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented)
        setStored((previous) => ({ ...previous, openId: null }));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const block = () => {
    if (!open) return;
    const by = data.account.name;
    replace({
      ...withEvent(open, `Blocked by ${by}`),
      blocked: { date: "Today", by, reason: local.reason.trim() },
    });
    toast(`${open.name} is blocked`);
  };
  const unblock = () => {
    if (!open) return;
    replace({
      ...withEvent(open, `Unblocked by ${data.account.name}`),
      violations: undefined,
      blocked: undefined,
    });
    toast(`${open.name} can sign in again`, {
      action: { label: "Undo", onClick: () => replace(open) },
    });
  };

  const dismiss = () => {
    if (!open) return;
    replace({
      ...withEvent(open, `Reviewed by ${data.account.name}`),
      violations: undefined,
    });
    toast("Marked as reviewed", {
      action: { label: "Undo", onClick: () => replace(open) },
    });
  };

  return {
    status: local.status,
    users: users.map((user) => ({
      ...toUserView(user),
      openLabel: `Open ${user.name}`,
      isOpen: user.id === open?.id,
      onOpen: () => update({ openId: user.id }),
    })),
    isEmpty: users.length === 0,
    emptyTitle: query
      ? `No users match “${local.query.trim()}”`
      : emptyTitles[local.filter],
    query: local.query,
    filter: local.filter,
    // Counts follow the search, so they say where the matches are.
    filters: filters.map((filter) => ({
      ...filter,
      count: local.status === "ready" ? pick(filter.value).length : undefined,
    })),
    open: open && toUserView(open),
    onQueryChange: (event: ChangeEvent<HTMLInputElement>) =>
      update({ query: event.target.value }),
    onQueryClear: () => update({ query: "" }),
    // A toggle group reports "" when its active item is pressed again.
    onFilterChange: (value: string) =>
      value && update({ filter: value as UserFilter }),
    onClose: () => update({ openId: null }),
    // Simulated: the retry works and the list arrives.
    onRetry: () => update({ status: "ready", users: data.retryUsers }),
    onLogOut: () => void navigate({ to: "/admin" }),
    onDismiss: dismiss,
    onBlockAction: open?.blocked
      ? unblock
      : () => update({ blocking: true, reason: open ? reasonFor(open) : "" }),
    blockDialog: {
      open: local.blocking && isOpen,
      reason: local.reason,
      canBlock: local.reason.trim().length > 0,
      onOpenChange: (blocking: boolean) => update({ blocking }),
      onReasonChange: (event: ChangeEvent<HTMLTextAreaElement>) =>
        update({ reason: event.target.value }),
      onConfirm: block,
    },
  };
}
