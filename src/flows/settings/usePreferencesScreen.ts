import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useDarkFirst } from "@/flows/_shell/useDarkFirst";
import type { PreferenceRow } from "./preferenceRow";
import { useGoBack } from "@/shared/hooks/useGoBack";
import {
  useMiniPlayback,
  type PlaybackState,
} from "@/shared/hooks/useMiniPlayback";
import { useRetry } from "@/flows/_shell/useRetry";
import { useTuneWave } from "@/shared/hooks/useTuneWave";
import type { WaveSource } from "@/shared/ui/waveTuning";

type Kind = "team" | "show" | "topic";

/**
 * Preferences behaviour: switches change following in place (rows don't
 * jump), and the curated-picks note shows while nothing is on. Your wave
 * (T-040): one row opens the same Tune your wave sheet as Home, with Save;
 * its second line sums up the saved tuning.
 */
export function usePreferencesScreen({
  teams,
  shows,
  topics,
  wave,
  nowPlaying,
}: {
  teams: PreferenceRow[];
  shows: PreferenceRow[];
  topics: PreferenceRow[];
  wave: WaveSource;
  nowPlaying: PlaybackState;
}) {
  useDarkFirst();
  const navigate = useNavigate();
  const goBack = useGoBack("/settings");
  const retry = useRetry();
  const { mini } = useMiniPlayback(nowPlaying);
  // Switches flipped in this visit, by "kind:id"; the rest come from data.
  const [changes, setChanges] = useState<Record<string, boolean>>({});

  const withChanges = (kind: Kind, rows: PreferenceRow[]) =>
    rows.map((row) => ({
      ...row,
      following: changes[`${kind}:${row.id}`] ?? row.following,
    }));
  const flip = (kind: Kind) => (id: string, checked: boolean) =>
    setChanges((current) => ({ ...current, [`${kind}:${id}`]: checked }));

  const teamRows = withChanges("team", teams);
  const showRows = withChanges("show", shows);
  const topicRows = withChanges("topic", topics);
  const nothingOn = ![...teamRows, ...showRows, ...topicRows].some(
    (row) => row.following,
  );

  const browseTeams = () => void navigate({ to: "/browse" });
  const tune = useTuneWave(wave, { action: "save" });
  // "Game recap off · Balanced · Any length": a line may wrap only between
  // the parts, never inside one ("Deep / dives").
  const waveSummary = [
    tune.summary.teamsAndTopics,
    tune.summary.mix,
    tune.summary.length,
  ]
    .map((part) => part.replaceAll(" ", "\u00a0"))
    .join(" · ");

  return {
    teamRows,
    showRows,
    topicRows,
    toggleTeam: flip("team"),
    toggleShow: flip("show"),
    toggleTopic: flip("topic"),
    nothingOn,
    browseTeams,
    waveSummary,
    openTune: tune.openSheet,
    tuneSheet: tune.sheet,
    goBack,
    retry,
    mini,
  };
}
