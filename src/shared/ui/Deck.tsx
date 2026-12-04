/**
 * @custom Arc card deck: no shadcn component moves cards along an arc with drag, flick and wheel (hi-fi Home deck).
 * @approved Vlad Loguntsov 2026-12-03
 */
import { DeckMediaCard } from "./DeckMediaCard";
import { DeckSystemCard } from "./DeckSystemCard";
import type { DeckProps } from "./Deck.types";

/**
 * The Home deck (PD-6, PD-8, hi-fi v15): cards on a wide arc, the centre one
 * solid and tinted in its cover's hue, side cards dark glass. Markup only: the
 * owning screen hook poses the cards (deckMotion.ts) through `deckRef`, sets
 * --ctr, --dim, --glow and the tint stops --c-top/--c-mid/--c-bottom on each
 * card, and handles the pointer, wheel, tap and key events passed in.
 * Media cards and system cards (Continue listening, Find more teams) share
 * the same shell. Optional dashed slots after the cards mark places still to
 * fill (onboarding builds the deck into them); they pose like cards.
 */
export function Deck({
  cards,
  slots,
  episodeIndex,
  live,
  swappingId,
  deckRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onWheel,
  onClick,
  onKeyDown,
}: DeckProps) {
  return (
    <div
      ref={deckRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Your deck"
      className="relative h-[370px] touch-pan-y select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onWheel={onWheel}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      {cards.map((card, i) => (
        <div
          key={card.id}
          data-deck-card=""
          data-index={i}
          role="button"
          tabIndex={0}
          aria-label={card.title}
          className="absolute top-0 left-[calc(50%-131px)] isolate h-[344px] w-[262px] origin-bottom cursor-pointer overflow-hidden rounded-xl glass-dark p-2.5 shadow-[0_22px_56px_-14px_var(--glow,transparent)] transition-[scale] duration-200 ease-out will-change-transform outline-none focus-visible:ring-2 focus-visible:ring-ring data-[pressed=true]:scale-[.965]"
        >
          <div className="absolute inset-0 -z-20 bg-card opacity-(--ctr)" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-(--c-top) via-(--c-mid) via-48% to-(--c-bottom) opacity-(--ctr)" />
          <div className="absolute inset-0 -z-10 bg-radial-[120%_60%_at_15%_0%] from-(--c-top)/70 to-transparent to-70% opacity-(--ctr)" />
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-hairline ring-inset opacity-(--ctr)" />
          {card.kind === "media" ? (
            <DeckMediaCard
              card={card}
              episodeIndex={episodeIndex[card.id] ?? 0}
              live={live?.cardId === card.id ? live : undefined}
              swapping={swappingId === card.id}
            />
          ) : (
            <DeckSystemCard card={card} />
          )}
        </div>
      ))}
      {slots?.map((slot, i) => (
        <div
          key={slot}
          aria-hidden
          data-deck-card=""
          data-deck-slot=""
          data-index={cards.length + i}
          className="pointer-events-none absolute top-0 left-[calc(50%-131px)] h-[344px] w-[262px] origin-bottom rounded-xl border-2 border-dashed border-foreground/25 glass-dark will-change-transform"
        />
      ))}
    </div>
  );
}
