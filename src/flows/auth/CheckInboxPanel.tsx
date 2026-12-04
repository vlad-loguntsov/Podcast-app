import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { FormAlert } from "@/shared/ui/FormAlert";

/**
 * "Check your inbox" block, shared by Verify email and the sent step of
 * Forgot password: envelope, title, where the link went, then Open email
 * app (primary), Resend email and one more way out (Change email or Back
 * to sign in). After a send, Resend counts down ("Resend in 0:28") and
 * stays disabled until the cooldown ends.
 */
export function CheckInboxPanel({
  email,
  purpose,
  resending,
  resendFailed,
  coolingDown,
  resendLabel,
  otherLabel,
  onOpenInbox,
  onResend,
  onOther,
}: {
  email: string;
  /** Ends the sentence "Tap it to …". */
  purpose: string;
  resending: boolean;
  resendFailed: boolean;
  /** Disabled for 30 seconds after an email went out. */
  coolingDown: boolean;
  /** "Resend email" or the countdown, "Resend in 0:28". */
  resendLabel: string;
  otherLabel: string;
  onOpenInbox: () => void;
  onResend: () => void;
  onOther: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col px-6">
      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
        <span className="mb-2 grid size-20 place-items-center rounded-full bg-fill-soft text-foreground">
          <EnvelopeSimpleIcon weight="fill" className="size-10" />
        </span>
        <Heading level={1} as="h2">
          Check your inbox
        </Heading>
        <Text variant="lead">
          We sent a link to <span className="text-foreground">{email}</span>.
          Tap it to {purpose}. It works for one day.
        </Text>
      </div>
      {resendFailed && (
        <div className="mb-4">
          <FormAlert title="Couldn't resend the email" />
        </div>
      )}
      <div className="flex flex-col gap-3">
        <Button size="cta" onClick={onOpenInbox}>
          Open email app
        </Button>
        <Button
          variant="secondary"
          size="cta"
          disabled={resending || coolingDown}
          onClick={onResend}
        >
          {resending && <Spinner data-icon="inline-start" />}
          {resending ? "Resending…" : resendLabel}
        </Button>
        <Button variant="ghost" size="cta" onClick={onOther}>
          {otherLabel}
        </Button>
      </div>
    </div>
  );
}
