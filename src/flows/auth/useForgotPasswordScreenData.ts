import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  forgotPasswordMocks,
  resetInbox,
  type ForgotPasswordMock,
} from "@/flows/_mocks/auth";

/** Forgot password form seed, sent step and the simulated inbox. */
export function useForgotPasswordScreenData() {
  const variant = usePreviewVariant();
  const form: ForgotPasswordMock =
    forgotPasswordMocks[variant as keyof typeof forgotPasswordMocks] ??
    forgotPasswordMocks.default;
  return { form, inbox: resetInbox };
}
