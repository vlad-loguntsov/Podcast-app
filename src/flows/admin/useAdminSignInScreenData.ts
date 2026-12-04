import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { adminSignInMocks } from "@/flows/_mocks/admin";

/** Admin sign-in form values and the result of the last attempt (mock). */
export function useAdminSignInScreenData() {
  const variant = usePreviewVariant();
  return (
    adminSignInMocks[variant as keyof typeof adminSignInMocks] ??
    adminSignInMocks.default
  );
}
