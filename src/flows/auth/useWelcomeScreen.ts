import { useDarkFirst } from "@/flows/_shell/useDarkFirst";

/** Welcome has no local state: every control is a link. */
export function useWelcomeScreen() {
  useDarkFirst();
}
