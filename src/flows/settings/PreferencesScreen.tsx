import { SlidersHorizontalIcon } from "@phosphor-icons/react";
import { AppScreen } from "@/shared/ui/AppScreen";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { TuneWaveSheet } from "@/shared/ui/TuneWaveSheet";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { CuratedPicksNote } from "./CuratedPicksNote";
import { SettingsGroup } from "./SettingsGroup";
import { SettingsLinkRow } from "./SettingsLinkRow";
import { SettingsSkeleton } from "./SettingsSkeleton";
import { SettingsSwitchRow } from "./SettingsSwitchRow";
import { usePreferencesScreen } from "./usePreferencesScreen";
import { usePreferencesScreenData } from "./usePreferencesScreenData";

export default function PreferencesScreen() {
  const data = usePreferencesScreenData();
  const ui = usePreferencesScreen({
    teams: data.teams,
    shows: data.shows,
    topics: data.topics,
    wave: data.wave,
    nowPlaying: data.nowPlaying,
  });

  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
        />
      }
    >
      <ScreenHeader title="Your teams and topics" onBack={ui.goBack} sticky />
      <div className="flex flex-col gap-6 px-4 pt-2">
        {data.status === "loading" && <SettingsSkeleton />}
        {data.status === "error" && (
          <ErrorState
            title="Couldn't load your preferences"
            onRetry={ui.retry}
          />
        )}
        {data.status === "ready" && (
          <>
            {ui.nothingOn && <CuratedPicksNote onBrowse={ui.browseTeams} />}
            <SettingsGroup title="Your wave">
              <SettingsLinkRow
                icon={SlidersHorizontalIcon}
                label="Tune your wave"
                description={ui.waveSummary}
                onSelect={ui.openTune}
              />
            </SettingsGroup>
            <SettingsGroup title="Teams">
              {ui.teamRows.map((row) => (
                <SettingsSwitchRow
                  key={row.id}
                  id={row.id}
                  label={row.name}
                  description={row.detail}
                  media={
                    <EntityThumb
                      kind="team"
                      src={row.image}
                      monogram={row.monogram}
                      icon={row.icon}
                      size="sm"
                    />
                  }
                  checked={row.following}
                  onToggle={ui.toggleTeam}
                />
              ))}
            </SettingsGroup>
            <SettingsGroup title="Shows">
              {ui.showRows.map((row) => (
                <SettingsSwitchRow
                  key={row.id}
                  id={row.id}
                  label={row.name}
                  description={row.detail}
                  media={
                    <EntityThumb
                      kind="show"
                      src={row.image}
                      monogram={row.monogram}
                      icon={row.icon}
                      size="sm"
                    />
                  }
                  checked={row.following}
                  onToggle={ui.toggleShow}
                />
              ))}
            </SettingsGroup>
            <SettingsGroup title="Topics">
              {ui.topicRows.map((row) => (
                <SettingsSwitchRow
                  key={row.id}
                  id={row.id}
                  label={row.name}
                  description={row.detail}
                  media={
                    <EntityThumb
                      kind="topic"
                      src={row.image}
                      monogram={row.monogram}
                      icon={row.icon}
                      size="sm"
                    />
                  }
                  checked={row.following}
                  onToggle={ui.toggleTopic}
                />
              ))}
            </SettingsGroup>
          </>
        )}
      </div>
      <TuneWaveSheet {...ui.tuneSheet} />
    </AppScreen>
  );
}
