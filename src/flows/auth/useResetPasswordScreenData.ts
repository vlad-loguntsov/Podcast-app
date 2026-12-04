import { useParams } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  resetPasswordMocks,
  type ResetPasswordMock,
} from "@/flows/_mocks/auth";

/**
 * Reset link landing. `token` comes from the link in the email; the
 * developer checks it (an invalid or old token goes to Link expired).
 */
export function useResetPasswordScreenData() {
  const variant = usePreviewVariant();
  const { token } = useParams({ strict: false });
  const form: ResetPasswordMock =
    resetPasswordMocks[variant as keyof typeof resetPasswordMocks] ??
    resetPasswordMocks.default;
  return { token: token ?? "", form };
}
