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
import { getPasswordStrength } from "@/shared/ui/passwordStrength";
import type { useResetPasswordScreenData } from "./useResetPasswordScreenData";

type Data = ReturnType<typeof useResetPasswordScreenData>;
type Form = Data["form"];
type Local = Form & { seed: Form; visible: boolean };

const SUBMIT_DELAY = 900;

/**
 * Set a new password (E1-10): live strength, then a simulated save that
 * signs the fan in and lands on Home (SITEMAP §7b Q6). Back leads to
 * Sign in: the link came from an email, so there is no history.
 */
export function useResetPasswordScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const initial: Local = { ...data.form, seed: data.form, visible: false };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === data.form ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === data.form ? previous : initial),
      ...patch,
    }));

  const strength = getPasswordStrength(local.password);
  const submitting = local.status === "submitting";
  const canSubmit = strength.acceptable && !submitting;

  const onBack = () => void navigate({ to: "/sign-in" });
  const onPasswordChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ password: event.target.value });
  const onToggleVisible = () => update({ visible: !local.visible });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    update({ status: "submitting" });
    timer.current = window.setTimeout(() => {
      void navigate({ to: "/home" }).then(() => toast("Password saved"));
    }, SUBMIT_DELAY);
  };

  return {
    email: local.email,
    password: local.password,
    visible: local.visible,
    strength,
    submitting,
    canSubmit,
    failed: local.status === "error",
    onBack,
    onPasswordChange,
    onToggleVisible,
    onSubmit,
  };
}
