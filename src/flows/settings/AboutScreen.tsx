import {
  FileTextIcon,
  ShieldCheckIcon,
  TagIcon,
  WaveformIcon,
} from "@phosphor-icons/react";
import { AppScreen } from "@/shared/ui/AppScreen";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Heading, Text } from "@/shared/ui/typography";
import { SettingsGroup } from "./SettingsGroup";
import { SettingsLinkRow } from "./SettingsLinkRow";
import { useAboutScreen } from "./useAboutScreen";
import { useAboutScreenData } from "./useAboutScreenData";

export default function AboutScreen() {
  const data = useAboutScreenData();
  const ui = useAboutScreen({ nowPlaying: data.nowPlaying });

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
      <ScreenHeader title="About" onBack={ui.goBack} sticky />
      <div className="flex flex-col gap-6 px-4 pt-4">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="grid size-20 place-items-center rounded-xl bg-primary text-primary-foreground">
            <WaveformIcon weight="fill" className="size-10" />
          </span>
          <div className="flex flex-col gap-1">
            <Heading level={2} as="h2">
              {data.appName}
            </Heading>
            <Text variant="muted">{data.tagline}</Text>
          </div>
        </div>
        <SettingsGroup>
          <SettingsLinkRow
            icon={TagIcon}
            label="Version"
            value={data.version}
          />
          <SettingsLinkRow
            icon={FileTextIcon}
            label="Terms of Service"
            to="/settings/legal/terms"
          />
          <SettingsLinkRow
            icon={ShieldCheckIcon}
            label="Privacy Policy"
            to="/settings/legal/privacy"
          />
        </SettingsGroup>
        <Text variant="small" className="px-4 text-center">
          {data.credits}
        </Text>
      </div>
    </AppScreen>
  );
}
