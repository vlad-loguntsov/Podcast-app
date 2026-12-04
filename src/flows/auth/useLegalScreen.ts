import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import { useRetry } from "@/flows/_shell/useRetry";
import { useGoBack } from "@/shared/hooks/useGoBack";

/** Legal page: Back (to where it was opened, else Welcome) and Retry. */
export function useLegalScreen() {
  useDarkFirst();
  const onBack = useGoBack("/welcome");
  const onRetry = useRetry();
  return { onBack, onRetry };
}
