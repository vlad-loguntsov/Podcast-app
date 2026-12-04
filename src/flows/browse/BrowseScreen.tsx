import { AppScreen } from "@/shared/ui/AppScreen";
import { ErrorState } from "@/shared/ui/ErrorState";
import { HostCard } from "@/shared/ui/HostCard";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { ShortsShelf } from "@/shared/ui/ShortsShelf";
import { StreakChip } from "@/shared/ui/StreakChip";
import { StreakSheet } from "@/shared/ui/StreakSheet";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { BrowseSearchResults } from "./BrowseSearchResults";
import { BrowseSkeleton } from "./BrowseSkeleton";
import { CityChips } from "./CityChips";
import { FeaturedBanner } from "./FeaturedBanner";
import { ReasonCards } from "./ReasonCards";
import { SearchBar } from "./SearchBar";
import { TileRail } from "./TileRail";
import { TopShowsList } from "./TopShowsList";
import { VideoRail } from "./VideoRail";
import { useBrowseScreen } from "./useBrowseScreen";
import { useBrowseScreenData } from "./useBrowseScreenData";

export default function BrowseScreen() {
  const data = useBrowseScreenData();
  const { barRef, ...ui } = useBrowseScreen(data);
  return (
    <AppScreen
      tab="browse"
      chromeHidden={ui.chromeHidden}
      onTabReselect={ui.onTabReselect}
      miniPlayer={
        ui.chromeHidden ? undefined : (
          <MiniPlayer
            episode={ui.mini.episode}
            playing={ui.mini.playing}
            progress={ui.mini.progress}
            onToggle={ui.mini.onToggle}
          />
        )
      }
    >
      <div
        data-searching={ui.searching}
        data-instant={ui.instant}
        className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-200 ease-out data-[instant=true]:transition-none data-[searching=true]:grid-rows-[0fr] data-[searching=true]:opacity-0 motion-reduce:transition-none"
      >
        <div inert={ui.searching} className="min-h-0 overflow-hidden">
          <ScreenHeader
            title="Browse"
            right={
              <StreakChip days={data.streakDays} onClick={ui.streak.onOpen} />
            }
          />
        </div>
      </div>
      <div className="pointer-events-none sticky top-(--devbar-height) isolate z-30 -mt-(--safe-top) px-4 pt-[calc(var(--safe-top)+0.25rem)] pb-3">
        <ProgressiveBlur visible={ui.pinned} />
        <div ref={barRef} className="pointer-events-auto">
          <SearchBar {...ui.bar} />
        </div>
      </div>
      <div
        key={ui.searching ? "search" : "browse"}
        data-animate={ui.animateContent}
        className="flex flex-1 flex-col px-4 data-[animate=true]:animate-in data-[animate=true]:duration-200 data-[animate=true]:fade-in-0 motion-reduce:animate-none"
      >
        {ui.searching ? (
          <BrowseSearchResults {...ui.search} />
        ) : data.status === "loading" ? (
          <div className="mt-2">
            <BrowseSkeleton />
          </div>
        ) : data.status === "error" ? (
          <ErrorState title="Couldn't load Browse" onRetry={ui.onRetry} />
        ) : (
          <div className="mt-2 flex flex-col gap-9 pb-4">
            <FeaturedBanner
              {...data.featured}
              canPlay={ui.featured.canPlay}
              playing={ui.featured.playing}
              onPlay={ui.featured.onPlay}
            />
            <TileRail tiles={data.tiles} />
            <TopShowsList shows={data.topShows} />
            <ReasonCards title={data.reasons.title} cards={ui.cards} />
            <VideoRail videos={data.videos} />
            <ShortsShelf
              shorts={data.shorts}
              title="Trending shorts"
              seeAllTo="/shorts"
            />
            <section aria-label="Hosts to know">
              <SectionHeader title="Hosts to know" />
              <div className="-mx-4 mt-3 flex gap-4 overflow-x-auto px-4 no-scrollbar">
                {data.hosts.map((host) => (
                  <HostCard key={host.id} {...host} size="compact" />
                ))}
              </div>
            </section>
            <CityChips cities={data.cities} />
          </div>
        )}
      </div>

      <StreakSheet
        open={ui.streak.open}
        onOpenChange={ui.streak.onOpenChange}
        days={data.streakDays}
        streak={data.streak}
        onPlayToday={ui.streak.playToday}
      />
      <UnfollowSheet {...ui.unfollow} />
    </AppScreen>
  );
}
