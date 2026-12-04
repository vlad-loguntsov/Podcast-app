import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { ChangeEmailSheet } from "./ChangeEmailSheet";
import { CheckInboxPanel } from "./CheckInboxPanel";
import { InboxSheet } from "./InboxSheet";
import { useVerifyEmailScreen } from "./useVerifyEmailScreen";
import { useVerifyEmailScreenData } from "./useVerifyEmailScreenData";

/**
 * Verify email (E1-4): after Create account the fan confirms the address
 * from the email we sent; the link opens Email verified (or Link expired).
 */
export default function VerifyEmailScreen() {
  const data = useVerifyEmailScreenData();
  const ui = useVerifyEmailScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <CheckInboxPanel
        email={ui.email}
        purpose="finish creating your account"
        resending={ui.resending}
        resendFailed={ui.resendFailed}
        coolingDown={ui.coolingDown}
        resendLabel={ui.resendLabel}
        otherLabel="Change email"
        onOpenInbox={ui.onOpenInbox}
        onResend={ui.onResend}
        onOther={ui.onChangeEmail}
      />
      <InboxSheet
        open={ui.inboxOpen}
        address={ui.email}
        messages={data.inbox}
        onOpenChange={ui.onInboxOpenChange}
      />
      <ChangeEmailSheet
        open={ui.changeOpen}
        value={ui.draft}
        canSubmit={ui.canSendToDraft}
        onChange={ui.onDraftChange}
        onSubmit={ui.onDraftSubmit}
        onOpenChange={ui.onChangeOpenChange}
      />
    </AuthFrame>
  );
}
