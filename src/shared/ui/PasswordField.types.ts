import type { ChangeEvent } from "react";
import type { PasswordStrength } from "./passwordStrength";

export type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  /** Show the characters instead of dots. */
  visible: boolean;
  autoComplete: "current-password" | "new-password";
  /** Shown under the field and marks it invalid. */
  error?: string;
  /** From getPasswordStrength(): adds the meter, verdict and rule checklist. */
  strength?: PasswordStrength;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onToggleVisible: () => void;
};
