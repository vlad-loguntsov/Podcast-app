import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { FormAlert } from "@/shared/ui/FormAlert";
import { PasswordField } from "@/shared/ui/PasswordField";
import { useResetPasswordScreen } from "./useResetPasswordScreen";
import { useResetPasswordScreenData } from "./useResetPasswordScreenData";

/**
 * Set a new password (E1-10): where the reset link lands. One new password
 * with the live strength meter; saving signs the fan in.
 */
export default function ResetPasswordScreen() {
  const data = useResetPasswordScreenData();
  const ui = useResetPasswordScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <form
        onSubmit={ui.onSubmit}
        noValidate
        className="flex flex-1 flex-col px-6"
      >
        <div className="flex flex-col gap-2 pt-2 pb-6">
          <Heading level={1}>Set a new password</Heading>
          <Text variant="lead">
            For <span className="text-foreground">{ui.email}</span>
          </Text>
        </div>
        <PasswordField
          id="reset-password"
          label="New password"
          value={ui.password}
          visible={ui.visible}
          autoComplete="new-password"
          strength={ui.strength}
          onChange={ui.onPasswordChange}
          onToggleVisible={ui.onToggleVisible}
        />
        <div className="mt-auto flex flex-col gap-4 pt-8">
          {ui.failed && <FormAlert title="Couldn't save your password" />}
          <Button type="submit" size="cta" disabled={!ui.canSubmit}>
            {ui.submitting && <Spinner data-icon="inline-start" />}
            {ui.submitting ? "Saving…" : "Save and sign in"}
          </Button>
        </div>
      </form>
    </AuthFrame>
  );
}
