import { DevBarPanel } from "./DevBarPanel";

export function DevBar() {
  if (!import.meta.env.DEV) return null;
  return <DevBarPanel />;
}
