import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { useAdminSignInScreenData } from "./useAdminSignInScreenData";

type Data = ReturnType<typeof useAdminSignInScreenData>;
type Local = Data & { seed: Data; visible: boolean };

const SUBMIT_DELAY = 700;

/** Admin sign in: a simulated submit that lands on Users. */
export function useAdminSignInScreen(data: Data) {
  useDarkFirst();
  const navigate = useNavigate();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const initial: Local = { ...data, seed: data, visible: false };
  const [stored, setStored] = useState<Local>(initial);
  const local = stored.seed === data ? stored : initial;
  const update = (patch: Partial<Local>) => setStored({ ...local, ...patch });

  const submitting = local.status === "submitting";
  const canSubmit =
    local.email.includes("@") && local.password.length > 0 && !submitting;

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
      () => void navigate({ to: "/admin/users" }),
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
      ? "Wrong email or password. Try again."
      : undefined,
    failed: local.status === "error",
    onEmailChange,
    onPasswordChange,
    onToggleVisible,
    onSubmit,
  };
}
