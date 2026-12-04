import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MetaTime } from "@/shared/ui/MetaTime";
import { Heading, Text } from "@/shared/ui/typography";

/**
 * "<Team> mix" plate (PD-20): the team's main action. A tap on the plate or
 * its Play starts the mix and opens the full player with it, morphing out of
 * the plate (T-036). Back on the page the plate shows a listening bar with
 * time left and Pause, which pauses in place.
 */
export function TeamMixPlate({
  title,
  subtitle,
  artwork,
  active,
  playing,
  progress,
  timeLeft,
  onOpen,
  onPlay,
}: {
  title: string;
  subtitle: string;
  artwork?: string;
  /** The mix is what the mini-player shows (playing or paused). */
  active: boolean;
  playing: boolean;
  progress: number;
  timeLeft: string;
  /** Tap on the plate: start the mix and open the player with it. */
  onOpen: (event: MouseEvent<HTMLElement>) => void;
  /** The round button: Play opens like the plate; Pause pauses in place. */
  onPlay: (event: MouseEvent<HTMLElement>) => void;
}) {
  return (
    <Card
      data-morph-card
      variant="pressable"
      fill="glass"
      className="flex-row items-center gap-3 p-2.5 pr-3"
    >
      <Button
        variant="plain"
        aria-label={`Open ${title} in the player`}
        onClick={onOpen}
        size="overlay"
      />
      <img
        src={artwork}
        alt=""
        data-morph-artwork
        className="pointer-events-none size-14 shrink-0 rounded-sm bg-fill-soft object-cover"
      />
      <div className="pointer-events-none min-w-0 flex-1">
        <Heading level={3} as="h2" className="truncate text-content-foreground">
          {title}
        </Heading>
        {active ? (
          <div className="mt-1.5 flex items-center gap-2 text-subtle-foreground">
            <Progress
              value={progress}
              aria-label="Mix progress"
              size="sm"
              className="flex-1"
            />
            <MetaTime className="shrink-0">{timeLeft}</MetaTime>
          </div>
        ) : (
          <Text
            as="div"
            variant="small"
            className="truncate text-subtle-foreground"
          >
            {subtitle}
          </Text>
        )}
      </div>
      <Button
        size="icon-lg"
        aria-label={
          playing
            ? `Pause ${title}`
            : active && progress > 0
              ? `Resume ${title}`
              : `Play ${title}`
        }
        onClick={onPlay}
        className="relative z-10 size-13 shrink-0 [&_svg:not([class*='size-'])]:size-6"
      >
        {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
      </Button>
    </Card>
  );
}
