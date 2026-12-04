import { AppleLogoIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { useWelcomeScreen } from "./useWelcomeScreen";
import { useWelcomeScreenData } from "./useWelcomeScreenData";

/**
 * Welcome (E1-1…E1-3): the brand moment before an account exists. A looping
 * stadium video under a gradient, the promise, and the three ways in. Apple
 * and Google serve new and returning fans alike; email sign-in is reached
 * from the email screen.
 */
export default function WelcomeScreen() {
  const data = useWelcomeScreenData();
  useWelcomeScreen();
  return (
    <AuthFrame>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {data.videoSrc && (
          <video
            src={data.videoSrc}
            poster={data.posterSrc ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            className="size-full object-cover motion-reduce:hidden"
          />
        )}
        {data.posterSrc && (
          <img
            src={data.posterSrc}
            alt=""
            className="hidden size-full object-cover motion-reduce:block"
          />
        )}
        <div className="absolute inset-x-0 top-0 h-40 edge-fade [--edge-fade-max:45%]" />
        <div className="absolute inset-0 edge-fade edge-fade-b [--edge-fade-size:80%]" />
      </div>
      <div className="relative flex flex-1 flex-col px-6 pt-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/app-mark.svg"
            alt=""
            className="h-6 w-auto [view-transition-name:app-mark]"
          />
          <Heading
            level={4}
            as="div"
            className="[view-transition-name:app-name]"
          >
            {data.appName}
          </Heading>
        </div>
        <div className="mt-auto flex flex-col gap-3 pb-8">
          <Heading level={1}>{data.promise}</Heading>
          <Text variant="lead">{data.lead}</Text>
        </div>
        <div className="flex flex-col gap-3">
          <Button asChild size="cta">
            <Link to="/welcome/apple">
              <AppleLogoIcon weight="fill" data-icon="inline-start" />
              Continue with Apple
            </Link>
          </Button>
          <Button asChild size="cta">
            <Link to="/welcome/google">
              <img
                src="/brand/google-g.svg"
                alt=""
                data-icon="inline-start"
                className="size-[18px]"
              />
              Continue with Google
            </Link>
          </Button>
          <Button asChild variant="glass" size="cta">
            <Link to="/sign-up">Continue with email</Link>
          </Button>
        </div>
        <Text
          variant="small"
          className="mt-3 text-center text-balance text-subtle-foreground"
        >
          By continuing, you agree to the{" "}
          <Link
            to="/legal/terms"
            className="text-muted-foreground underline underline-offset-2"
          >
            Terms
          </Link>{" "}
          and{" "}
          <Link
            to="/legal/privacy"
            className="text-muted-foreground underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </Text>
      </div>
    </AuthFrame>
  );
}
