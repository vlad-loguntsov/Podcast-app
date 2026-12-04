import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import {
  preferencesMocks,
  settingsNowPlaying,
  type PreferenceItem,
} from "@/flows/_mocks/settings";
import type { PreferenceRow } from "./preferenceRow";
import { topicIcon } from "./topicIcons";

const toRow = ({ icon, ...item }: PreferenceItem): PreferenceRow => ({
  ...item,
  icon: icon ? topicIcon(icon) : undefined,
});

/**
 * Teams, shows and topics with their following state (E2-2, E3-1), and the
 * fan's wave with its saved tuning (the same one Home's Tune sheet keeps).
 */
export function usePreferencesScreenData() {
  const variant = usePreviewVariant();
  const data = preferencesMocks[variant] ?? preferencesMocks.default;
  return {
    status: data.status,
    teams: data.teams.map(toRow),
    shows: data.shows.map(toRow),
    topics: data.topics.map(toRow),
    wave: data.wave,
    nowPlaying: settingsNowPlaying,
  };
}
