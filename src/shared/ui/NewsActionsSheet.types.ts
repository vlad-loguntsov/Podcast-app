import type { NewsCoverData } from "./NewsCover.types";

export type NewsActionsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  headline: string;
  /** Under the headline: "Hawks · 1h ago". */
  meta: string;
  /** The story's photo; without it the header shows the generated cover. */
  image?: string;
  /** The generated cover (team, tone, glyph) for stories without a photo. */
  cover: NewsCoverData;
  /** Short team name for "Go to Hawks"; without it (a league story) the row is left out. */
  teamName?: string;
  /** Each action closes the sheet; the parent navigates or shows the toast. */
  onGoToTeam?: () => void;
  /** Opens the phone's share sheet with the story (or copies the link on desktop). */
  onShare: () => void;
  /** Hides the story from this list, with an Undo toast (D20). */
  onNotInterested: () => void;
};
