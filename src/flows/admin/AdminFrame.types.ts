import type { ReactNode } from "react";

export type AdminFrameProps = {
  account: { name: string; initials: string; email: string };
  onLogOut: () => void;
  children: ReactNode;
};
