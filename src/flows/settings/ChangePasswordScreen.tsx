import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { AppScreen } from "@/shared/ui/AppScreen";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { PasswordField } from "@/shared/ui/PasswordField";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Text } from "@/shared/ui/typography";
import { useChangePasswordScreen } from "./useChangePasswordScreen";
import { useChangePasswordScreenData } from "./useChangePasswordScreenData";

export default function ChangePasswordScreen() {
  const data = useChangePasswordScreenData();
  const ui = useChangePasswordScreen({
    variant: data.variant,
    currentPasswordAccepted: data.currentPasswordAccepted,
    prefill: data.prefill,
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
      <ScreenHeader title="Change password" onBack={ui.goBack} sticky />
      <form onSubmit={ui.save} className="flex flex-col gap-6 px-4 pt-2">
        <Text variant="muted">We’ll email you when your password changes.</Text>
        <FieldGroup className="gap-5">
          <PasswordField
            id="current-password"
            label="Current password"
            value={ui.current}
            onChange={ui.onCurrentChange}
            visible={ui.showCurrent}
            onToggleVisible={ui.toggleShowCurrent}
            autoComplete="current-password"
            error={ui.currentError}
          />
          <PasswordField
            id="new-password"
            label="New password"
            value={ui.next}
            onChange={ui.onNextChange}
            visible={ui.showNext}
            onToggleVisible={ui.toggleShowNext}
            autoComplete="new-password"
            strength={ui.strength}
          />
        </FieldGroup>
        <Button
          type="submit"
          size="cta"
          disabled={!ui.canSave}
          className="w-full"
        >
          {ui.saving && <Spinner data-icon="inline-start" />}
          {ui.saving ? "Saving…" : "Save"}
        </Button>
      </form>
    </AppScreen>
  );
}
