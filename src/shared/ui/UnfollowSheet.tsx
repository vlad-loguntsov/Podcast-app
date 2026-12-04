import { UserMinusIcon } from "@phosphor-icons/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import type { UnfollowSheetProps } from "./UnfollowSheet.types";
import {
  sheetBodyClass,
  sheetConsequenceClass,
  sheetConsequencesClass,
  sheetDecisionHeaderClass,
  sheetObjectBadgeDestructiveClass,
  sheetObjectClass,
  sheetObjectImageClass,
  sheetObjectSquareClass,
} from "./sheetClasses";
import { Heading, Text } from "./typography";
import { unfollowConsequences } from "./unfollowConsequences";

/**
 * "Unfollow <full name>?" confirm (E3-1, PD-21), opened from a ✓ Following
 * button or a ⋯ menu. A decision sheet: the object itself (crest, cover or
 * photo, as on the page it came from) with a small unfollow badge, the
 * question, what changes for the fan, then Unfollow (solid destructive pill)
 * over Cancel (ghost).
 */
export function UnfollowSheet({
  open,
  onOpenChange,
  name,
  kind,
  artwork,
  monogram,
  onUnfollow,
}: UnfollowSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetDecisionHeaderClass}>
          <div className={sheetObjectClass}>
            <Avatar
              className={`${sheetObjectImageClass} ${kind === "show" ? sheetObjectSquareClass : ""}`}
            >
              {artwork && (
                <AvatarImage src={artwork} alt="" className="object-cover" />
              )}
              <AvatarFallback>
                <Heading level={3} as="div">
                  {monogram}
                </Heading>
              </AvatarFallback>
            </Avatar>
            <span aria-hidden className={sheetObjectBadgeDestructiveClass}>
              <UserMinusIcon weight="bold" />
            </span>
          </div>
          <DrawerTitle>{`Unfollow ${name}?`}</DrawerTitle>
          <DrawerDescription>
            You can follow again at any time.
          </DrawerDescription>
        </DrawerHeader>
        <div className={sheetBodyClass}>
          <ul aria-label="What changes" className={sheetConsequencesClass}>
            {unfollowConsequences[kind].map((item) => (
              <li key={item.id} className={sheetConsequenceClass}>
                <item.icon weight="fill" aria-hidden />
                <Text as="span" className="text-content-foreground">
                  {item.text}
                </Text>
              </li>
            ))}
          </ul>
        </div>
        <DrawerFooter>
          <Button variant="destructive" onClick={onUnfollow}>
            Unfollow
          </Button>
          <DrawerClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
