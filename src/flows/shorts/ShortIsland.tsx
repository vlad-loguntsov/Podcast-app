import { CaretRightIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Item, ItemContent, ItemMedia } from "@/components/ui/item";
import { Progress } from "@/components/ui/progress";
import { TeamTag } from "@/shared/ui/TeamTag";
import { Text } from "@/shared/ui/typography";
import { ShortFollowButton } from "./ShortFollowButton";
import type { ShortView } from "./ShortSlide.types";
import { RowTitle } from "@/shared/ui/RowTitle";

/**
 * Info island at the bottom of a short (PD-18): borderless dark glass
 * (chrome at 40% + backdrop blur, 17px corners) over the video's fade, so the
 * picture reads through its top half. Thin watched line at the top edge.
 * Title and date, the source with Follow, and the funnel row to the episode
 * or page. Follow and the funnel row use the tag look: soft white-7% fill and
 * the tag press (scale 95%).
 */
export function ShortIsland({
  short,
  progress,
  onFollow,
  onUnfollowRequest,
}: {
  short: ShortView;
  /** Watched part of the video, 0–100. */
  progress: number;
  onFollow: () => void;
  onUnfollowRequest: () => void;
}) {
  const { source, funnel } = short;
  return (
    <Card variant="panel" fill="glass-dark" className="p-3 pt-3.5">
      <Progress
        value={progress}
        aria-label="Watched"
        size="edge"
        className="pointer-events-none absolute inset-x-3 top-0 w-auto"
      />
      <div className="flex items-baseline gap-3 px-1">
        <RowTitle tone="focus" className="min-w-0 flex-1 truncate">
          {short.title}
        </RowTitle>
        <Text
          as="span"
          variant="small"
          className="shrink-0 text-muted-foreground"
        >
          {short.date}
        </Text>
      </div>

      <div className="mt-2.5 flex items-center gap-2.5">
        <Item
          asChild
          variant="tile"
          className="min-w-0 flex-1 gap-2.5 border-0 p-1"
        >
          <Link to={source.to}>
            <ItemMedia>
              <Avatar className="size-9 after:hidden">
                <AvatarImage
                  src={source.avatar}
                  alt=""
                  className="object-cover"
                />
                <AvatarFallback>{source.monogram}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent className="min-w-0">
              <RowTitle as="span" className="block truncate">
                {source.name}
              </RowTitle>
              {!source.tag && source.subtitle && (
                <Text as="span" variant="small" className="block truncate">
                  {source.subtitle}
                </Text>
              )}
            </ItemContent>
          </Link>
        </Item>
        {source.tag && <TeamTag {...source.tag} />}
        <ShortFollowButton
          following={source.following}
          name={source.name}
          onFollow={onFollow}
          onUnfollowRequest={onUnfollowRequest}
        />
      </div>

      <Card
        asChild
        size="sm"
        variant="pressable"
        className="mt-2 min-h-12 flex-row items-center gap-3 px-3 py-1.5"
      >
        <Link to={funnel.to}>
          {funnel.kind === "episode" ? (
            <>
              <span className="min-w-0 flex-1">
                <Text
                  as="span"
                  variant="small"
                  className="block text-subtle-foreground"
                >
                  From the episode
                </Text>
                <RowTitle as="span" tone="utility" className="block truncate">
                  {funnel.title}
                </RowTitle>
              </span>
              <Text as="span" variant="small" className="shrink-0">
                {funnel.time}
              </Text>
            </>
          ) : (
            <RowTitle
              as="span"
              tone="utility"
              className="min-w-0 flex-1 truncate"
            >
              {funnel.label}
            </RowTitle>
          )}
          <CaretRightIcon
            weight="bold"
            className="size-4 shrink-0 text-subtle-foreground"
          />
        </Link>
      </Card>
    </Card>
  );
}
