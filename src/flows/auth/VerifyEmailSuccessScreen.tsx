import { CheckCircleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ErrorState } from "@/shared/ui/ErrorState";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { useVerifyEmailSuccessScreen } from "./useVerifyEmailSuccessScreen";
import { useVerifyEmailSuccessScreenData } from "./useVerifyEmailSuccessScreenData";

/**
 * Email verified (E1-4): where the link in the verification email lands.
 * Confirms the account and sends the fan on to Onboarding.
 */
export default function VerifyEmailSuccessScreen() {
  const data = useVerifyEmailSuccessScreenData();
  const ui = useVerifyEmailSuccessScreen(data);
  return (
    <AuthFrame>
      {ui.verifying && (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <Spinner className="size-8 text-foreground" />
          <Text variant="lead">Verifying your email…</Text>
          <Button variant="ghost" size="cta" onClick={ui.onCancel}>
            Cancel
          </Button>
        </div>
      )}
      {ui.failed && (
        <div className="flex flex-1 flex-col justify-center px-6">
          <ErrorState title="Couldn't verify your email" onRetry={ui.onRetry} />
        </div>
      )}
      {ui.verified && (
        <div className="flex flex-1 flex-col px-6 pt-14">
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <span className="mb-2 grid size-20 place-items-center rounded-full bg-fill-soft text-chart-5">
              <CheckCircleIcon weight="fill" className="size-11" />
            </span>
            <Heading level={1}>Email verified</Heading>
            <Text variant="lead">
              Your account is ready. Next, pick your teams.
            </Text>
          </div>
          <Button size="cta" onClick={ui.onContinue}>
            Continue
          </Button>
        </div>
      )}
    </AuthFrame>
  );
}
