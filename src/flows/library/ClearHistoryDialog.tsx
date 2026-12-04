import {
  CheckCircleIcon,
  ClockCounterClockwiseIcon,
  MinusCircleIcon,
} from "@phosphor-icons/react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  sheetConsequenceClass,
  sheetConsequencesClass,
  sheetDecisionHeaderClass,
} from "@/shared/ui/sheetClasses";
import { Text } from "@/shared/ui/typography";

/**
 * Clear history confirm (E3-5): a destructive icon tile (history has no
 * artwork of its own), the question, what goes and what stays on one soft
 * card, Clear history (solid destructive pill) over Cancel (ghost).
 */
export function ClearHistoryDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className={sheetDecisionHeaderClass}>
          <AlertDialogMedia data-tone="destructive">
            <ClockCounterClockwiseIcon weight="fill" />
          </AlertDialogMedia>
          <AlertDialogTitle>Clear history?</AlertDialogTitle>
          <AlertDialogDescription>This can’t be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <ul aria-label="What changes" className={sheetConsequencesClass}>
          <li className={sheetConsequenceClass}>
            <MinusCircleIcon weight="fill" aria-hidden />
            <Text as="span" className="text-content-foreground">
              Every played episode leaves History
            </Text>
          </li>
          <li className={sheetConsequenceClass}>
            <CheckCircleIcon weight="fill" aria-hidden />
            <Text as="span" className="text-content-foreground">
              Your follows, queue and Continue listening stay as they are
            </Text>
          </li>
        </ul>
        <AlertDialogFooter>
          <AlertDialogCancel variant="ghost">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            Clear history
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
