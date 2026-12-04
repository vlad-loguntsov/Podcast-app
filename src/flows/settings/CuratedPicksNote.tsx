import { SparkleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

/**
 * Empty preferences (PD-27, E3-2): icon, text and a button. Explains that
 * the wave plays curated picks until the fan follows something.
 */
export function CuratedPicksNote({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Empty variant="card" className="px-5">
      <EmptyHeader>
        <EmptyMedia variant="circle" className="size-14">
          <SparkleIcon weight="fill" className="size-7" />
        </EmptyMedia>
        <EmptyTitle>Your wave plays curated picks</EmptyTitle>
        <EmptyDescription>
          Turn on a team, show or topic below and your wave starts with them.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="lg" className="h-11 px-5" onClick={onBrowse}>
          Browse teams
        </Button>
      </EmptyContent>
    </Empty>
  );
}
