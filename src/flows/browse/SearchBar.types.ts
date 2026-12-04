import type { ChangeEvent, FocusEvent } from "react";

export type SearchBarProps = {
  /** Search mode: Cancel shows. Off on Browse, where the field invites search. */
  searching: boolean;
  /** Focus the field on mount (the `/browse/search` deep link). */
  autoFocus?: boolean;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  /** Empties the field and returns to recent searches. */
  onClear: () => void;
  /** Leaves search: Browse comes back where it was. */
  onCancel: () => void;
  /** Focus entered the bar (the field or Cancel); focusing the field enters search. */
  onFocus?: (event: FocusEvent<HTMLDivElement>) => void;
  /** Focus left an element of the bar. */
  onBlur?: (event: FocusEvent<HTMLDivElement>) => void;
};
