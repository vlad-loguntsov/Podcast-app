import { FireIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { MetaTime } from "./MetaTime";

/**
 * App-wide listening streak in the header (PD-9, hi-fi .chip-btn): fire icon
 * and the number of days on the soft fill. Opens the streak sheet.
 */
export function StreakChip({
  days,
  onClick,
}: {
  days: number;
  onClick?: () => void;
}) {
  return (
    <Button
      variant="soft"
      aria-label={`Listening streak, ${days} days`}
      onClick={onClick}
      className="h-10 gap-1.5 pr-3.5 pl-3 text-muted-foreground [&_svg:not([class*='size-'])]:size-[18px]"
    >
      <FireIcon weight="fill" />
      <MetaTime>{days}</MetaTime>
    </Button>
  );
}
