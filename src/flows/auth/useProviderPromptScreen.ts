import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useProviderPromptScreenData } from "./useProviderPromptScreenData";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useProviderPromptScreenData>;
type Local = {
  seed: string;
  status: Data["status"];
  open: boolean;
};

const PROVIDER_NAME = { apple: "Apple", google: "Google" } as const;
/** Simulated provider round trip before the app moves on. */
const SUBMIT_DELAY = 900;
/** Let the sheet slide down before leaving the page. */
const CLOSE_DELAY = 250;

/**
 * Provider stub (PD-28): Continue (simulated round trip, then Onboarding
 * for a new account or Home for an existing one, PO decision 2026-12-03),
 * Try again after an error, and Cancel / close back to Welcome.
 */
export function useProviderPromptScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const seed = `${data.provider}|${data.status}|${data.accountExists}`;
  const initial: Local = { seed, status: data.status, open: true };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === seed ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === seed ? previous : initial),
      ...patch,
    }));

  const providerName = PROVIDER_NAME[data.provider];
  const destination = data.accountExists ? "/home" : "/onboarding";

  const leave = useGoBack("/welcome");
  const onOpenChange = (open: boolean) => {
    if (open) return;
    update({ open: false });
    timer.current = window.setTimeout(leave, CLOSE_DELAY);
  };
  const onCancel = () => onOpenChange(false);
  const onContinue = () => {
    update({ status: "submitting" });
    timer.current = window.setTimeout(
      () => void navigate({ to: destination }),
      SUBMIT_DELAY,
    );
  };

  return {
    open: local.open,
    submitting: local.status === "submitting",
    failed: local.status === "error",
    title: `${providerName} sign-in`,
    errorTitle: `Couldn't reach ${providerName}`,
    continueLabel: local.status === "error" ? "Try again" : "Continue",
    onOpenChange,
    onCancel,
    onContinue,
  };
}
