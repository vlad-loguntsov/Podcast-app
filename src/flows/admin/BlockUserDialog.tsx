import { ProhibitIcon } from "@phosphor-icons/react";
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
import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { EntityThumb } from "@/shared/ui/EntityThumb";
import {
  sheetDecisionHeaderClass,
  sheetObjectBadgeDestructiveClass,
  sheetObjectClass,
} from "@/shared/ui/sheetClasses";
import type { BlockUserDialogProps } from "./BlockUserDialog.types";

/**
 * Block confirm (E6-3): who, what happens, and why. The reason is required:
 * the next admin who opens this user sees it.
 */
export function BlockUserDialog({
  open,
  onOpenChange,
  user,
  reason,
  canBlock,
  onReasonChange,
  onConfirm,
}: BlockUserDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className={sheetDecisionHeaderClass}>
          <div className={sheetObjectClass}>
            <EntityThumb
              kind="person"
              src={user.avatar}
              monogram={user.initials}
              size="lg"
            />
            <span aria-hidden className={sheetObjectBadgeDestructiveClass}>
              <ProhibitIcon weight="bold" />
            </span>
          </div>
          <AlertDialogTitle>Block {user.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            They are signed out right away and can’t sign in until you unblock
            them. Their follows and history stay.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Field>
          <FieldLabel htmlFor="block-reason">
            Reason, for other admins
          </FieldLabel>
          <Textarea
            id="block-reason"
            variant="soft"
            placeholder="Why are you blocking this user?"
            value={reason}
            onChange={onReasonChange}
          />
        </Field>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={!canBlock}
            onClick={onConfirm}
          >
            Block user
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
