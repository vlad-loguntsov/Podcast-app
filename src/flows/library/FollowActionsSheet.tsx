import {
  ArrowRightIcon,
  PlayIcon,
  ShareFatIcon,
  UserMinusIcon,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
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
  sheetRowDestructiveClass,
  sheetRowTileClass,
  sheetRowTileDestructiveClass,
} from "@/shared/ui/sheetClasses";
import type { FollowActionsSheetProps } from "./FollowActionsSheet.types";
import { EntityThumb } from "@/shared/ui/EntityThumb";

/**
 * Follow actions (⋯ or a long press on a Library follow row, PD-25): crest or
 * cover header; Play latest first on its own card (PO 2026-12-03: the
 * follow's newest episode); Go to team / Go to show (the one Go to arrow,
 * as in every sheet) and Share; Unfollow alone on the last card in the
 * destructive colour. Unfollow never acts here: it hands over to the
 * Unfollow confirm.
 */
export function FollowActionsSheet({
  open,
  onOpenChange,
  kind,
  name,
  meta,
  image,
  monogram,
  onPlayLatest,
  onOpen,
  onShare,
  onUnfollow,
}: FollowActionsSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          <EntityThumb kind={kind} src={image} monogram={monogram} />
          <div className={sheetHeaderTextClass}>
            <DrawerTitle variant="action" className="truncate">
              {name}
            </DrawerTitle>
            <DrawerDescription className="truncate">{meta}</DrawerDescription>
          </div>
        </DrawerHeader>
        <div className={sheetBodyClass}>
          {onPlayLatest && (
            <div role="group" aria-label="Play" className={sheetGroupClass}>
              <Button
                variant="ghost"
                onClick={onPlayLatest}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <PlayIcon weight="fill" />
                </span>
                Play latest
              </Button>
            </div>
          )}
          <div role="group" aria-label="Go to" className={sheetGroupClass}>
            <Button variant="ghost" onClick={onOpen} className={sheetRowClass}>
              <span aria-hidden className={sheetRowTileClass}>
                <ArrowRightIcon weight="fill" />
              </span>
              {kind === "team" ? "Go to team" : "Go to show"}
            </Button>
            <Button variant="ghost" onClick={onShare} className={sheetRowClass}>
              <span aria-hidden className={sheetRowTileClass}>
                <ShareFatIcon weight="fill" />
              </span>
              Share
            </Button>
          </div>
          <div className={sheetGroupClass}>
            <Button
              variant="ghost"
              onClick={onUnfollow}
              className={sheetRowDestructiveClass}
            >
              <span aria-hidden className={sheetRowTileDestructiveClass}>
                <UserMinusIcon weight="fill" />
              </span>
              Unfollow
            </Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
