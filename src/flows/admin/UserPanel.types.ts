import type { OpenUser } from "./adminUser";

export type UserPanelProps = {
  user: OpenUser;
  onClose: () => void;
  /** Blocks (after a question) or unblocks. */
  onBlockAction: () => void;
  onDismiss: () => void;
};
