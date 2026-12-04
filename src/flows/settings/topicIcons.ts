import {
  CalendarDotsIcon,
  ChartLineUpIcon,
  FilmSlateIcon,
  HashIcon,
  ListNumbersIcon,
  MicrophoneIcon,
  type Icon,
} from "@phosphor-icons/react";

/** Catalog topic icon names (category.icon) to Phosphor icons. */
const icons: Record<string, Icon> = {
  CalendarDots: CalendarDotsIcon,
  ChartLineUp: ChartLineUpIcon,
  FilmSlate: FilmSlateIcon,
  ListNumbers: ListNumbersIcon,
  Microphone: MicrophoneIcon,
};

export const topicIcon = (name?: string): Icon =>
  (name && icons[name]) || HashIcon;
