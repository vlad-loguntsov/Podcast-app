import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { useTheme } from "@/theme/ThemeProvider";
import { useDevBarHeight } from "./useDevBarHeight";
import { flattenRoutes, groupByFlow, resolvePath } from "./flatten";
import { useDevBarPreview } from "./useDevBarPreview";

export function useDevBarPanel() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode, toggle } = useTheme();
  const [role, setRole] = useState<string>("all");
  const [hidden, setHidden] = useState(false);

  /**
   * Publish the bar's height so the app's own chrome can get out of its way.
   *
   * The spacer at the bottom of this component pushes NORMAL flow content down,
   * but it does nothing for an app shell whose header is itself `fixed` or
   * `sticky top-0` — that header slides underneath the DevBar and its nav stops
   * being clickable. That happened on first real project built from this pack.
   *
   * So any fixed or sticky chrome should anchor to this variable:
   *
   *   <header className="sticky top-(--devbar-height) ...">
   *
   * theme.css declares `--devbar-height: 0px` as the default, so the same
   * markup is correct in production and in Storybook, where this never mounts.
   */
  const barRef = useDevBarHeight<HTMLDivElement>(hidden);

  const all = useMemo(() => flattenRoutes(), []);
  const roles = useMemo(
    () => ["all", ...Array.from(new Set(all.map((route) => route.role)))],
    [all],
  );

  const groups = useMemo(() => {
    const visible =
      role === "all" ? all : all.filter((route) => route.role === role);
    return groupByFlow(visible);
  }, [all, role]);

  const { previewStates, variant, onVariantChange } = useDevBarPreview();
  function showBar() {
    setHidden(false);
  }
  function hideBar() {
    setHidden(true);
  }
  function changeRole(next: string) {
    setRole(next);
  }
  function jumpToScreen(path: string) {
    const route = all.find((item) => item.path === path);
    navigate({ to: resolvePath(path, route?.samples) });
  }

  return {
    hidden,
    barRef,
    pathname,
    role,
    roles,
    showBar,
    hideBar,
    changeRole,
    jumpToScreen,
    previewStates,
    variant,
    groups,
    mode,
    toggle,
    onVariantChange,
  };
}
