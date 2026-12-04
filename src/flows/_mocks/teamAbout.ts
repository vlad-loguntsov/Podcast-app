// Team About sheet data (T-030): derived from the catalog team record. Fictional data only.

import { cityById, leagueById } from "./catalog";
import type { Show, Team } from "./catalogTypes";

/** About sheet of a team: the story after the founding line, three facts and in-app links. */
export const teamAbout = (
  team: Team,
  teamShows: Show[],
): {
  story: string;
  facts: { label: string; value: string }[];
  links: {
    id: string;
    label: string;
    meta: string;
    image?: string;
    round: boolean;
    to: string;
  }[];
} => {
  const league = leagueById(team.leagueId);
  const city = team.cityId ? cityById(team.cityId) : undefined;
  const dailyShow = teamShows.find((show) => show.daily);
  const founded = /Founded (\d{4})/.exec(team.about)?.[1];
  const titles = team.achievements
    .map((line) => /^(\d+) league titles?/.exec(line)?.[1])
    .find(Boolean);
  return {
    story: team.about.replace(/^Founded[^.]*\.\s*/, "") || team.about,
    facts: [
      ...(founded ? [{ label: "Founded", value: founded }] : []),
      { label: "League titles", value: titles ?? "0" },
      { label: "Shows", value: String(teamShows.length) },
    ],
    links: [
      ...(dailyShow
        ? [
            {
              id: dailyShow.id,
              label: dailyShow.title,
              meta: "Daily show",
              image: dailyShow.cover,
              round: false,
              to: `/shows/${dailyShow.id}`,
            },
          ]
        : []),
      ...(league
        ? [
            {
              id: league.id,
              label: league.name,
              meta: "League",
              image: league.logo,
              round: true,
              to: `/browse/leagues/${league.id}`,
            },
          ]
        : []),
      ...(city
        ? [
            {
              id: city.id,
              label: city.name,
              meta: "City",
              image: city.image,
              round: true,
              to: `/browse/cities/${city.id}`,
            },
          ]
        : []),
    ],
  };
};
