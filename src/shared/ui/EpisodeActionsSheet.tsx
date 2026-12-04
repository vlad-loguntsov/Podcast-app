import {
  ClockCounterClockwiseIcon,
  HeadphonesIcon,
  ArrowRightIcon,
  MinusCircleIcon,
  PauseIcon,
  PlayIcon,
  RowsPlusBottomIcon,
  RowsPlusTopIcon,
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
import type { EpisodeActionsSheetProps } from "./EpisodeActionsSheet.types";
import {
  sheetBodyClass,
  sheetCoverClass,
  sheetGroupClass,
  sheetHeaderRowClass,
  sheetHeaderTextClass,
  sheetIconMediaClass,
  sheetRowClass,
  sheetRowDestructiveClass,
  sheetRowTileClass,
  sheetRowTileDestructiveClass,
} from "./sheetClasses";

/**
 * Episode actions (E3-7), opened from ⋯ on any episode row. Header: cover,
 * title, show. Groups: playback (Play, Resume or Pause · Play next · Add to queue),
 * then places (Go to show · Share), then removals in the destructive colour
 * (Remove from queue · Remove from Continue listening). Every action closes
 * the sheet.
 */
export function EpisodeActionsSheet({
  open,
  onOpenChange,
  episodeTitle,
  showName,
  artwork,
  started = false,
  queued = false,
  playing = false,
  onPlay,
  onPlayNext,
  onAddToQueue,
  onRemoveFromQueue,
  onGoToShow,
  onShare,
  onRemoveFromContinue,
}: EpisodeActionsSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className={sheetHeaderRowClass}>
          {artwork ? (
            <img src={artwork} alt="" className={sheetCoverClass} />
          ) : (
            <span aria-hidden className={sheetIconMediaClass}>
              <HeadphonesIcon weight="fill" />
            </span>
          )}
          <div className={sheetHeaderTextClass}>
            <DrawerTitle variant="action" className="line-clamp-2">
              {episodeTitle}
            </DrawerTitle>
            <DrawerDescription className="truncate">
              {showName}
            </DrawerDescription>
          </div>
        </DrawerHeader>

        <div className={sheetBodyClass}>
          <div role="group" aria-label="Play" className={sheetGroupClass}>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onPlay}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  {playing ? (
                    <PauseIcon weight="fill" />
                  ) : (
                    <PlayIcon weight="fill" />
                  )}
                </span>
                {playing ? "Pause" : started ? "Resume" : "Play"}
              </Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onPlayNext}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <RowsPlusTopIcon weight="fill" />
                </span>
                Play next
              </Button>
            </DrawerClose>
            {!(queued && onRemoveFromQueue) && (
              <DrawerClose asChild>
                <Button
                  variant="ghost"
                  onClick={onAddToQueue}
                  className={sheetRowClass}
                >
                  <span aria-hidden className={sheetRowTileClass}>
                    <RowsPlusBottomIcon weight="fill" />
                  </span>
                  Add to queue
                </Button>
              </DrawerClose>
            )}
          </div>

          <div role="group" aria-label="Go to" className={sheetGroupClass}>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                onClick={onGoToShow}
                className={sheetRowClass}
              >
                <span aria-hidden className={sheetRowTileClass}>
                  <ArrowRightIcon weight="fill" />
                </span>
                Go to show
              </Button>
            </DrawerClose>
            {onShare && (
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
            )}
          </div>

          {((queued && onRemoveFromQueue) ||
            (started && onRemoveFromContinue)) && (
            <div role="group" aria-label="Remove" className={sheetGroupClass}>
              {queued && onRemoveFromQueue && (
                <DrawerClose asChild>
                  <Button
                    variant="ghost"
                    onClick={onRemoveFromQueue}
                    className={sheetRowDestructiveClass}
                  >
                    <span aria-hidden className={sheetRowTileDestructiveClass}>
                      <MinusCircleIcon weight="fill" />
                    </span>
                    Remove from queue
                  </Button>
                </DrawerClose>
              )}
              {started && onRemoveFromContinue && (
                <DrawerClose asChild>
                  <Button
                    variant="ghost"
                    onClick={onRemoveFromContinue}
                    className={sheetRowDestructiveClass}
                  >
                    <span aria-hidden className={sheetRowTileDestructiveClass}>
                      <ClockCounterClockwiseIcon weight="fill" />
                    </span>
                    Remove from Continue listening
                  </Button>
                </DrawerClose>
              )}
            </div>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
