import type { OpenUser, UserViolation } from "./adminUser";

export type UserNoticeProps = {
  status: OpenUser["status"];
  block: OpenUser["block"];
  violations: (UserViolation & { showLabel: string; onShow: () => void })[];
};
