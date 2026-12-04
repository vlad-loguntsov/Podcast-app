import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { CheckInboxPanel } from "./CheckInboxPanel";
import { FormAlert } from "@/shared/ui/FormAlert";
import { InboxSheet } from "./InboxSheet";
import { useForgotPasswordScreen } from "./useForgotPasswordScreen";
import { useForgotPasswordScreenData } from "./useForgotPasswordScreenData";

/**
 * Forgot password (E1-10): the fan enters the account email and gets a
 * reset link; the same screen then turns into "Check your inbox".
 */
export default function ForgotPasswordScreen() {
  const data = useForgotPasswordScreenData();
  const ui = useForgotPasswordScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      {ui.sent ? (
        <CheckInboxPanel
          email={ui.email}
          purpose="set a new password"
          resending={ui.resending}
          resendFailed={false}
          coolingDown={ui.coolingDown}
          resendLabel={ui.resendLabel}
          otherLabel="Back to sign in"
          onOpenInbox={ui.onOpenInbox}
          onResend={ui.onResend}
          onOther={ui.onBackToSignIn}
        />
      ) : (
        <form
          onSubmit={ui.onSubmit}
          noValidate
          className="flex flex-1 flex-col px-6"
        >
          <div className="flex flex-col gap-2 pt-2 pb-6">
            <Heading level={1}>Reset password</Heading>
            <Text variant="lead">
              Enter your email and we'll send a reset link. It works for one
              day.
            </Text>
          </div>
          <Field>
            <FieldLabel htmlFor="forgot-email">Email</FieldLabel>
            <Input
              id="forgot-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={ui.email}
              onChange={ui.onEmailChange}
              variant="soft"
            />
          </Field>
          <div className="mt-auto flex flex-col gap-4 pt-8">
            {ui.failed && <FormAlert title="Couldn't send the link" />}
            <Button type="submit" size="cta" disabled={!ui.canSubmit}>
              {ui.submitting && <Spinner data-icon="inline-start" />}
              {ui.submitting ? "Sending…" : "Send link"}
            </Button>
          </div>
        </form>
      )}
      <InboxSheet
        open={ui.inboxOpen}
        address={ui.email}
        messages={data.inbox}
        onOpenChange={ui.onInboxOpenChange}
      />
    </AuthFrame>
  );
}
