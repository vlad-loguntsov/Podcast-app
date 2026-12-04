import { useLocation } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { linkExpiredMocks } from "@/flows/_mocks/auth";

export type ExpiredLinkKind = "verify" | "reset";

/**
 * Expired email link. One screen for /verify-email/expired and
 * /reset-password/expired; the address says which link it was.
 */
export function useLinkExpiredScreenData() {
  const variant = usePreviewVariant();
  const pathname = useLocation({ select: (location) => location.pathname });
  const kind: ExpiredLinkKind = pathname.startsWith("/reset-password")
    ? "reset"
    : "verify";
  const mock =
    linkExpiredMocks[variant as keyof typeof linkExpiredMocks] ??
    linkExpiredMocks.default;
  return { kind, ...mock };
}
