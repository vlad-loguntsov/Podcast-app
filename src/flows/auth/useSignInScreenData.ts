import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { blockedEmails } from "@/flows/_mocks/admin";
import { signInMocks } from "@/flows/_mocks/auth";

/** Sign-in form seed values and the result of the last attempt (mock). */
export function useSignInScreenData() {
  const variant = usePreviewVariant();
  return (
    signInMocks[variant as keyof typeof signInMocks] ?? signInMocks.default
  );
}

/** Whether an admin blocked the account (mock; the server answers later). */
export function isBlockedAccount(email: string) {
  return blockedEmails.includes(email.trim().toLowerCase());
}
