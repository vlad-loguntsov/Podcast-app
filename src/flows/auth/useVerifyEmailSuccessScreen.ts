import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useVerifyEmailSuccessScreenData } from "./useVerifyEmailSuccessScreenData";

type Data = ReturnType<typeof useVerifyEmailSuccessScreenData>;

const VERIFY_DELAY = 900;

/**
 * Email verified (E1-4): Continue goes to Onboarding. While the link is
 * being checked the fan can cancel back to Welcome; on failure, Retry
 * checks again (simulated).
 */
export function useVerifyEmailSuccessScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const [override, setOverride] = useState<{
    source: Data;
    status: Data["status"];
  } | null>(null);
  const status = override?.source === data ? override.status : data.status;

  const onContinue = () => void navigate({ to: "/onboarding" });
  const onCancel = () => void navigate({ to: "/welcome" });
  const onRetry = () => {
    setOverride({ source: data, status: "loading" });
    timer.current = window.setTimeout(
      () => setOverride({ source: data, status: "ready" }),
      VERIFY_DELAY,
    );
  };

  return {
    verifying: status === "loading",
    failed: status === "error",
    verified: status === "ready",
    onContinue,
    onCancel,
    onRetry,
  };
}
