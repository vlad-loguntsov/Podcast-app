import { AppScreen } from "@/shared/ui/AppScreen";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Text } from "@/shared/ui/typography";
import { SettingsGroup } from "./SettingsGroup";
import { SettingsSwitchRow } from "./SettingsSwitchRow";
import { useNotificationsScreen } from "./useNotificationsScreen";
import { useNotificationsScreenData } from "./useNotificationsScreenData";

export default function NotificationsScreen() {
  const data = useNotificationsScreenData();
  const ui = useNotificationsScreen({
    settings: data.settings,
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
      <ScreenHeader title="Notifications" onBack={ui.goBack} sticky />
      <div className="flex flex-col gap-4 px-4 pt-2">
        <Text variant="muted" className="px-3.5">
          Choose what we tell you about. Changes apply right away.
        </Text>
        <SettingsGroup>
          {ui.settings.map((setting) => (
            <SettingsSwitchRow
              key={setting.id}
              id={setting.id}
              label={setting.label}
              description={setting.description}
              checked={setting.on}
              onToggle={ui.toggle}
            />
          ))}
        </SettingsGroup>
        <Text variant="small" className="px-3.5">
          Notifications also need to be allowed for this app in your phone’s
          settings.
        </Text>
      </div>
    </AppScreen>
  );
}
