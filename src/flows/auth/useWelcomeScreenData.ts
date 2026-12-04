import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { welcomeMocks } from "@/flows/_mocks/auth";

/** Welcome copy and the background video (mock; static content later). */
export function useWelcomeScreenData() {
  const variant = usePreviewVariant();
  return (
    welcomeMocks[variant as keyof typeof welcomeMocks] ?? welcomeMocks.default
  );
}
