import {
  GearSixIcon,
  HouseIcon,
  LightningIcon,
  MagnifyingGlassIcon,
  StackIcon,
} from "@phosphor-icons/react";
import type { TabBarItem } from "./TabBar.types";

/** Tab order and icons by meaning (PD-27 Home layout update). */
export const tabBarItems: TabBarItem[] = [
  { id: "home", label: "Home", to: "/home", icon: HouseIcon },
  {
    id: "browse",
    label: "Browse",
    to: "/browse",
    reselectTo: "/browse/search",
    icon: MagnifyingGlassIcon,
  },
  { id: "shorts", label: "Shorts", to: "/shorts", icon: LightningIcon },
  { id: "library", label: "Library", to: "/library", icon: StackIcon },
  { id: "settings", label: "Settings", to: "/settings", icon: GearSixIcon },
];
