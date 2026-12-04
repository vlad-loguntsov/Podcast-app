import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heading, Text } from "@/shared/ui/typography";
import type { FeaturedBannerProps } from "./FeaturedBanner.types";

/**
 * Featured banner (PD-24): one editorial slot, wide image, live badge, title,
 * one line and an accent Play. The card opens its page; Play starts the
 * newest episode without leaving Browse.
 */
export function FeaturedBanner({
  title,
  subtitle,
  badge,
  image,
  to,
  canPlay,
  playing,
  onPlay,
}: FeaturedBannerProps) {
  return (
    <Card asChild variant="pressable" className="aspect-[16/10]">
      <article>
        <Link to={to} aria-label={title} className="absolute inset-0 z-0" />
        <img
          src={image}
          alt=""
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
        />
        <span className="pointer-events-none absolute inset-0 -z-10 edge-fade edge-fade-b [--edge-fade-max:90%]" />
        <Badge
          variant="glass"
          className="pointer-events-none absolute top-3 left-3"
        >
          <span className="size-1.5 rounded-full bg-foreground" />
          {badge}
        </Badge>
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end gap-3">
          <div className="min-w-0 flex-1">
            <Heading level={2} as="h2" className="truncate">
              {title}
            </Heading>
            <Text variant="muted" className="truncate text-content-foreground">
              {subtitle}
            </Text>
          </div>
          {canPlay && (
            <Button
              size="icon-lg"
              aria-label={playing ? `Pause ${title}` : `Play ${title}`}
              onClick={onPlay}
              className="pointer-events-auto relative z-10 size-12 [&_svg:not([class*='size-'])]:size-[22px]"
            >
              {playing ? (
                <PauseIcon weight="fill" />
              ) : (
                <PlayIcon weight="fill" />
              )}
            </Button>
          )}
        </div>
      </article>
    </Card>
  );
}
