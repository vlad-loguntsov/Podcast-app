import { CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

/**
 * Follow on the Shorts island, styled like the app's tags (PO wave 3): a
 * round soft-fill button (white 7%, the TeamTag fill) with the TeamTag press
 * (scale 95%). "+" in full white while not following; a quieter "✓" in the
 * muted text colour once followed. Tapping ✓ asks to unfollow (the parent
 * opens the Unfollow sheet). The shared FollowButton keeps its solid white
 * "+" for the content pages.
 */
export function ShortFollowButton({
  following,
  name,
  onFollow,
  onUnfollowRequest,
}: {
  following: boolean;
  /** For the accessible label ("Follow Hawks Daily"). */
  name: string;
  onFollow: () => void;
  onUnfollowRequest: () => void;
}) {
  return following ? (
    <Button
      variant="soft"
      size="icon-lg"
      aria-label={`Following ${name}. Unfollow`}
      onClick={onUnfollowRequest}
      className="size-10 text-muted-foreground"
    >
      <CheckIcon weight="bold" />
    </Button>
  ) : (
    <Button
      variant="soft"
      size="icon-lg"
      aria-label={`Follow ${name}`}
      onClick={onFollow}
      className="size-10"
    >
      <PlusIcon weight="bold" />
    </Button>
  );
}
