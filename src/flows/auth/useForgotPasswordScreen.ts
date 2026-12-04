import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useForgotPasswordScreenData } from "./useForgotPasswordScreenData";
import { useResendCooldown } from "./useResendCooldown";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useForgotPasswordScreenData>;
type Form = Data["form"];
type Local = Form & { seed: Form; resending: boolean; inboxOpen: boolean };

const SUBMIT_DELAY = 900;
const RESEND_DELAY = 700;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/u;

/**
 * Forgot password (E1-10): send a reset link (simulated), then the
 * "Check your inbox" step with the simulated inbox, Resend (30-second
 * cooldown after each send) and Back to sign in.
 */
export function useForgotPasswordScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const cooldown = useResendCooldown();

  const initial: Local = {
    ...data.form,
    seed: data.form,
    resending: false,
    inboxOpen: false,
  };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === data.form ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === data.form ? previous : initial),
      ...patch,
    }));

  const submitting = local.status === "submitting";
  const canSubmit = EMAIL_PATTERN.test(local.email.trim()) && !submitting;

  const onBack = useGoBack("/sign-in");
  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ email: event.target.value });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    update({ status: "submitting" });
    timer.current = window.setTimeout(
      () => update({ status: "ready", sent: true }),
      SUBMIT_DELAY,
    );
  };
  const onOpenInbox = () => update({ inboxOpen: true });
  const onInboxOpenChange = (open: boolean) => update({ inboxOpen: open });
  const onResend = () => {
    update({ resending: true });
    timer.current = window.setTimeout(() => {
      update({ resending: false });
      cooldown.start();
      toast("Email resent");
    }, RESEND_DELAY);
  };
  const onBackToSignIn = () => void navigate({ to: "/sign-in" });

  return {
    email: local.email,
    sent: local.sent,
    submitting,
    canSubmit,
    failed: local.status === "error",
    resending: local.resending,
    coolingDown: cooldown.coolingDown,
    resendLabel: cooldown.label,
    inboxOpen: local.inboxOpen,
    onBack,
    onEmailChange,
    onSubmit,
    onOpenInbox,
    onInboxOpenChange,
    onResend,
    onBackToSignIn,
  };
}
