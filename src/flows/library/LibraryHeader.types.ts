import type { ChangeEventHandler, MouseEventHandler } from "react";

export type LibraryHeaderProps = {
  /** The library is loaded, so it can be searched. */
  canSearch: boolean;
  /** The search field replaces the title. */
  searching: boolean;
  query: string;
  onQueryChange: ChangeEventHandler<HTMLInputElement>;
  onClear: MouseEventHandler<HTMLButtonElement>;
  onSearchFocus: () => void;
  onSearchBlur: () => void;
  onOpenSearch: () => void;
  onCancel: () => void;
};
