import { CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { FollowButtonProps } from "./FollowButton.types";

/**
 * Follow control (E3-1, PD-21) in three sizes. Not following: "+ Follow".
 * Following: a quieter "✓ Following"; tapping it asks to unfollow (the parent
 * opens the Unfollow sheet). Props only: toasts live in the parent.
 */
export function FollowButton({
  variant = "full",
  following,
  name,
  onFollow,
  onUnfollowRequest,
}: FollowButtonProps) {
  return following ? (
    <Button
      variant="soft"
      size={variant === "icon" ? "icon-lg" : variant === "pill" ? "sm" : "lg"}
      aria-label={`Following ${name}. Unfollow`}
      onClick={onUnfollowRequest}
      className={`text-muted-foreground ${
        variant === "full"
          ? "h-11 w-full"
          : variant === "icon"
            ? "size-10"
            : "h-7 px-3"
      }`}
    >
      <CheckIcon weight="bold" />
      {variant !== "icon" && "Following"}
    </Button>
  ) : (
    <Button
      variant="default"
      size={variant === "icon" ? "icon-lg" : variant === "pill" ? "sm" : "lg"}
      aria-label={`Follow ${name}`}
      onClick={onFollow}
      className={`${
        variant === "full"
          ? "h-11 w-full"
          : variant === "icon"
            ? "size-10"
            : "h-7 px-3"
      }`}
    >
      <PlusIcon weight="bold" />
      {variant !== "icon" && "Follow"}
    </Button>
  );
}
