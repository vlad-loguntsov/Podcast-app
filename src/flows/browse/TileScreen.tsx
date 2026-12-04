import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { TileEntityRow } from "./TileEntityRow";
import { TileHeader } from "./TileHeader";
import { TileSkeleton } from "./TileSkeleton";
import { useTileScreen } from "./useTileScreen";
import { useTileScreenData } from "./useTileScreenData";

export default function TileScreen() {
  const data = useTileScreenData();
  const ui = useTileScreen(data);
  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
        />
      }
    >
      {data.status === "loading" ? (
        <TileSkeleton />
      ) : data.status === "error" ? (
        <>
          <ScreenHeader title="" onBack={ui.onBack} />
          <div className="px-4 pt-16">
            <ErrorState title={data.errorTitle} onRetry={ui.onRetry} />
          </div>
        </>
      ) : (
        <>
          <TileHeader
            title={data.title}
            subtitle={data.subtitle}
            tone={data.tone}
            badge={data.badge}
            image={data.image}
            icon={data.icon}
            onBack={ui.onBack}
          />
          <div
            className={`flex gap-8 px-4 pb-4 ${
              data.teamsFirst ? "flex-col-reverse" : "flex-col"
            }`}
          >
            {ui.shows.length > 0 && (
              <section aria-label={data.showsTitle}>
                <SectionHeader title={data.showsTitle} />
                <div className="mt-1 flex flex-col">
                  {ui.shows.map((show) => (
                    <TileEntityRow key={show.id} {...show} />
                  ))}
                </div>
              </section>
            )}
            {ui.teams.length > 0 && (
              <section aria-label="Teams">
                <SectionHeader title="Teams" />
                <div className="mt-1 flex flex-col">
                  {ui.teams.map((team) => (
                    <TileEntityRow key={team.id} {...team} />
                  ))}
                </div>
              </section>
            )}
            {ui.episodes.length > 0 && (
              <section aria-label="Latest episodes">
                <SectionHeader title="Latest episodes" />
                <div className="mt-1 flex flex-col">
                  {ui.episodes.map((episode) => (
                    <EpisodeRow key={episode.id} {...episode} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </>
      )}

      <ProgressiveBlur
        visible={ui.scrolled}
        className="fixed inset-x-0 top-(--devbar-height) z-30 mx-auto h-[calc(var(--safe-top)+1.5rem)] w-full max-w-[430px]"
      />
      <UnfollowSheet {...ui.unfollow} />
      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
