import { useCanGoBack, useNavigate } from "@tanstack/react-router";

/**
 * Back chevron (or Cancel) of a pushed page: return to where the user came
 * from; with no history (opened by its address), go to `fallback`, the
 * page's parent (a tab root, Settings or Welcome).
 */
export function useGoBack(fallback: string) {
  const canGoBack = useCanGoBack();
  const navigate = useNavigate();
  return () => {
    if (canGoBack) window.history.back();
    else void navigate({ to: fallback });
  };
}
