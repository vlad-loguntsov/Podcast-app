import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { toast } from "sonner";
import { getPasswordStrength } from "@/shared/ui/passwordStrength";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useGoBack } from "@/shared/hooks/useGoBack";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";

const WRONG_PASSWORD = "That’s not your current password. Try again.";

/** Simulated server round trip, so "Saving…" is visible. */
const SAVE_DELAY_MS = 700;
const TOAST_AFTER_BACK_MS = 150;

/**
 * Change password: current + new with a live strength meter. Save is enabled
 * once the current password is filled and the new one meets all three rules.
 */
export function useChangePasswordScreen({
  variant,
  currentPasswordAccepted,
  prefill,
  nowPlaying,
}: {
  variant: string;
  currentPasswordAccepted: boolean;
  prefill?: { current: string; next: string };
  nowPlaying: PlaybackState;
}) {
  useDarkFirst();
  const goBack = useGoBack("/settings");
  const { mini } = useMiniPlayback(nowPlaying);

  const [current, setCurrent] = useState(prefill?.current ?? "");
  const [next, setNext] = useState(prefill?.next ?? "");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [saving, setSaving] = useState(false);
  // The error state opens with the wrong-password message, for review.
  const [currentError, setCurrentError] = useState(
    prefill ? WRONG_PASSWORD : undefined,
  );
  // Switching the preview state in the DevBar resets the form to that state.
  const [shownVariant, setShownVariant] = useState(variant);
  if (variant !== shownVariant) {
    setShownVariant(variant);
    setCurrent(prefill?.current ?? "");
    setNext(prefill?.next ?? "");
    setCurrentError(prefill ? WRONG_PASSWORD : undefined);
  }

  // Leaving mid-save cancels it: no Back (and no toast) later from another
  // page. The success toast is scheduled only after Back, for the Settings
  // page, so it is meant to outlive this one and isn't cleared.
  const saveTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  const strength = getPasswordStrength(next);

  const canSave = current.length > 0 && strength.acceptable && !saving;

  const onCurrentChange = (event: ChangeEvent<HTMLInputElement>) => {
    setCurrent(event.target.value);
    setCurrentError(undefined);
  };
  const onNextChange = (event: ChangeEvent<HTMLInputElement>) =>
    setNext(event.target.value);
  const toggleShowCurrent = () => setShowCurrent((value) => !value);
  const toggleShowNext = () => setShowNext((value) => !value);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave) return;
    setSaving(true);
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      setSaving(false);
      if (!currentPasswordAccepted) {
        setCurrentError(WRONG_PASSWORD);
        return;
      }
      console.log("change password: dev wires the real request");
      goBack();
      // After the page change, so the Settings toaster shows it.
      window.setTimeout(
        () => toast("Password changed. We sent you an email about it."),
        TOAST_AFTER_BACK_MS,
      );
    }, SAVE_DELAY_MS);
  };

  return {
    current,
    next,
    showCurrent,
    showNext,
    currentError,
    strength,
    canSave,
    saving,
    onCurrentChange,
    onNextChange,
    toggleShowCurrent,
    toggleShowNext,
    save,
    goBack,
    mini,
  };
}
