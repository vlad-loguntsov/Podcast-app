import { ClockCountdownIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { FormAlert } from "@/shared/ui/FormAlert";
import { useLinkExpiredScreen } from "./useLinkExpiredScreen";
import { useLinkExpiredScreenData } from "./useLinkExpiredScreenData";

/**
 * Link expired (E1-4, E1-10): an old verification or reset link was
 * opened. One clear way forward: request a new link.
 */
export default function LinkExpiredScreen() {
  const data = useLinkExpiredScreenData();
  const ui = useLinkExpiredScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <div className="flex flex-1 flex-col px-6">
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
          <span className="mb-2 grid size-20 place-items-center rounded-full bg-fill-soft text-chart-4">
            <ClockCountdownIcon weight="fill" className="size-10" />
          </span>
          <Heading level={1} as="h2">
            This link has expired
          </Heading>
          <Text variant="lead">{ui.description}</Text>
        </div>
        {ui.failed && (
          <div className="mb-4">
            <FormAlert title="Couldn't send a new link" />
          </div>
        )}
        <Button size="cta" disabled={ui.sending} onClick={ui.onRequest}>
          {ui.sending && <Spinner data-icon="inline-start" />}
          {ui.sending ? "Sending…" : "Request new link"}
        </Button>
      </div>
    </AuthFrame>
  );
}
