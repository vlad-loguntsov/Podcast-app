import { SignOutIcon } from "@phosphor-icons/react";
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
  sheetDecisionHeaderClass,
  sheetObjectBadgeClass,
  sheetObjectClass,
  sheetObjectImageClass,
} from "@/shared/ui/sheetClasses";
import { Text } from "@/shared/ui/typography";
import { Monogram } from "@/shared/ui/Monogram";

/**
 * Log out confirm (E1-12): the account itself (photo or initials with a
 * small log-out badge), the question, which address is signed in, what
 * stays, then Log out (white pill) over Cancel (ghost). Log out → /welcome;
 * Cancel closes.
 */
export function LogOutDialog({
  open,
  onOpenChange,
  email,
  avatar,
  initials,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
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
            <span aria-hidden className={sheetObjectBadgeClass}>
              <SignOutIcon weight="bold" />
            </span>
          </div>
          <AlertDialogTitle>Log out?</AlertDialogTitle>
          <Text
            as="span"
            className="max-w-full truncate text-content-foreground"
          >
            {email}
          </Text>
          <AlertDialogDescription className="pt-1">
            Your follows, queue and history stay saved for when you come back.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Log out</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
