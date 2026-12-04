// Sample props for Project stories. Data comes from the shared mock catalog,
// imported by the story files themselves (only stories and screen data hooks
// may import mocks).
import { TrendUpIcon } from "@phosphor-icons/react";
import type { TeamTagData } from "@/shared/ui/TeamTag.types";

export const topicTag: TeamTagData = {
  name: "Trade rumors",
  icon: TrendUpIcon,
};
