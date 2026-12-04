import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { signUpMocks } from "@/flows/_mocks/auth";
import { legalDocuments } from "@/flows/_mocks/legal";

/** Sign-up form seed values and the two legal documents for the sheets. */
export function useSignUpScreenData() {
  const variant = usePreviewVariant();
  const form =
    signUpMocks[variant as keyof typeof signUpMocks] ?? signUpMocks.default;
  return { form, legal: legalDocuments };
}
