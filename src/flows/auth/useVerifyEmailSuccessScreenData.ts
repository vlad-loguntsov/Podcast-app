import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { verifyEmailSuccessMocks } from "@/flows/_mocks/auth";

/** Result of checking the verification link the app was opened with. */
export function useVerifyEmailSuccessScreenData() {
  const variant = usePreviewVariant();
  return (
    verifyEmailSuccessMocks[variant as keyof typeof verifyEmailSuccessMocks] ??
    verifyEmailSuccessMocks.default
  );
}
