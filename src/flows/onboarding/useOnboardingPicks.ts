import { useState } from "react";
import type { OnboardingData } from "./useOnboardingScreenData";

const toggled = (list: string[], id: string) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

/**
 * What the user has chosen so far: leagues, teams (in pick order, which is
 * the deck order), shows, alert switches and the team search. Saving the
 * picks is a developer's job; here they live only while the wizard is open.
 */
export function useOnboardingPicks(data: OnboardingData) {
  const [leagueIds, setLeagueIds] = useState(data.start.leagueIds);
  const [teamIds, setTeamIds] = useState(data.start.teamIds);
  const [showIds, setShowIds] = useState(data.start.showIds);
  const [alerts, setAlerts] = useState<Record<string, boolean>>({});
  /** Teams whose daily show was already offered (Back keeps the fan's choice). */
  const [offered, setOffered] = useState<string[]>([]);
  const [query, setQuery] = useState(data.start.query);

  return {
    leagueIds,
    teamIds,
    showIds,
    alerts,
    query,
    setQuery,
    toggleLeague: (id: string) => setLeagueIds((list) => toggled(list, id)),
    toggleTeam: (id: string) => setTeamIds((list) => toggled(list, id)),
    toggleShow: (id: string) => setShowIds((list) => toggled(list, id)),
    setAlert: (id: string, on: boolean) =>
      setAlerts((current) => ({ ...current, [id]: on })),
    /** Entering Shows: each picked team's daily show starts selected. */
    preselectDailyShows: () => {
      setOffered(teamIds);
      setShowIds((list) => [
        ...list,
        ...data.shows
          .filter(
            (show) =>
              show.daily &&
              show.teamId &&
              teamIds.includes(show.teamId) &&
              !offered.includes(show.teamId) &&
              !list.includes(show.id),
          )
          .map((show) => show.id),
      ]);
    },
    /** A new preview state: start from its picks. */
    reset: (next: OnboardingData) => {
      setLeagueIds(next.start.leagueIds);
      setTeamIds(next.start.teamIds);
      setShowIds(next.start.showIds);
      setAlerts({});
      setOffered([]);
      setQuery(next.start.query);
    },
  };
}
