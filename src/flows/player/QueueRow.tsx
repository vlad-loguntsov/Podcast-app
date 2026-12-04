import { DotsThreeIcon, WaveformIcon } from "@phosphor-icons/react";
import type { Ref } from "react";
import type { LongPressHandlers } from "@/shared/ui/longPress";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { RowTitle } from "@/shared/ui/RowTitle";
import { MetaLine } from "@/shared/ui/MetaLine";

/**
 * One queue item: cover, title, meta line with the time at the right end, ⋯.
 * History rows are faded; the current row sits on a soft fill with a
 * "Now playing" line. Tapping a row plays it (the current one opens the
 * player). The player's Up next uses the same row (T-036), so the next
 * episode looks the same in both places. A long press (`longPress`) opens
 * the same sheet as ⋯ (PO 2026-12-03), with the press highlight while held.
 * Built on Item, variant `queue`.
 */
export function QueueRow({
  kind,
  title,
  artwork,
  meta,
  time,
  rowRef,
  longPress,
  onSelect,
  onMore,
}: {
  kind: "history" | "current" | "upcoming";
  title: string;
  artwork: string;
  meta: string;
  time: string;
  /** The current row is observed for "Jump to current". */
  rowRef?: Ref<HTMLDivElement>;
  /**
   * Long press handlers (`longPressHandlers(onMore)`): a long press opens
   * the episode actions sheet, the same as ⋯ (PO 2026-12-03).
   */
  longPress?: LongPressHandlers;
  onSelect: () => void;
  onMore: () => void;
}) {
  return (
    <Item
      {...longPress}
      ref={rowRef}
      data-kind={kind}
      variant="queue"
      className="scroll-mt-24 scroll-mb-24 select-none [-webkit-touch-callout:none]"
    >
      <Button
        variant="link"
        aria-label={
          kind === "current" ? `Open player: ${title}` : `Play ${title}`
        }
        onClick={onSelect}
        size="overlay"
      />
      <ItemMedia className="pointer-events-none relative size-12">
        <img
          src={artwork}
          alt=""
          className="size-full rounded-sm object-cover"
        />
        {kind === "current" && (
          <span className="absolute inset-0 grid place-items-center rounded-sm bg-scrim text-foreground">
            <WaveformIcon weight="fill" className="size-6 animate-pulse" />
          </span>
        )}
      </ItemMedia>
      <ItemContent className="pointer-events-none min-w-0 gap-0">
        <RowTitle
          className="line-clamp-2"
          tone={kind === "current" ? "focus" : "content"}
        >
          {title}
        </RowTitle>
        <MetaLine source={meta} time={time} className="mt-1.5" />
      </ItemContent>
      <ItemActions className="relative z-10">
        <Button
          variant="plain"
          size="icon"
          aria-label="Episode actions"
          onClick={onMore}
          className="text-subtle-foreground"
        >
          <DotsThreeIcon weight="bold" className="size-[18px]" />
        </Button>
      </ItemActions>
    </Item>
  );
}
