import { useLocation } from "@tanstack/react-router";
import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { verifyEmailMocks, verifyInbox } from "@/flows/_mocks/auth";

/**
 * Where the link went, the resend state and the simulated inbox.
 * `justSent`: the user arrives from "Request new link" (`?resent=1`), so a
 * new email has just gone out.
 */
export function useVerifyEmailScreenData() {
  const variant = usePreviewVariant();
  const searchText = useLocation({ select: (location) => location.searchStr });
  const mock =
    verifyEmailMocks[variant as keyof typeof verifyEmailMocks] ??
    verifyEmailMocks.default;
  return {
    ...mock,
    inbox: verifyInbox,
    justSent: /[?&]resent=1(&|$)/u.test(String(searchText)),
  };
}
