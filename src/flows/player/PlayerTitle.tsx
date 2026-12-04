import { Link } from "@tanstack/react-router";
import { FollowButton } from "@/shared/ui/FollowButton";
import { TeamTag } from "@/shared/ui/TeamTag";
import type { TeamTagData } from "@/shared/ui/TeamTag.types";
import { Heading, Text } from "@/shared/ui/typography";

/**
 * Title block of the player and the episode page: episode title (2 lines),
 * show name (→ show page) and team tag (→ team page), and the compact "+"
 * Follow for the show (PD-16).
 */
export function PlayerTitle({
  title,
  showName,
  showId,
  tag,
  following,
  onFollow,
  onUnfollowRequest,
}: {
  title: string;
  showName: string;
  showId: string;
  tag: TeamTagData;
  following: boolean;
  onFollow: () => void;
  onUnfollowRequest: () => void;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <Heading level={3} as="h1" className="line-clamp-2">
          {title}
        </Heading>
        <Text
          as="div"
          variant="muted"
          className="mt-1.5 flex items-center gap-2"
        >
          <Link
            to={`/shows/${showId}`}
            className="min-w-0 truncate transition-transform press-control"
          >
            {showName}
          </Link>
          <TeamTag {...tag} />
        </Text>
      </div>
      <FollowButton
        variant="icon"
        following={following}
        name={showName}
        onFollow={onFollow}
        onUnfollowRequest={onUnfollowRequest}
      />
    </div>
  );
}
