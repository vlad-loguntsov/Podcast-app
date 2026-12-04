import type { ChangeEventHandler, MouseEventHandler } from "react";

export type LibraryHeaderProps = {
  /** The search field replaces the title. */
  searching: boolean;
  query: string;
  onQueryChange: ChangeEventHandler<HTMLInputElement>;
  onClear: MouseEventHandler<HTMLButtonElement>;
  onOpenSearch: () => void;
  onCancel: () => void;
};
