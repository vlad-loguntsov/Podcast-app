import type { Icon } from "@phosphor-icons/react";
import type { TileTone } from "./TileRail.types";

export type TileHeaderProps = {
  title: string;
  subtitle: string;
  tone: TileTone;
  badge?: string;
  image?: string;
  icon?: Icon;
  onBack: () => void;
};
