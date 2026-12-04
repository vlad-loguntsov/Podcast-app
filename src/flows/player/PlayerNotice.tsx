import { InfoIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

/**
 * Banner of the player (PD-17): an error with the auto-skip countdown and
 * Retry, or the end-of-mix notice with Stop. One action, on the right.
 */
export function PlayerNotice({
  tone,
  title,
  description,
  actionLabel,
  onAction,
}: {
  tone: "error" | "info";
  title: string;
  description?: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <Alert
      variant={tone === "error" ? "glass-destructive" : "glass"}
      className="flex animate-in items-center gap-3 px-3 py-2.5 duration-300 fade-in slide-in-from-top-2"
    >
      {tone === "error" ? (
        <WarningCircleIcon weight="fill" className="size-5 shrink-0" />
      ) : (
        <InfoIcon weight="fill" className="size-5 shrink-0" />
      )}
      <div className="min-w-0 flex-1">
        <AlertTitle className="text-foreground">{title}</AlertTitle>
        {description && <AlertDescription>{description}</AlertDescription>}
      </div>
      <Button
        variant="soft"
        size="sm"
        onClick={onAction}
        className="h-8 shrink-0 px-3"
      >
        {actionLabel}
      </Button>
    </Alert>
  );
}
