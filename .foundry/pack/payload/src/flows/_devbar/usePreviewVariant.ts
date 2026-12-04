import { useLocation } from "@tanstack/react-router";
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let selection: { pathname: string; variant: string } | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function subscribeInProduction() {
  return () => {};
}

function defaultVariant() {
  return "default";
}

export function usePreviewVariant() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return useSyncExternalStore(
    import.meta.env.DEV ? subscribe : subscribeInProduction,
    import.meta.env.DEV
      ? () => (selection?.pathname === pathname ? selection.variant : "default")
      : defaultVariant,
    defaultVariant,
  );
}

export function setPreviewVariant(pathname: string, variant: string) {
  selection = { pathname, variant };
  for (const listener of listeners) listener();
}
