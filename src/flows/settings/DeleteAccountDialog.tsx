import {
  ClockCounterClockwiseIcon,
  FireIcon,
  HeartIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  sheetConsequenceClass,
  sheetConsequencesClass,
  sheetDecisionHeaderClass,
  sheetObjectBadgeDestructiveClass,
  sheetObjectClass,
  sheetObjectImageClass,
} from "@/shared/ui/sheetClasses";
import { Text } from "@/shared/ui/typography";
import { Monogram } from "@/shared/ui/Monogram";

/**
 * Delete account confirm (E5-7): the account (photo or initials) with a
 * destructive badge, the question, what goes for good on one soft card, then
 * Delete account (solid destructive pill) over an easy Cancel (ghost).
 * Delete account → /welcome.
 */
export function DeleteAccountDialog({
  open,
  onOpenChange,
  avatar,
  initials,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The profile photo; initials show when there is none. */
  avatar?: string;
  initials: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className={sheetDecisionHeaderClass}>
          <div className={sheetObjectClass}>
            <Avatar className={sheetObjectImageClass}>
              {avatar && (
                <AvatarImage src={avatar} alt="" className="object-cover" />
              )}
              <AvatarFallback>
                <Monogram>{initials}</Monogram>
              </AvatarFallback>
            </Avatar>
            <span aria-hidden className={sheetObjectBadgeDestructiveClass}>
              <TrashIcon weight="bold" />
            </span>
          </div>
          <AlertDialogTitle>Delete your account?</AlertDialogTitle>
          <AlertDialogDescription>This can’t be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <ul aria-label="What gets deleted" className={sheetConsequencesClass}>
          <li className={sheetConsequenceClass}>
            <HeartIcon weight="fill" aria-hidden />
            <Text as="span" className="text-content-foreground">
              Your followed teams and shows
            </Text>
          </li>
          <li className={sheetConsequenceClass}>
            <ClockCounterClockwiseIcon weight="fill" aria-hidden />
            <Text as="span" className="text-content-foreground">
              Your queue, history and Continue listening
            </Text>
          </li>
          <li className={sheetConsequenceClass}>
            <FireIcon weight="fill" aria-hidden />
            <Text as="span" className="text-content-foreground">
              Your streak and profile
            </Text>
          </li>
        </ul>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            Delete account
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
