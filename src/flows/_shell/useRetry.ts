import { useLocation } from "@tanstack/react-router";
import { setPreviewVariant } from "@/flows/_devbar/usePreviewVariant";

/**
 * Retry on an error state. Simulated: loading succeeds, so the page switches
 * to its default preview state (a developer replaces this with a refetch).
 */
export function useRetry() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return () => setPreviewVariant(pathname, "default");
}
