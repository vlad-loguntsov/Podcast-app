import { Link } from "@tanstack/react-router";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import { FollowButton } from "@/shared/ui/FollowButton";
import { ListRow } from "@/shared/ui/ListRow";
import type { TileEntityRowProps } from "./TileEntityRow.types";

/**
 * Show or team row of a tile page (PD-23): artwork, name, one meta line and
 * the compact Follow at the right end. The row opens the page; Follow works
 * in place (✓ Following asks to unfollow). Named apart from Library's
 * FollowRow (a follow you already have, with ⋯), T-047.
 */
export function TileEntityRow({
  title,
  meta,
  image,
  monogram,
  kind,
  to,
  following,
  onFollow,
  onUnfollowRequest,
}: TileEntityRowProps) {
  return (
    <ListRow
      as="article"
      title={title}
      meta={meta}
      media={<EntityThumb kind={kind} src={image} monogram={monogram} />}
      target={<Link to={to} aria-label={title} className="absolute inset-0" />}
      action={
        <FollowButton
          variant="icon"
          following={following}
          name={title}
          onFollow={onFollow}
          onUnfollowRequest={onUnfollowRequest}
        />
      }
    />
  );
}
