import { CaretLeftIcon } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { Heading, Text } from "@/shared/ui/typography";
import type { TileHeaderProps } from "./TileHeader.types";
import { tileToneClass } from "./tileTone";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Header of a tile page (PD-23, the genre-page pattern): the tile's colour
 * fading into the page, Back, the tilted artwork from the tile, the title,
 * live badge and one context line.
 */
export function TileHeader({
  title,
  subtitle,
  tone,
  badge,
  image,
  icon: TileIcon,
  onBack,
}: TileHeaderProps) {
  return (
    <header
      className={`relative isolate -mt-(--safe-top) overflow-hidden px-4 pt-[calc(var(--safe-top)+0.5rem)] pb-6 ${tileToneClass[tone]}`}
    >
      <span className="absolute inset-0 -z-10 edge-fade edge-fade-b" />
      {image && (
        <img
          src={image}
          alt=""
          className="absolute top-14 -right-6 -z-10 size-36 rotate-[20deg] rounded-lg object-cover opacity-90 shadow-cover"
        />
      )}
      {TileIcon && (
        <TileIcon
          weight="fill"
          className="absolute top-12 -right-4 -z-10 size-40 rotate-[16deg] text-foreground/25"
        />
      )}
      <TopBarButton
        variant="glass"
        aria-label="Back"
        onClick={onBack}
        className="-ml-1"
      >
        <CaretLeftIcon weight="bold" />
      </TopBarButton>
      <div className="mt-16 max-w-[70%]">
        {badge && (
          <Badge variant="glass-dark" className="mb-2">
            <span className="size-1.5 rounded-full bg-foreground" />
            {badge}
          </Badge>
        )}
        <Heading level={1} as="h1">
          {title}
        </Heading>
        <Text variant="muted" className="mt-1 text-content-foreground">
          {subtitle}
        </Text>
      </div>
    </header>
  );
}
