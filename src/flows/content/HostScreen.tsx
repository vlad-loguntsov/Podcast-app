import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { Monogram } from "@/shared/ui/Monogram";
import { Heading, Text } from "@/shared/ui/typography";
import { ContentSkeleton } from "./ContentSkeleton";
import { ContentTopBar } from "./ContentTopBar";
import { ShowTile } from "./ShowTile";
import { useHostScreen } from "./useHostScreen";
import { useHostScreenData } from "./useHostScreenData";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";

export default function HostScreen() {
  const data = useHostScreenData();
  const ui = useHostScreen(data);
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
      <ContentTopBar
        compact={ui.compact}
        onBack={ui.onBack}
        menu={ui.menu}
        title={
          <TopBarTitle thumb={{ kind: "host", src: data.host.photo }}>
            {data.host.name}
          </TopBarTitle>
        }
      />

      {data.status === "loading" ? (
        <ContentSkeleton shape="host" />
      ) : data.status === "error" ? (
        <div className="px-4 pt-24">
          <ErrorState title={data.errorTitle} onRetry={ui.onRetry} />
        </div>
      ) : (
        <div className="px-4">
          <section className="flex flex-col items-center pt-[4.5rem] text-center">
            <Avatar className="size-32">
              <AvatarImage src={data.host.photo} alt="" />
              <AvatarFallback>
                <Monogram>{data.host.initials}</Monogram>
              </AvatarFallback>
            </Avatar>
            <Heading level={2} as="h1" className="mt-4">
              {data.host.name}
            </Heading>
            <Text variant="muted">{data.host.role}</Text>
            <Text
              className={`mt-3 text-muted-foreground ${ui.bioOpen ? "" : "line-clamp-2"}`}
            >
              {data.host.bio}
            </Text>
            <Button
              variant="plain"
              onClick={ui.onToggleBio}
              aria-expanded={ui.bioOpen}
              className="mt-0.5 h-auto px-1 text-content-foreground"
            >
              {ui.bioOpen ? "Less" : "More"}
            </Button>
          </section>

          {ui.shows.length > 0 && (
            <section aria-label="Shows" className="mt-8">
              <SectionHeader title="Shows" />
              <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-5">
                {ui.shows.map((show) => (
                  <ShowTile key={show.id} {...show} />
                ))}
              </div>
            </section>
          )}

          {ui.episodes.length > 0 && (
            <section aria-label="Latest episodes" className="mt-8">
              <SectionHeader title="Latest episodes" />
              <div className="mt-1 flex flex-col">
                {ui.episodes.map((episode) => (
                  <EpisodeRow key={episode.id} {...episode} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <UnfollowSheet {...ui.unfollow} />
      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
