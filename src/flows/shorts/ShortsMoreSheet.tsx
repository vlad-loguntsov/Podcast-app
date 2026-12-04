import { ArrowRightIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import {
  sheetBodyClass,
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetRowClass,
  sheetRowTileClass,
} from "@/shared/ui/sheetClasses";

/**
 * ⋯ options for the short on screen (PD-18): header with the short's poster,
 * title and source; one card to go to the source (the one Go to arrow, as in
 * every sheet, PO 2026-12-03), then Not interested on its own
 * card, because it changes the feed rather than going somewhere. Every
 * action closes the sheet.
 */
export function ShortsMoreSheet({
  open,
  onOpenChange,
  shortTitle,
  sourceName,
  poster,
  onGoToSource,
  onNotInterested,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shortTitle: string;
  sourceName: string;
  /** First frame of the short, shown as a small vertical thumbnail. */
  poster?: string;
  onGoToSource: () => void;
  onNotInterested: () => void;
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          {poster && (
            <img
              src={poster}
              alt=""
              className="h-16 w-9 shrink-0 rounded-sm object-cover"
            />
          )}
          <div className={sheetHeaderTextClass}>
            <DrawerTitle variant="action" className="line-clamp-2">
              {shortTitle}
            </DrawerTitle>
            <DrawerDescription className="truncate">
              {sourceName}
            </DrawerDescription>
          </div>
        </DrawerHeader>
        <div className={sheetBodyClass}>
          <div className={sheetGroupClass}>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onGoToSource}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <ArrowRightIcon weight="fill" />
                </span>
                {`Go to ${sourceName}`}
              </Button>
            </DrawerClose>
          </div>
          <div className={sheetGroupClass}>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onNotInterested}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <EyeSlashIcon weight="fill" />
                </span>
                Not interested
              </Button>
            </DrawerClose>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
