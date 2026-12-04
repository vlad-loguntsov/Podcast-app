import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { accountBlockedMocks } from "@/flows/_mocks/auth";

/** Where a blocked fan can write to (mock). */
export function useAccountBlockedScreenData() {
  const variant = usePreviewVariant();
  return (
    accountBlockedMocks[variant as keyof typeof accountBlockedMocks] ??
    accountBlockedMocks.default
  );
}
