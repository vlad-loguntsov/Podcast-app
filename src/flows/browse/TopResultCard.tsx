import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading, Text } from "@/shared/ui/typography";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import type { TopResultCardProps } from "./TopResultCard.types";

/**
 * Top result (PD-23 extras, the music-app pattern): the best match as a
 * large card with the only Play on the screen. The card opens the page; Play
 * starts its newest episode (a team plays its daily show).
 */
export function TopResultCard({
  title,
  label,
  image,
  monogram,
  to,
  kind,
  canPlay,
  playing,
  onPlay,
  onOpen,
}: TopResultCardProps) {
  return (
    <section aria-label="Top result">
      <Heading level={3} as="h2" className="text-content-foreground">
        Top result
      </Heading>
      <Card
        asChild
        variant="pressable"
        className="mt-3 flex-row items-end gap-3 p-4"
      >
        <article>
          <Link
            to={to}
            onClick={onOpen}
            aria-label={title}
            className="absolute inset-0 z-0"
          />
          <div className="pointer-events-none min-w-0 flex-1">
            <EntityThumb
              kind={kind}
              src={image}
              monogram={monogram}
              size="xl"
            />
            <Heading level={2} as="div" className="mt-3 line-clamp-2">
              {title}
            </Heading>
            <Text
              variant="small"
              className="mt-0.5 truncate text-subtle-foreground"
            >
              {label}
            </Text>
          </div>
          {canPlay && (
            <Button
              size="icon-lg"
              aria-label={playing ? `Pause ${title}` : `Play ${title}`}
              onClick={onPlay}
              className="relative z-10 size-12 [&_svg:not([class*='size-'])]:size-[22px]"
            >
              {playing ? (
                <PauseIcon weight="fill" />
              ) : (
                <PlayIcon weight="fill" />
              )}
            </Button>
          )}
        </article>
      </Card>
    </section>
  );
}
