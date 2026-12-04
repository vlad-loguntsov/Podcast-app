import type { Icon } from "@phosphor-icons/react";

/**
 * A tag that names a team, league or topic. Teams carry a logo and an id (the
 * tag links to the team page); topics carry a Phosphor icon and no link.
 */
export type TeamTagData = {
  name: string;
  logo?: string;
  icon?: Icon;
  teamId?: string;
};
