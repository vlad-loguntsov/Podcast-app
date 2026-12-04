import {
  HeadphonesIcon,
  PlusCircleIcon,
  ShieldIcon,
  UserIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { UserEventType } from "./adminUser";

export const userEventIcon: Record<UserEventType, Icon> = {
  listening: HeadphonesIcon,
  follows: PlusCircleIcon,
  account: UserIcon,
  admin: ShieldIcon,
};
