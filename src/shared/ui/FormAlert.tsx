import { WarningCircleIcon } from "@phosphor-icons/react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/**
 * Error banner of a form (auth, admin sign-in): a soft destructive fill, no outline, so
 * it reads as a message and not as another field.
 */
export function FormAlert({
  title,
  description = "Check your connection and try again.",
}: {
  title: string;
  description?: string;
}) {
  return (
    <Alert variant="soft-destructive">
      <WarningCircleIcon weight="fill" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  );
}
