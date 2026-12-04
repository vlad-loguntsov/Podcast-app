import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useLinkExpiredScreenData } from "./useLinkExpiredScreenData";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useLinkExpiredScreenData>;

const SEND_DELAY = 800;

/**
 * Link expired (E1-4, E1-10). Request new link: for email verification a
 * new link is sent (simulated) and the fan is back on Check your inbox with
 * the Resend cooldown already running (`?resent=1`); for
 * a password reset the fan re-enters the email on Reset password.
 */
export function useLinkExpiredScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const seed = `${data.kind}|${data.status}`;
  const [override, setOverride] = useState<{
    seed: string;
    status: Data["status"];
  } | null>(null);
  const status = override?.seed === seed ? override.status : data.status;
  const isReset = data.kind === "reset";

  const onBack = useGoBack(isReset ? "/sign-in" : "/welcome");
  const onRequest = () => {
    if (isReset) {
      void navigate({ to: "/forgot-password" });
      return;
    }
    setOverride({ seed, status: "submitting" });
    timer.current = window.setTimeout(() => {
      void navigate({ href: "/verify-email?resent=1" }).then(() =>
        toast("New link sent"),
      );
    }, SEND_DELAY);
  };

  return {
    description: isReset
      ? "Reset links work for one day. Request a new one to set your password."
      : "Verification links work for one day. We'll send you a new one.",
    sending: status === "submitting",
    failed: status === "error",
    onBack,
    onRequest,
  };
}
