import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import { Text } from "@/shared/ui/typography";
import { RowTitle } from "@/shared/ui/RowTitle";

/**
 * Compact top bar of the scrolled player (PD-16): artwork, title, show,
 * Play/Pause and a thin listening line. Tap (outside Play) scrolls back up
 * to the full controls.
 */
export function PlayerCompactBar({
  visible,
  artwork,
  title,
  showName,
  playing,
  loading,
  progress,
  onToggle,
  onExpand,
}: {
  visible: boolean;
  artwork: string;
  title: string;
  showName: string;
  playing: boolean;
  loading: boolean;
  progress: number;
  onToggle: () => void;
  onExpand: () => void;
}) {
  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-(--devbar-height) z-30 mx-auto w-full max-w-[430px] px-2 pt-[max(var(--safe-top),0.5rem)] transition duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <Card
        variant="pressable"
        fill="float"
        className="h-16 flex-row items-center gap-3 px-2"
      >
        <Button
          variant="link"
          aria-label="Show full player"
          onClick={onExpand}
          size="overlay"
        />
        <img
          src={artwork}
          alt=""
          className="pointer-events-none size-12 shrink-0 rounded-sm object-cover"
        />
        <div className="pointer-events-none min-w-0 flex-1">
          <RowTitle tone="focus" className="truncate">
            {title}
          </RowTitle>
          <Text as="div" variant="small" className="truncate">
            {showName}
          </Text>
        </div>
        <Button
          variant="plain"
          size="icon-lg"
          aria-label={playing ? "Pause" : "Play"}
          disabled={loading}
          onClick={onToggle}
          className="relative z-10 size-11 text-foreground [&_svg:not([class*='size-'])]:size-6"
        >
          {loading ? (
            <Spinner className="size-6" />
          ) : playing ? (
            <PauseIcon weight="fill" />
          ) : (
            <PlayIcon weight="fill" />
          )}
        </Button>
        <Progress
          value={progress}
          aria-label="Listening progress"
          size="edge"
          className="pointer-events-none absolute inset-x-3 bottom-0 w-auto"
        />
      </Card>
    </div>
  );
}
