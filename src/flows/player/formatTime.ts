/** Seconds → "m:ss" (or "h:mm:ss"), as on the seek bar. */
export function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const hourCount = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, "0");
  return hourCount
    ? `${hourCount}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}
