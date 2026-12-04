import type { ChangeEventHandler, MouseEventHandler } from "react";

export type SearchFieldProps = {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  /** Shows the clear button while the field has text. */
  onClear?: MouseEventHandler<HTMLButtonElement>;
  autoFocus?: boolean;
};
