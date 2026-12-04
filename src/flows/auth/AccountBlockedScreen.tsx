import { ProhibitIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { useAccountBlockedScreen } from "./useAccountBlockedScreen";
import { useAccountBlockedScreenData } from "./useAccountBlockedScreenData";

/**
 * Your account is blocked (E6-3): what a fan sees after an admin blocked
 * them. The one way forward is to write to support.
 */
export default function AccountBlockedScreen() {
  const data = useAccountBlockedScreenData();
  const ui = useAccountBlockedScreen(data);
  return (
    <AuthFrame>
      <div className="flex flex-1 flex-col px-6">
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-8 text-center">
          <span className="mb-2 grid size-20 place-items-center rounded-full bg-fill-soft text-destructive">
            <ProhibitIcon weight="bold" className="size-10" />
          </span>
          <Heading level={1} as="h2">
            Your account is blocked
          </Heading>
          <Text variant="lead">
            You can’t use the app for now. If you think this is a mistake, write
            to us.
          </Text>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="cta" asChild>
            <a href={ui.supportHref}>Contact support</a>
          </Button>
          <Button variant="ghost" size="cta" asChild>
            <Link to="/welcome">Back to start</Link>
          </Button>
        </div>
      </div>
    </AuthFrame>
  );
}
