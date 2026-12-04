import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { FormAlert } from "@/shared/ui/FormAlert";
import { PasswordField } from "@/shared/ui/PasswordField";
import { Heading, Text } from "@/shared/ui/typography";
import { useAdminSignInScreen } from "./useAdminSignInScreen";
import { useAdminSignInScreenData } from "./useAdminSignInScreenData";

/**
 * Admin sign in (E6-3): separate from the fan app and without sign-up,
 * because admins get their accounts from the company.
 */
export default function AdminSignInScreen() {
  const data = useAdminSignInScreenData();
  const ui = useAdminSignInScreen(data);
  return (
    <main
      data-admin
      className="grid min-h-dvh place-items-center bg-background p-6 text-foreground"
    >
      <form
        onSubmit={ui.onSubmit}
        noValidate
        className="flex w-full max-w-[320px] flex-col gap-6"
      >
        <div className="flex flex-col gap-1">
          <img
            src="/brand/app-mark.svg"
            alt=""
            className="mb-4 size-10 self-start"
          />
          <Heading level={2} as="h1">
            Admin sign in
          </Heading>
          <Text variant="muted">Use your work account.</Text>
        </div>
        <FieldGroup className="gap-5">
          <Field data-invalid={ui.passwordError ? true : undefined}>
            <FieldLabel htmlFor="admin-email">Work email</FieldLabel>
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={ui.email}
              onChange={ui.onEmailChange}
              aria-invalid={ui.passwordError ? true : undefined}
              variant="soft"
            />
          </Field>
          <PasswordField
            id="admin-password"
            label="Password"
            value={ui.password}
            visible={ui.visible}
            autoComplete="current-password"
            error={ui.passwordError}
            onChange={ui.onPasswordChange}
            onToggleVisible={ui.onToggleVisible}
          />
        </FieldGroup>
        {ui.failed && <FormAlert title="Couldn't sign you in" />}
        <Button type="submit" size="cta" disabled={!ui.canSubmit}>
          {ui.submitting && <Spinner data-icon="inline-start" />}
          {ui.submitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
