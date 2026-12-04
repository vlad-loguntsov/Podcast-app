import {
  BellSlashIcon,
  HouseIcon,
  WaveformIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { UnfollowKind } from "./UnfollowSheet.types";

export type UnfollowConsequence = { id: string; icon: Icon; text: string };

/**
 * What unfollowing changes for the fan, per kind, in the app's Terms (Home
 * feed, Wave, notifications as Settings names them). Concrete on purpose:
 * the sheet has to say what the fan loses, not "it will be removed".
 */
export const unfollowConsequences: Record<UnfollowKind, UnfollowConsequence[]> =
  {
    team: [
      {
        id: "feed",
        icon: HouseIcon,
        text: "Its episodes, news and shorts leave your Home feed",
      },
      {
        id: "wave",
        icon: WaveformIcon,
        text: "Your Wave stops picking its episodes",
      },
      {
        id: "alerts",
        icon: BellSlashIcon,
        text: "No more notifications for its games, news or new episodes",
      },
    ],
    show: [
      {
        id: "feed",
        icon: HouseIcon,
        text: "New episodes leave your Home feed",
      },
      {
        id: "wave",
        icon: WaveformIcon,
        text: "Your Wave stops picking this show",
      },
      {
        id: "alerts",
        icon: BellSlashIcon,
        text: "No more notifications for new episodes",
      },
    ],
    host: [
      {
        id: "feed",
        icon: HouseIcon,
        text: "Their episodes leave your Home feed",
      },
      {
        id: "wave",
        icon: WaveformIcon,
        text: "Your Wave stops picking their episodes",
      },
      {
        id: "alerts",
        icon: BellSlashIcon,
        text: "No more notifications when they post",
      },
    ],
  };
