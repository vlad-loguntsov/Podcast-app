import type { ChangeEvent } from "react";
import type { OpenUser } from "./adminUser";

export type BlockUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: OpenUser;
  reason: string;
  /** A reason is written. */
  canBlock: boolean;
  onReasonChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onConfirm: () => void;
};
