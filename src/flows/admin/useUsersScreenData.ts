import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { adminAccount, usersMocks } from "@/flows/_mocks/admin";

/** The app's users, most recently active first, and the signed-in admin. */
export function useUsersScreenData() {
  const variant = usePreviewVariant();
  const mock =
    usersMocks[variant as keyof typeof usersMocks] ?? usersMocks.default;
  return {
    ...mock,
    key: variant,
    account: adminAccount,
    /** What arrives after Try again (the retry is simulated). */
    retryUsers: usersMocks.default.users,
  };
}
