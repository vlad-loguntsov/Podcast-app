import { DotsThreeIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from "@/components/ui/item";
import { Progress } from "@/components/ui/progress";
import type { EpisodeRowProps } from "./EpisodeRow.types";
import { RowTitle } from "./RowTitle";
import { MetaLine } from "./MetaLine";

/**
 * Shared episode row (PD-21): Play, title (2 lines), meta line = team tag +
 * show + time at the right end, progress if started, ⋯ actions. The row
 * opens the episode page; pressing it shows a rounded highlight behind it.
 * Options (T-035): `leading="cover"` swaps Play for the show's cover (7px
 * corners) with a small play mark, still the Play target; `titleLines={1}`
 * truncates the title to one line.
 * PO 2026-12-03: the row that is playing shows a pause badge (`playing`),
 * the same as the deck card; its tap pauses. A long press anywhere on the
 * row (`longPress`, from longPress.ts) opens the same actions sheet as ⋯; it
 * shows the press highlight while held, and the text never gets selected.
 * Built on Item, variant `feed`.
 */
export function EpisodeRow({
  id,
  title,
  showName,
  tag,
  time,
  progress,
  cover,
  leading = "play",
  titleLines = 2,
  playing = false,
  longPress,
  onPlay,
  onMore,
}: EpisodeRowProps) {
  return (
    <Item
      {...longPress}
      variant="feed"
      className="touch-manipulation select-none [-webkit-touch-callout:none]"
    >
      <Link
        to={`/episodes/${id}`}
        aria-label={title}
        draggable={false}
        className="absolute inset-0 [-webkit-touch-callout:none]"
      />
      <ItemMedia className="relative z-10">
        {leading === "cover" && cover ? (
          <Button
            variant="plain"
            size="cover"
            aria-label={playing ? "Pause episode" : "Play episode"}
            onClick={onPlay}
            className="relative"
          >
            <img
              src={cover}
              alt=""
              draggable={false}
              className="absolute inset-0 size-full object-cover"
            />
            <span className="relative grid size-6 place-items-center rounded-full glass-dark text-foreground">
              {playing ? (
                <PauseIcon weight="fill" className="size-3" />
              ) : (
                <PlayIcon weight="fill" className="size-3" />
              )}
            </span>
          </Button>
        ) : (
          <Button
            variant="soft"
            size="icon"
            aria-label={playing ? "Pause episode" : "Play episode"}
            onClick={onPlay}
            className="size-10"
          >
            {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
          </Button>
        )}
      </ItemMedia>
      <ItemContent className="pointer-events-none min-w-0 gap-0">
        <RowTitle className={titleLines === 1 ? "truncate" : "line-clamp-2"}>
          {title}
        </RowTitle>
        <MetaLine tag={tag} source={showName} time={time} className="mt-1.5" />
        {progress !== undefined && (
          <Progress
            value={progress}
            aria-label="Listening progress"
            variant="muted"
            size="sm"
            className="mt-2"
          />
        )}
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
