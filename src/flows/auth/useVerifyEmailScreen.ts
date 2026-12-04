import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { toast } from "sonner";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useVerifyEmailScreenData } from "./useVerifyEmailScreenData";
import { useResendCooldown } from "./useResendCooldown";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useVerifyEmailScreenData>;
type Local = {
  seed: string;
  email: string;
  draft: string;
  status: Data["status"];
  inboxOpen: boolean;
  changeOpen: boolean;
};

const RESEND_DELAY = 700;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/u;

/**
 * Verify email (E1-4): Open email app (simulated inbox), Resend with a
 * toast and a 30-second cooldown, Change email in a sheet (also sends, so
 * it starts the cooldown too). Back returns to the sign-up form. Arriving
 * from "Request new link" (`?resent=1`) starts with the cooldown running.
 */
export function useVerifyEmailScreen(data: Data) {
  useDarkFirst();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const cooldown = useResendCooldown(data.justSent);

  const seed = `${data.status}|${data.email}`;
  const initial: Local = {
    seed,
    email: data.email,
    draft: data.email,
    status: data.status,
    inboxOpen: false,
    changeOpen: false,
  };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === seed ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === seed ? previous : initial),
      ...patch,
    }));

  const onBack = useGoBack("/sign-up");
  const onOpenInbox = () => update({ inboxOpen: true });
  const onInboxOpenChange = (open: boolean) => update({ inboxOpen: open });
  const onResend = () => {
    update({ status: "submitting" });
    timer.current = window.setTimeout(() => {
      update({ status: "ready" });
      cooldown.start();
      toast("Email resent");
    }, RESEND_DELAY);
  };
  const onChangeEmail = () => update({ changeOpen: true, draft: local.email });
  const onChangeOpenChange = (open: boolean) => update({ changeOpen: open });
  const onDraftChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ draft: event.target.value });
  const canSendToDraft = EMAIL_PATTERN.test(local.draft.trim());
  const onDraftSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSendToDraft) return;
    const email = local.draft.trim();
    update({ email, changeOpen: false, status: "ready" });
    cooldown.start();
    toast(`Link sent to ${email}`);
  };

  return {
    email: local.email,
    draft: local.draft,
    canSendToDraft,
    resending: local.status === "submitting",
    resendFailed: local.status === "error",
    coolingDown: cooldown.coolingDown,
    resendLabel: cooldown.label,
    inboxOpen: local.inboxOpen,
    changeOpen: local.changeOpen,
    onBack,
    onOpenInbox,
    onInboxOpenChange,
    onResend,
    onChangeEmail,
    onChangeOpenChange,
    onDraftChange,
    onDraftSubmit,
  };
}
