import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { signInMocks } from "@/flows/_mocks/auth";

/** Sign-in form seed values and the result of the last attempt (mock). */
export function useSignInScreenData() {
  const variant = usePreviewVariant();
  return (
    signInMocks[variant as keyof typeof signInMocks] ?? signInMocks.default
  );
}
