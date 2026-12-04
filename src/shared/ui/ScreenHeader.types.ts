import type { ReactNode } from "react";

export type ScreenHeaderProps = {
  title: string;
  /** Shows the back chevron; the screen hook goes back to where the user came from. */
  onBack?: () => void;
  /** Right end: streak chip, avatar, ⋯ or similar. */
  right?: ReactNode;
  /** Keep the header pinned at the top while the screen scrolls. */
  sticky?: boolean;
};
