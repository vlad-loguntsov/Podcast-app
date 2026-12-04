import { useEffect, useState } from "react";

/** How long Resend stays disabled after an email went out. */
const COOLDOWN_SECONDS = 30;
const TICK = 1000;

/**
 * Resend cooldown for the "Check your inbox" screens: after an email is
 * sent, Resend is disabled for 30 seconds and counts down ("Resend in
 * 0:28"). It stops repeated emails and tells the user one was just sent.
 * `startOnArrival` starts the countdown on the first render (the user
 * arrives right after a new link was sent from another screen).
 */
export function useResendCooldown(startOnArrival = false) {
  const [endsAt, setEndsAt] = useState<number | null>(() =>
    startOnArrival ? Date.now() + COOLDOWN_SECONDS * TICK : null,
  );
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (endsAt === null) return undefined;
    const interval = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= endsAt) {
        setEndsAt(null);
      }
    }, TICK / 4);
    return () => window.clearInterval(interval);
  }, [endsAt]);

  const secondsLeft =
    endsAt === null ? 0 : Math.max(0, Math.ceil((endsAt - now) / TICK));
  const start = () => {
    const current = Date.now();
    setNow(current);
    setEndsAt(current + COOLDOWN_SECONDS * TICK);
  };
  const label =
    secondsLeft > 0
      ? `Resend in 0:${String(secondsLeft).padStart(2, "0")}`
      : "Resend email";

  return { coolingDown: secondsLeft > 0, label, start };
}
