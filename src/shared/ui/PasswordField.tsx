import {
  CheckCircleIcon,
  CircleIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@phosphor-icons/react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Progress } from "@/components/ui/progress";
import { Text } from "./typography";
import type { PasswordFieldProps } from "./PasswordField.types";

/**
 * Password input with a show/hide toggle. With `strength` it adds the live
 * meter (four segments, coloured by level), the level label with a hint and
 * the rule checklist (sign up, reset password, change password). Without it,
 * a plain field (sign in, current password).
 */
export function PasswordField({
  id,
  label,
  value,
  visible,
  autoComplete,
  error,
  strength,
  onChange,
  onToggleVisible,
}: PasswordFieldProps) {
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <InputGroup variant="soft">
        <InputGroupInput
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          className="px-4 compact:px-2.5"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            variant="plain"
            size="icon-sm"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={onToggleVisible}
          >
            {visible ? (
              <EyeSlashIcon weight="fill" />
            ) : (
              <EyeIcon weight="fill" />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {error && <FieldError>{error}</FieldError>}
      {strength && (
        <div
          data-level={strength.level}
          className="group/meter flex flex-col gap-2 pt-1"
        >
          <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
            {strength.segments.map((filled, index) => (
              <Progress
                key={index}
                value={filled ? 100 : 0}
                variant="strength"
              />
            ))}
          </div>
          <Text variant="small" aria-live="polite" className="min-h-[18px]">
            {strength.label && (
              <span className="text-foreground">{strength.label}</span>
            )}
            {strength.label && strength.hint && " · "}
            {strength.hint}
          </Text>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {strength.rules.map((rule) => (
              <li
                key={rule.label}
                className={`flex items-center gap-1.5 ${
                  rule.met ? "text-foreground" : "text-subtle-foreground"
                }`}
              >
                {rule.met ? (
                  <CheckCircleIcon
                    weight="fill"
                    className="size-4 text-chart-5"
                  />
                ) : (
                  <CircleIcon weight="bold" className="size-4" />
                )}
                <Text variant="small" as="span" className="text-current">
                  {rule.label}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Field>
  );
}
