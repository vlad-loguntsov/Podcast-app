import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import {
  isBlockedAccount,
  type useSignInScreenData,
} from "./useSignInScreenData";
import { useGoBack } from "@/shared/hooks/useGoBack";

type Data = ReturnType<typeof useSignInScreenData>;
type Local = Data & { seed: Data; visible: boolean };

const SUBMIT_DELAY = 900;
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/u;

/**
 * Sign in (E1-7…E1-10): email and password with a simulated submit that
 * lands on Home. A blocked account lands on Your account is blocked.
 */
export function useSignInScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const initial: Local = { ...data, seed: data, visible: false };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === data ? stored : initial;
  const update = (patch: Partial<Local>) =>
    setStored((previous) => ({
      ...(previous.seed === data ? previous : initial),
      ...patch,
    }));

  const submitting = local.status === "submitting";
  const canSubmit =
    EMAIL_PATTERN.test(local.email.trim()) &&
    local.password.length > 0 &&
    !submitting;

  const onBack = useGoBack("/sign-up");
  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ email: event.target.value, wrongPassword: false });
  const onPasswordChange = (event: ChangeEvent<HTMLInputElement>) =>
    update({ password: event.target.value, wrongPassword: false });
  const onToggleVisible = () => update({ visible: !local.visible });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    update({ status: "submitting", wrongPassword: false });
    timer.current = window.setTimeout(
      () =>
        void navigate({
          to: isBlockedAccount(local.email) ? "/account-blocked" : "/home",
        }),
      SUBMIT_DELAY,
    );
  };

  return {
    email: local.email,
    password: local.password,
    visible: local.visible,
    submitting,
    canSubmit,
    passwordError: local.wrongPassword
      ? "Wrong email or password. Try again or reset your password."
      : undefined,
    failed: local.status === "error",
    onBack,
    onEmailChange,
    onPasswordChange,
    onToggleVisible,
    onSubmit,
  };
}
