import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { FormAlert } from "@/shared/ui/FormAlert";
import { PasswordField } from "@/shared/ui/PasswordField";
import { useSignInScreen } from "./useSignInScreen";
import { useSignInScreenData } from "./useSignInScreenData";

/**
 * Sign in with email (E1-7, E1-10): email and password, with Forgot
 * password next to the password and Create account for new fans. Apple and
 * Google fans sign in from Welcome (PO decision 2026-12-03).
 */
export default function SignInScreen() {
  const data = useSignInScreenData();
  const ui = useSignInScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <form
        onSubmit={ui.onSubmit}
        noValidate
        className="flex flex-1 flex-col px-6"
      >
        <Heading level={1} className="pt-2 pb-6">
          Sign in
        </Heading>
        <FieldGroup className="gap-5">
          <Field data-invalid={ui.passwordError ? true : undefined}>
            <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
            <Input
              id="sign-in-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={ui.email}
              onChange={ui.onEmailChange}
              aria-invalid={ui.passwordError ? true : undefined}
              variant="soft"
            />
          </Field>
          <div className="flex flex-col gap-2">
            <PasswordField
              id="sign-in-password"
              label="Password"
              value={ui.password}
              visible={ui.visible}
              autoComplete="current-password"
              error={ui.passwordError}
              onChange={ui.onPasswordChange}
              onToggleVisible={ui.onToggleVisible}
            />
            <Link
              to="/forgot-password"
              className="press-control self-end rounded-full px-1 py-1 transition-transform"
            >
              <Text
                as="span"
                className="text-foreground underline underline-offset-2"
              >
                Forgot password?
              </Text>
            </Link>
          </div>
        </FieldGroup>
        <div className="mt-auto flex flex-col gap-4 pt-8">
          {ui.failed && <FormAlert title="Couldn't sign you in" />}
          <Button type="submit" size="cta" disabled={!ui.canSubmit}>
            {ui.submitting && <Spinner data-icon="inline-start" />}
            {ui.submitting ? "Signing in…" : "Sign in"}
          </Button>
          <Text variant="muted" className="text-center">
            New here?{" "}
            <Link
              to="/sign-up"
              className="text-foreground underline underline-offset-2"
            >
              Create account
            </Link>
          </Text>
        </div>
      </form>
    </AuthFrame>
  );
}
