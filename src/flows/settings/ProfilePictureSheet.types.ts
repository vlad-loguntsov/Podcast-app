export type ProfilePictureSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initials: string;
  /** Current photo; without one the preview shows the initials and Remove is hidden. */
  avatar?: string;
  onTakePhoto: () => void;
  onChoosePhoto: () => void;
  onRemovePhoto: () => void;
};
