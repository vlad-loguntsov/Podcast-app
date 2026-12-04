import { AppScreen } from "@/shared/ui/AppScreen";
import { Deck } from "@/shared/ui/Deck";
import { DeckControls } from "@/shared/ui/DeckControls";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { NewsActionsSheet } from "@/shared/ui/NewsActionsSheet";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { StreakChip } from "@/shared/ui/StreakChip";
import { StreakSheet } from "@/shared/ui/StreakSheet";
import { Heading, Text } from "@/shared/ui/typography";
import { HomeBackdrop } from "./HomeBackdrop";
import { HomeDeckSkeleton } from "./HomeDeckSkeleton";
import { HomeFeedList } from "./HomeFeedList";
import { HomeShortsRow } from "./HomeShortsRow";
import { HomeTagBar } from "./HomeTagBar";
import { TuneWaveSheet } from "@/shared/ui/TuneWaveSheet";
import { useHomeScreen } from "./useHomeScreen";
import { useHomeScreenData } from "./useHomeScreenData";

export default function HomeScreen() {
  const data = useHomeScreenData();
  const [
    ui,
    { root, hero, header, controls, today, stick, tagBar, shorts, deck, audio },
  ] = useHomeScreen(data);
  return (
    <AppScreen
      tab="home"
      chromeHidden={ui.intro}
      miniPlayer={
        ui.miniPlayer ? (
          <MiniPlayer {...ui.miniPlayer} onToggle={ui.player.toggle} />
        ) : undefined
      }
    >
      <div ref={root} data-intro={ui.intro} className="group/home relative">
        {/* The hero shader runs up under the status bar (-safe-top) and down
            under Today and the tags, and fades out by a mask: no panel or
            clip edge cuts it (T-027). */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-(--safe-top) overflow-clip h-[calc(var(--hero-h)+var(--safe-top)+180px)] mask-b-from-[calc(100%-240px)] mask-b-to-100%"
        >
          <HomeBackdrop tones={ui.tones} />
        </div>
        {/* Native scroll-snap points (html snaps on y only while the page is
            above or at the feed): the first screen, and the feed with the
            tags stuck at the top. The feed area keeps the feed point valid
            while the user starts scrolling into it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-(--snap-top) h-px snap-start"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-(--snap-feed) -bottom-(--snap-tail) snap-start"
        />
        <section ref={hero} className="relative h-(--hero-h) overflow-clip">
          <header
            ref={header}
            className="absolute inset-x-4 top-1 z-10 flex items-center gap-2 transition-[opacity,translate] duration-500 group-data-[intro=true]/home:-translate-y-4 group-data-[intro=true]/home:opacity-0"
          >
            <Heading level={2} as="h1" className="flex-1">
              Home
            </Heading>
            <StreakChip days={data.streakDays} onClick={ui.streak.openSheet} />
          </header>
          <div className="absolute inset-x-0 top-(--deck-top) z-[4] origin-top scale-(--deck-s)">
            {ui.showDeckSkeleton ? (
              <HomeDeckSkeleton />
            ) : (
              <Deck
                cards={ui.cards}
                episodeIndex={ui.player.episodeIndex}
                live={ui.player.live}
                swappingId={ui.player.swappingId}
                deckRef={deck}
                onPointerDown={ui.deck.handlePointerDown}
                onPointerMove={ui.deck.handlePointerMove}
                onPointerUp={ui.deck.handleRelease}
                onPointerCancel={ui.deck.handleRelease}
                onWheel={ui.deck.handleWheel}
                onClick={ui.deck.handleClick}
                onKeyDown={ui.deck.handleKeyDown}
              />
            )}
          </div>
          <div
            ref={controls}
            className="absolute inset-x-0 top-(--ctl-top) z-[5]"
          >
            <DeckControls
              {...ui.controls}
              playing={ui.player.isPlayingShown}
              prevDisabled={ui.player.prevDisabled}
              nextDisabled={ui.player.nextDisabled}
              aux={ui.player.aux}
              disabled={ui.showDeckSkeleton}
              intro={ui.intro}
              onQueue={ui.openQueue}
              onPrev={ui.player.previous}
              onPlay={ui.handlePlay}
              onNext={ui.player.next}
              onAux={ui.handleAux}
            />
          </div>
        </section>
        <section
          ref={today}
          className="relative flex items-baseline justify-between px-4 transition-opacity duration-500 group-data-[intro=true]/home:opacity-0"
        >
          <Heading level={2} className="text-content-foreground">
            {data.feedTitle}
          </Heading>
          <Text as="span" variant="small" className="text-subtle-foreground">
            {ui.feed.countLabel}
          </Text>
        </section>
        {/* Shorts and tags stick under the status bar. Their backing is the
            shared progressive blur (D19), shown only while stuck: no fill,
            no corners. It grows upward over --safe-top, so the status bar
            area is covered too and the stuck bar reaches the top edge; the
            bar's own content stays below the clock. At rest it is off, so
            the shader runs under the status bar uninterrupted (T-031). */}
        <div
          ref={stick}
          data-stuck={ui.scroll.stuck}
          className="group/stick sticky top-[calc(var(--safe-top)+var(--devbar-height))] bottom-(--stick-b) z-30 isolate transition-opacity duration-500 group-data-[intro=true]/home:pointer-events-none group-data-[intro=true]/home:opacity-0"
        >
          <ProgressiveBlur
            visible={ui.scroll.stuck}
            tint={false}
            className="absolute inset-x-0 -top-(--safe-top) -bottom-8 -z-10"
          />
          {/* One eased tint while stuck (T-037, replaces the blur's own tint
              plus T-035's extra layers): solid behind the status bar and the
              Shorts and most of the tag row, then an ease-in-out-sine curve
              from the chips' lower half to 32px below the bar (56px), so the
              page doesn't show through the chips (PO 2026-12-03: lower) and
              still shows again soon under the bar. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-(--safe-top) -bottom-8 -z-10 edge-fade transition-opacity duration-200 [--edge-fade-size:56px] [--edge-fade-max:98%] group-data-[stuck=false]/stick:opacity-0"
          />
          <HomeShortsRow
            shorts={data.shorts}
            open={ui.scroll.shortsOpen}
            rowRef={shorts}
          />
          {/* The intro moves the tags, not the sticky block: the scroll hook
              measures that block to know how far Shorts are open. */}
          <div
            ref={tagBar}
            className="py-3 transition-[translate] duration-500 group-data-[intro=true]/home:translate-y-6"
          >
            <HomeTagBar tags={ui.feed.tags} />
          </div>
        </div>
        <div className="relative transition-opacity duration-500 group-data-[intro=true]/home:opacity-0">
          <HomeFeedList
            status={ui.feed.status}
            today={ui.feed.today}
            earlier={ui.feed.earlier}
            empty={ui.feed.empty}
            onRetry={ui.feed.retry}
          />
        </div>
      </div>
      {/* Status bar backing while the deck scrolls away (between rest and
          stuck): the same progressive blur, over the status bar only. Once
          the bar sticks, its own blur covers the status bar instead, so the
          two never stack. At rest the shader shows under the clock. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-30 isolate mx-auto h-[calc(var(--safe-top)+18px)] max-w-[430px]"
      >
        <ProgressiveBlur
          visible={ui.scroll.scrolled && !ui.scroll.stuck}
          className="absolute inset-0"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 mx-auto h-[150px] max-w-[430px] edge-fade edge-fade-b [--edge-fade-size:70%]"
      />
      <audio ref={audio} loop preload="none" />
      <StreakSheet
        open={ui.streak.open}
        onOpenChange={ui.streak.onOpenChange}
        days={data.streakDays}
        streak={data.streak}
        onPlayToday={ui.streak.playToday}
      />
      <TuneWaveSheet {...ui.tune} />
      <EpisodeActionsSheet {...ui.feed.actions} />
      <NewsActionsSheet {...ui.feed.newsActions} />
    </AppScreen>
  );
}
