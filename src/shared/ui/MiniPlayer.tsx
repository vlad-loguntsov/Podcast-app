/**
 * @custom Mini-player seeking: Slider jumps to the finger and blocks page scroll, so it can't cover a card that also opens the player.
 * @approved Vlad Loguntsov 2026-12-04
 */
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Text } from "./typography";
import type { MiniPlayerProps } from "./MiniPlayer.types";
import { RowTitle } from "./RowTitle";
import { miniPlayerLinkRef } from "./miniPlayerMorph";
import { miniPlayerSeekRef } from "./miniPlayerSeek";
import { tintMiniPlayerOnLoad, tintMiniPlayerRef } from "./miniPlayerTint";

/**
 * Mini-player card right above the tab bar (E3-8): artwork, episode title,
 * show, Play/Pause and a thin listening line. Its colour comes from the
 * artwork, like the cards on Home (D9, miniPlayerTint.ts); until the cover
 * has loaded it uses the neutral chrome fill. Screens decide when to show it
 * (hidden on Home while the deck is in view, and in Shorts).
 *
 * - Tap anywhere except the button: the card morphs into the full player
 *   (miniPlayerMorph.ts).
 * - Drag sideways along the card: seeks (miniPlayerSeek.ts). The card
 *   brightens, the line thickens and the show name gives way to the time
 *   being scrubbed ("12:40 / 24:00", never a percent; with an unknown
 *   duration the show name stays). Vertical drags still scroll the page.
 *
 * The surface is Card, fill `artwork`. Seeking stays ours: the library Slider
 * jumps to the finger and blocks page scrolling, so it can't cover a card that
 * also opens the player.
 */
export function MiniPlayer({
  episode,
  playing,
  progress,
  onToggle,
  openState,
}: MiniPlayerProps) {
  return (
    <Card
      ref={miniPlayerSeekRef}
      data-mini-player
      data-progress={progress}
      data-duration={episode.duration}
      variant="pressable"
      fill="artwork"
      className="group/mini h-16 touch-pan-y flex-row items-center gap-3 px-2 select-none [--seek:0]"
    >
      <Link
        to="/player"
        state={openState}
        aria-label={`Open player: ${episode.title}`}
        draggable={false}
        ref={miniPlayerLinkRef}
        className="absolute inset-0"
      />
      <img
        ref={tintMiniPlayerRef}
        data-mini-artwork
        src={episode.artwork}
        alt=""
        draggable={false}
        onLoad={tintMiniPlayerOnLoad}
        className="pointer-events-none size-12 shrink-0 rounded-sm object-cover"
      />
      <div data-mini-meta className="pointer-events-none min-w-0 flex-1">
        <RowTitle className="truncate">{episode.title}</RowTitle>
        <Text
          as="div"
          variant="small"
          className={
            episode.duration > 0
              ? "truncate text-muted-foreground group-data-seeking/mini:hidden"
              : "truncate text-muted-foreground"
          }
        >
          {episode.showName}
        </Text>
        <Text
          as="div"
          variant="small"
          aria-hidden
          data-mini-readout
          className={
            episode.duration > 0
              ? "hidden truncate text-foreground group-data-seeking/mini:block"
              : "hidden"
          }
        />
      </div>
      <Button
        variant="plain"
        size="icon-lg"
        aria-label={playing ? "Pause" : "Play"}
        data-mini-toggle
        onClick={onToggle}
        className="relative z-10 size-11 text-foreground [&_svg:not([class*='size-'])]:size-6"
      >
        {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
      </Button>
      <Progress
        value={progress}
        aria-label="Listening progress"
        data-mini-line
        variant="imagery"
        size="edge"
        className="pointer-events-none absolute inset-x-3 bottom-0 w-auto group-data-seeking/mini:opacity-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-3 bottom-0 h-1 overflow-hidden rounded-full bg-foreground/25 opacity-0 group-data-seeking/mini:opacity-100"
      >
        <div className="size-full origin-left scale-x-(--seek) bg-foreground" />
      </div>
    </Card>
  );
}
