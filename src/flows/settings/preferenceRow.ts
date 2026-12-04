import type { Icon } from "@phosphor-icons/react";

/** One team, show or topic on the preferences page, ready for its row. */
export type PreferenceRow = {
  id: string;
  name: string;
  /** Second line: league, team or what the topic covers. */
  detail: string;
  /** Round logo or show cover. */
  image?: string;
  /** Letter shown when there is no picture. */
  monogram: string;
  /** Topic icon (topics have no picture). */
  icon?: Icon;
  following: boolean;
};
