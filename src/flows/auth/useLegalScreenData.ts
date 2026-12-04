import { useLocation } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { legalDocuments, legalMocks } from "@/flows/_mocks/legal";

/** Terms or Privacy Policy, picked by the address (/legal/terms, /legal/privacy). */
export function useLegalScreenData() {
  const variant = usePreviewVariant();
  const pathname = useLocation({ select: (location) => location.pathname });
  const mock =
    legalMocks[variant as keyof typeof legalMocks] ?? legalMocks.default;
  const document = pathname.endsWith("/privacy")
    ? legalDocuments.privacy
    : legalDocuments.terms;
  return { status: mock.status, document };
}
