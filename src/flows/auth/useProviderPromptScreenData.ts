import { useLocation } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { providerPromptMocks } from "@/flows/_mocks/auth";

export type Provider = "apple" | "google";

/**
 * The provider account behind the mock prompt. One screen serves both
 * routes (/welcome/apple, /welcome/google); the address says which
 * provider. Whether the account already exists comes from the provider's
 * answer (mock: the `existingAccount` state).
 */
export function useProviderPromptScreenData() {
  const variant = usePreviewVariant();
  const pathname = useLocation({ select: (location) => location.pathname });
  const provider: Provider = pathname.endsWith("/google") ? "google" : "apple";
  const mock =
    providerPromptMocks[variant as keyof typeof providerPromptMocks] ??
    providerPromptMocks.default;
  return { provider, ...mock };
}
