import {
  BellIcon,
  FileTextIcon,
  HeartIcon,
  InfoIcon,
  LifebuoyIcon,
  LockKeyIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { AppScreen } from "@/shared/ui/AppScreen";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { StreakChip } from "@/shared/ui/StreakChip";
import { StreakSheet } from "@/shared/ui/StreakSheet";
import { Text } from "@/shared/ui/typography";
import { DeleteAccountDialog } from "./DeleteAccountDialog";
import { LogOutDialog } from "./LogOutDialog";
import { ProfileBlock } from "./ProfileBlock";
import { ProfilePictureSheet } from "./ProfilePictureSheet";
import { SettingsGroup } from "./SettingsGroup";
import { SettingsLinkRow } from "./SettingsLinkRow";
import { SettingsSkeleton } from "./SettingsSkeleton";
import { useSettingsScreen } from "./useSettingsScreen";
import { useSettingsScreenData } from "./useSettingsScreenData";

export default function SettingsScreen() {
  const data = useSettingsScreenData();
  const ui = useSettingsScreen({
    avatar: data.profile.avatar,
    samplePhoto: data.samplePhoto,
    nowPlaying: data.nowPlaying,
  });

  return (
    <AppScreen
      tab="settings"
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
        />
      }
    >
      <ScreenHeader
        title="Settings"
        sticky
        right={<StreakChip days={data.streakDays} onClick={ui.openStreak} />}
      />
      <div className="flex flex-col gap-6 px-4 pt-2">
        {data.status === "loading" && <SettingsSkeleton withProfile />}
        {data.status === "error" && (
          <ErrorState title="Couldn't load your settings" onRetry={ui.retry} />
        )}
        {data.status === "ready" && (
          <>
            <ProfileBlock
              name={data.profile.name}
              initials={data.profile.initials}
              email={data.profile.email}
              avatar={ui.currentAvatar}
              onEditPhoto={ui.openPicture}
            />
            <SettingsGroup title="Preferences">
              <SettingsLinkRow
                icon={HeartIcon}
                label="Your teams and topics"
                to="/settings/preferences"
              />
              <SettingsLinkRow
                icon={BellIcon}
                label="Notifications"
                to="/settings/notifications"
              />
            </SettingsGroup>
            <SettingsGroup title="Account">
              <SettingsLinkRow
                icon={LockKeyIcon}
                label="Change password"
                to="/settings/change-password"
              />
              <SettingsLinkRow
                icon={LifebuoyIcon}
                label="Support"
                to="/settings/support"
              />
            </SettingsGroup>
            <SettingsGroup title="Legal">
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
              <SettingsLinkRow
                icon={InfoIcon}
                label="About"
                to="/settings/about"
              />
            </SettingsGroup>
            <div className="flex flex-col items-center gap-1">
              <Button
                variant="soft"
                size="cta"
                onClick={ui.openLogOut}
                className="w-full"
              >
                Log out
              </Button>
              <Button
                variant="plain"
                onClick={ui.openDelete}
                className="h-11 text-destructive"
              >
                Delete account
              </Button>
              <Text variant="small" className="text-subtle-foreground">
                {`Version ${data.version}`}
              </Text>
            </div>
          </>
        )}
      </div>
      <ProfilePictureSheet
        open={ui.pictureOpen}
        onOpenChange={ui.onPictureOpenChange}
        initials={data.profile.initials}
        avatar={ui.currentAvatar}
        onTakePhoto={ui.setPhoto}
        onChoosePhoto={ui.setPhoto}
        onRemovePhoto={ui.removePhoto}
      />
      <LogOutDialog
        open={ui.logOutOpen}
        onOpenChange={ui.setLogOutOpen}
        email={data.profile.email}
        avatar={ui.currentAvatar}
        initials={data.profile.initials}
        onConfirm={ui.goToWelcome}
      />
      <DeleteAccountDialog
        open={ui.deleteOpen}
        onOpenChange={ui.setDeleteOpen}
        avatar={ui.currentAvatar}
        initials={data.profile.initials}
        onConfirm={ui.goToWelcome}
      />
      <StreakSheet
        open={ui.streakOpen}
        onOpenChange={ui.setStreakOpen}
        days={data.streakDays}
        streak={data.streak}
        onPlayToday={ui.playToday}
      />
    </AppScreen>
  );
}
