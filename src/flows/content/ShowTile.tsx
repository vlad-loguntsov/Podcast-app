import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { FollowButton } from "@/shared/ui/FollowButton";
import { RowTitle } from "@/shared/ui/RowTitle";
import { Heading, Text } from "@/shared/ui/typography";
import type { ShowTileProps } from "./ShowTile.types";

/**
 * A show on a team or host page (square cover = show, PD-26) with Follow on
 * it. The tile opens /shows/:id; Follow is "+", Following is ✓ and asks to
 * unfollow. large = the team's daily show, row = other shows, square = host
 * page cards.
 */
export function ShowTile({
  id,
  title,
  cover,
  meta,
  description,
  following,
  onFollow,
  onUnfollowRequest,
  layout,
}: ShowTileProps) {
  return layout === "square" ? (
    <Card asChild variant="pressable" fill="none" className="min-w-0">
      <article>
        <Link
          to={`/shows/${id}`}
          aria-label={title}
          className="absolute inset-0 z-0"
        />
        <img
          src={cover}
          alt=""
          className="pointer-events-none aspect-square w-full rounded-lg bg-fill-soft object-cover"
        />
        <div className="absolute top-2 right-2 z-10">
          <FollowButton
            variant="icon"
            following={following}
            name={title}
            onFollow={onFollow}
            onUnfollowRequest={onUnfollowRequest}
          />
        </div>
        <RowTitle className="pointer-events-none mt-2 line-clamp-2">
          {title}
        </RowTitle>
        <Text
          as="div"
          variant="small"
          className="pointer-events-none mt-0.5 truncate text-subtle-foreground"
        >
          {meta}
        </Text>
      </article>
    </Card>
  ) : (
    <Card
      asChild
      variant="pressable"
      fill={layout === "large" ? "soft" : "none"}
      className={`flex-row items-center gap-3 ${
        layout === "large" ? "p-2.5 pr-3" : "py-2"
      }`}
    >
      <article>
        <Link
          to={`/shows/${id}`}
          aria-label={title}
          className="absolute inset-0 z-0"
        />
        <img
          src={cover}
          alt=""
          className={`pointer-events-none shrink-0 rounded-sm bg-fill-soft object-cover ${
            layout === "large" ? "size-24" : "size-14"
          }`}
        />
        <div className="pointer-events-none min-w-0 flex-1">
          {layout === "large" ? (
            <>
              <Heading
                level={3}
                as="h3"
                className="line-clamp-2 text-content-foreground"
              >
                {title}
              </Heading>
              <Text as="div" variant="small" className="mt-0.5 line-clamp-2">
                {description}
              </Text>
              <Text
                as="div"
                variant="small"
                className="mt-1 truncate text-subtle-foreground"
              >
                {meta}
              </Text>
            </>
          ) : (
            <>
              <RowTitle className="line-clamp-2">{title}</RowTitle>
              <Text
                as="div"
                variant="small"
                className="mt-1.5 truncate text-subtle-foreground"
              >
                {meta}
              </Text>
            </>
          )}
        </div>
        <div className="relative z-10 shrink-0">
          <FollowButton
            variant="icon"
            following={following}
            name={title}
            onFollow={onFollow}
            onUnfollowRequest={onUnfollowRequest}
          />
        </div>
      </article>
    </Card>
  );
}
