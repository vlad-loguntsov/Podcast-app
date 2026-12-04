import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Heading, Text } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { FormAlert } from "@/shared/ui/FormAlert";
import { LegalSheet } from "./LegalSheet";
import { PasswordField } from "@/shared/ui/PasswordField";
import { useSignUpScreen } from "./useSignUpScreen";
import { useSignUpScreenData } from "./useSignUpScreenData";

/**
 * Sign up with email (E1-3, E1-5, E1-6): email, password with a live
 * strength meter, the required agreement with Terms and Privacy Policy.
 */
export default function SignUpScreen() {
  const data = useSignUpScreenData();
  const ui = useSignUpScreen(data);
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <form
        onSubmit={ui.onSubmit}
        noValidate
        className="flex flex-1 flex-col px-6"
      >
        <div className="flex flex-col gap-2 pt-2 pb-6">
          <Heading level={1}>Create account</Heading>
          <Text variant="muted">
            Already have an account?{" "}
            <Link
              to="/sign-in"
              className="rounded-sm text-foreground underline underline-offset-2 transition-opacity active:opacity-70"
            >
              Sign in
            </Link>
          </Text>
        </div>
        <FieldGroup className="gap-5">
          <Field data-invalid={ui.emailError ? true : undefined}>
            <FieldLabel htmlFor="sign-up-email">Email</FieldLabel>
            <Input
              id="sign-up-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={ui.email}
              onChange={ui.onEmailChange}
              aria-invalid={ui.emailError ? true : undefined}
              variant="soft"
            />
            {ui.emailError && (
              <FieldError>
                {ui.emailError}{" "}
                <Link
                  to="/sign-in"
                  className="text-foreground underline underline-offset-2"
                >
                  Sign in
                </Link>
              </FieldError>
            )}
          </Field>
          <PasswordField
            id="sign-up-password"
            label="Password"
            value={ui.password}
            visible={ui.visible}
            autoComplete="new-password"
            strength={ui.strength}
            onChange={ui.onPasswordChange}
            onToggleVisible={ui.onToggleVisible}
          />
          <Field orientation="horizontal" className="items-start gap-3">
            <Checkbox
              id="sign-up-agree"
              checked={ui.agreed}
              onCheckedChange={ui.onAgreedChange}
              size="lg"
              className="mt-0.5"
            />
            <FieldLabel htmlFor="sign-up-agree" className="block">
              I agree to the{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 align-baseline underline underline-offset-2"
                onClick={ui.onOpenTerms}
              >
                Terms
              </Button>{" "}
              and{" "}
              <Button
                type="button"
                variant="link"
                className="h-auto p-0 align-baseline underline underline-offset-2"
                onClick={ui.onOpenPrivacy}
              >
                Privacy Policy
              </Button>
            </FieldLabel>
          </Field>
        </FieldGroup>
        <div className="mt-auto flex flex-col gap-4 pt-8">
          {ui.failed && <FormAlert title="Couldn't create your account" />}
          <Button type="submit" size="cta" disabled={!ui.canSubmit}>
            {ui.submitting && <Spinner data-icon="inline-start" />}
            {ui.submitting ? "Creating account…" : "Create account"}
          </Button>
        </div>
      </form>
      <LegalSheet
        open={ui.legalOpen}
        document={ui.legalDocument}
        onOpenChange={ui.onLegalOpenChange}
      />
    </AuthFrame>
  );
}
