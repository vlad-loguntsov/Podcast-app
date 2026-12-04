import { AppScreen } from "@/shared/ui/AppScreen";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { ShortSlide } from "./ShortSlide";
import { ShortsEndSlide } from "./ShortsEndSlide";
import { ShortsLoading } from "./ShortsLoading";
import { ShortsMoreSheet } from "./ShortsMoreSheet";
import { ShortsTopBar } from "./ShortsTopBar";
import { useShortsScreen } from "./useShortsScreen";
import { useShortsScreenData } from "./useShortsScreenData";

/**
 * Shorts tab (E4-1–E4-3): a full-screen vertical viewer, one short per
 * screen, Following | For you, the info island over the bottom. Always dark,
 * like the video it frames. No mini-player here (PD-18).
 */
export default function ShortsScreen() {
  const data = useShortsScreenData();
  const {
    pagerRef,
    pagerKey,
    feed,
    handleFeedChange,
    shorts,
    activeIndex,
    activeShort,
    paused,
    flashKey,
    muted,
    note,
    endSlide,
    handleScroll,
    handleNext,
    handleTogglePause,
    handleToggleMute,
    handlePointerDown,
    handlePointerUp,
    handleFollow,
    handleUnfollowRequest,
    moreOpen,
    setMoreOpen,
    handleMore,
    handleGoToSource,
    handleNotInterested,
    unfollowSheet,
  } = useShortsScreen(data);

  return (
    <div className="dark">
      <AppScreen tab="shorts" toastTheme="dark">
        {data.loading ? (
          <ShortsLoading />
        ) : (
          <>
            <div
              key={pagerKey}
              ref={pagerRef}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="fixed inset-x-0 top-(--devbar-height) bottom-0 mx-auto flex w-full max-w-[430px] touch-pan-y snap-y snap-mandatory flex-col overflow-y-auto overscroll-contain bg-background no-scrollbar"
            >
              {shorts.map((short, index) => (
                <ShortSlide
                  key={short.id}
                  short={short}
                  active={index === activeIndex}
                  muted={muted}
                  paused={paused}
                  flashKey={flashKey}
                  onTogglePause={handleTogglePause}
                  onFollow={handleFollow}
                  onUnfollowRequest={handleUnfollowRequest}
                  onNext={handleNext}
                />
              ))}
              <ShortsEndSlide {...endSlide} />
            </div>
            <ShortsTopBar
              feed={feed}
              onFeedChange={handleFeedChange}
              muted={muted}
              onToggleMute={handleToggleMute}
              onMore={handleMore}
              moreDisabled={!activeShort}
              note={note}
            />
            <ShortsMoreSheet
              open={moreOpen}
              onOpenChange={setMoreOpen}
              shortTitle={activeShort?.title ?? ""}
              sourceName={activeShort?.source.name ?? ""}
              poster={activeShort?.poster}
              onGoToSource={handleGoToSource}
              onNotInterested={handleNotInterested}
            />
            <UnfollowSheet {...unfollowSheet} />
          </>
        )}
      </AppScreen>
    </div>
  );
}
