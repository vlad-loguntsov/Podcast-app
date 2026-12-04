import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { getPasswordStrength } from "@/shared/ui/passwordStrength";
import type { useSignUpScreenData } from "./useSignUpScreenData";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useSignUpScreenData>;
type Form = Data["form"];
type Local = Form & {
  seed: Form;
  visible: boolean;
  legalOpen: boolean;
  legalDoc: "terms" | "privacy";
};

const SUBMIT_DELAY = 900;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/u;

/**
 * Sign up with email (E1-3, E1-5, E1-6): field values, live strength,
 * the required agreement, the legal sheets and a simulated submit that
 * lands on Verify email.
 */
export function useSignUpScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const initial: Local = {
    ...data.form,
    seed: data.form,
    visible: false,
    legalOpen: false,
    legalDoc: "terms",
  };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === data.form ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === data.form ? previous : initial),
      ...patch,
    }));

  const strength = getPasswordStrength(local.password);
  const submitting = local.status === "submitting";
  const canSubmit =
    EMAIL_PATTERN.test(local.email.trim()) &&
    strength.acceptable &&
    local.agreed &&
    !local.emailTaken &&
    !submitting;

  const onBack = useGoBack("/welcome");
  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ email: event.target.value, emailTaken: false });
  const onPasswordChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ password: event.target.value });
  const onToggleVisible = () => update({ visible: !local.visible });
  const onAgreedChange = (checked: boolean | "indeterminate") =>
    update({ agreed: checked === true });
  const onOpenTerms = () => update({ legalOpen: true, legalDoc: "terms" });
  const onOpenPrivacy = () => update({ legalOpen: true, legalDoc: "privacy" });
  const onLegalOpenChange = (open: boolean) => update({ legalOpen: open });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    update({ status: "submitting" });
    timer.current = window.setTimeout(
      () => void navigate({ to: "/verify-email" }),
      SUBMIT_DELAY,
    );
  };

  return {
    email: local.email,
    password: local.password,
    agreed: local.agreed,
    visible: local.visible,
    strength,
    submitting,
    canSubmit,
    emailError: local.emailTaken
      ? "An account with this email already exists."
      : undefined,
    failed: local.status === "error",
    legalOpen: local.legalOpen,
    legalDocument: data.legal[local.legalDoc],
    onBack,
    onEmailChange,
    onPasswordChange,
    onToggleVisible,
    onAgreedChange,
    onOpenTerms,
    onOpenPrivacy,
    onLegalOpenChange,
    onSubmit,
  };
}
