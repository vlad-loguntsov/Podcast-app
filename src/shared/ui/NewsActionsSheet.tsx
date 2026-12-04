import {
  ArrowRightIcon,
  EyeSlashIcon,
  ShareFatIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import type { NewsActionsSheetProps } from "./NewsActionsSheet.types";
import { NewsCover } from "./NewsCover";
import {
  sheetBodyClass,
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetRowClass,
  sheetRowTileClass,
} from "./sheetClasses";

/**
 * News actions (PO 2026-12-03), opened from ⋯ or a long press on any news
 * card or row. Header: the story's picture (16:9, 48px high; the generated
 * cover when there is no photo), headline, team and time. Cards grouped by
 * meaning: places (Go to <team> · Share), then Not interested on its own
 * card because it changes the feed instead of going somewhere (the same
 * wording and icon as the Shorts sheet). Every action closes the sheet.
 */
export function NewsActionsSheet({
  open,
  onOpenChange,
  headline,
  meta,
  image,
  cover,
  teamName,
  onGoToTeam,
  onShare,
  onNotInterested,
}: NewsActionsSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          {image ? (
            <img
              src={image}
              alt=""
              className="aspect-video h-12 shrink-0 rounded-sm object-cover"
            />
          ) : (
            <NewsCover {...cover} size="thumb" />
          )}
          <div className={sheetHeaderTextClass}>
            <DrawerTitle variant="action" className="line-clamp-2">
              {headline}
            </DrawerTitle>
            <DrawerDescription className="truncate">{meta}</DrawerDescription>
          </div>
        </DrawerHeader>

        <div className={sheetBodyClass}>
          <div role="group" aria-label="Go to" className={sheetGroupClass}>
            {teamName && onGoToTeam && (
              <DrawerClose asChild>
                <Button
                  variant="ghost"
                  onClick={onGoToTeam}
                  className={sheetRowClass}
                >
                  <span aria-hidden className={sheetRowTileClass}>
                    <ArrowRightIcon weight="fill" />
                  </span>
                  {`Go to ${teamName}`}
                </Button>
              </DrawerClose>
            )}
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onShare}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <ShareFatIcon weight="fill" />
                </span>
                Share
              </Button>
            </DrawerClose>
          </div>
          <div role="group" aria-label="Feed" className={sheetGroupClass}>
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
