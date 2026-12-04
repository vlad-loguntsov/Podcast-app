import { ArrowsDownUpIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { ErrorState } from "@/shared/ui/ErrorState";
import { FollowButton } from "@/shared/ui/FollowButton";
import { HostCard } from "@/shared/ui/HostCard";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { ShortsShelf } from "@/shared/ui/ShortsShelf";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { Heading } from "@/shared/ui/typography";
import { ContentSkeleton } from "./ContentSkeleton";
import { ContentTopBar } from "./ContentTopBar";
import { ShowHero } from "./ShowHero";
import { useShowScreen } from "./useShowScreen";
import { useShowScreenData } from "./useShowScreenData";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";

export default function ShowScreen() {
  const data = useShowScreenData();
  const ui = useShowScreen(data);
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
        overImage={data.status === "ready"}
        onBack={ui.onBack}
        menu={ui.menu}
        title={
          <TopBarTitle thumb={{ kind: "show", src: data.show.cover }}>
            {data.show.title}
          </TopBarTitle>
        }
        action={
          ui.following ? undefined : (
            <FollowButton
              variant="pill"
              following={false}
              name={data.show.title}
              onFollow={ui.onFollow}
            />
          )
        }
      />

      {data.status === "loading" ? (
        <ContentSkeleton shape="show" />
      ) : data.status === "error" ? (
        <div className="px-4 pt-24">
          <ErrorState title={data.errorTitle} onRetry={ui.onRetry} />
        </div>
      ) : (
        <>
          <ShowHero
            title={data.show.title}
            cover={data.show.cover}
            meta={data.show.meta}
            description={data.show.description}
            descriptionOpen={ui.descriptionOpen}
            onToggleDescription={ui.onToggleDescription}
            tag={data.show.tag}
            latestPlaying={ui.latestPlaying}
            playLatestLabel={ui.playLatestLabel}
            onPlayLatest={ui.onPlayLatest}
            following={ui.following}
            onFollow={ui.onFollow}
            onUnfollowRequest={ui.onUnfollowRequest}
          />

          <div className="px-4">
            {data.shorts.length > 0 && (
              <div className="mt-7">
                <ShortsShelf shorts={data.shorts} seeAllTo="/shorts" />
              </div>
            )}

            {data.hosts.length > 0 && (
              <section aria-label="Hosts" className="mt-8">
                <SectionHeader title="Hosts" />
                <div className="mt-3 flex gap-3">
                  {data.hosts.map((host) => (
                    <HostCard key={host.id} {...host} size="compact" />
                  ))}
                </div>
              </section>
            )}

            <section aria-label="Episodes" className="mt-8">
              <div className="flex items-center justify-between gap-3">
                <Heading level={3} as="h2" className="text-content-foreground">
                  Episodes
                </Heading>
                <Button
                  variant="plain"
                  size="sm"
                  onClick={ui.onToggleSort}
                  className="-mr-2 text-muted-foreground"
                >
                  {ui.sortLabel}
                  <ArrowsDownUpIcon weight="bold" data-icon="inline-end" />
                </Button>
              </div>
              <div className="mt-1 flex flex-col">
                {ui.episodes.map((episode) => (
                  <EpisodeRow key={episode.id} {...episode} />
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      <UnfollowSheet {...ui.unfollow} />
      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
