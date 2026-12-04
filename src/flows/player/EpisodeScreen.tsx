import { CaretLeftIcon, DotsThreeIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { ErrorState } from "@/shared/ui/ErrorState";
import { MetaTime } from "@/shared/ui/MetaTime";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ProgressiveBlur } from "@/shared/ui/ProgressiveBlur";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { Text } from "@/shared/ui/typography";
import { EpisodeDetails } from "./EpisodeDetails";
import { PlayerTitle } from "./PlayerTitle";
import { useEpisodeScreen } from "./useEpisodeScreen";
import { useEpisodeScreenData } from "./useEpisodeScreenData";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Episode page (/episodes/:id, PD-17): the player's scroll template, but
 * nothing plays until Play. Whatever plays now continues in the mini-player.
 */
export default function EpisodeScreen() {
  const data = useEpisodeScreenData();
  const page = useEpisodeScreen(data);
  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={page.mini.episode}
          playing={page.mini.playing}
          progress={page.mini.progress}
          onToggle={page.mini.onToggle}
        />
      }
    >
      <div className="relative isolate">
        {page.episode && page.status === "ready" && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-(--safe-top) -z-10 h-[calc(460px+var(--safe-top))] overflow-hidden"
          >
            <img
              src={page.episode.artwork}
              alt=""
              className="size-full scale-150 object-cover opacity-70 blur-3xl saturate-150"
            />
            <div className="absolute inset-0 bg-linear-to-b from-scrim via-scrim to-background" />
          </div>
        )}
        <header className="sticky top-(--devbar-height) isolate z-30 -mt-(--safe-top) flex h-[calc(3.5rem+var(--safe-top))] items-center px-2 pt-(--safe-top)">
          <ProgressiveBlur />
          <TopBarButton variant="glass" aria-label="Back" onClick={page.back}>
            <CaretLeftIcon weight="bold" />
          </TopBarButton>
        </header>

        {page.status === "loading" ? (
          <div
            className="flex flex-col items-center gap-4 px-5 pt-2"
            aria-label="Loading"
          >
            <Skeleton className="size-56 rounded-xl" />
            <Skeleton className="mt-2 h-6 w-full" />
            <Skeleton className="h-4 w-2/3 self-start" />
            <Skeleton className="h-12 w-32 self-start rounded-full" />
            <Skeleton className="mt-4 h-24 w-full rounded-xl" />
          </div>
        ) : page.status === "error" || !page.episode ? (
          <div className="px-4 pt-16">
            <ErrorState
              title="Couldn't load this episode"
              onRetry={page.retry}
            />
          </div>
        ) : (
          <>
            {page.isVideo ? (
              <div className="relative aspect-video w-full overflow-hidden bg-card">
                <img
                  src={page.episode.poster}
                  alt={page.episode.title}
                  className="size-full object-cover"
                />
                <Button
                  variant="glass"
                  size="icon"
                  aria-label={`Play ${page.episode.title}`}
                  onClick={page.play}
                  className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 [&_svg:not([class*='size-'])]:size-7"
                >
                  <PlayIcon weight="fill" />
                </Button>
              </div>
            ) : (
              <div className="flex justify-center px-5 pt-1">
                <img
                  src={page.episode.artwork}
                  alt={page.episode.title}
                  className="size-56 rounded-xl object-cover shadow-cover"
                />
              </div>
            )}

            <div className="flex flex-col gap-4 px-5 pt-6">
              <PlayerTitle
                title={page.episode.title}
                showName={page.episode.showName}
                showId={page.episode.show.id}
                tag={page.episode.tag}
                following={page.showFollowing}
                onFollow={page.follow}
                onUnfollowRequest={page.requestUnfollow}
              />
              <div className="flex items-center gap-3">
                <Button
                  variant="accent"
                  size="play"
                  onClick={page.play}
                  className={`h-12 gap-2 px-6 [&_svg:not([class*='size-'])]:size-5 ${page.accentClassName}`}
                >
                  <PlayIcon weight="fill" data-icon="inline-start" />
                  {page.playLabel}
                </Button>
                <Text
                  variant="small"
                  className="min-w-0 flex-1 truncate text-subtle-foreground"
                >
                  {page.episode.meta}
                </Text>
                <Button
                  variant="soft"
                  size="icon"
                  aria-label="Episode actions"
                  onClick={page.openEpisodeActions}
                  className="size-10 [&_svg:not([class*='size-'])]:size-5"
                >
                  <DotsThreeIcon weight="bold" />
                </Button>
              </div>
              {page.started && (
                <div className="flex items-center gap-3 text-subtle-foreground">
                  <Progress
                    value={page.progress}
                    aria-label="Listening progress"
                    variant="muted"
                    size="sm"
                    className="flex-1"
                  />
                  <MetaTime className="shrink-0">{page.timeLabel}</MetaTime>
                </div>
              )}
            </div>

            <div className="pt-8">
              <EpisodeDetails
                summary={page.summary}
                moreNotes={page.moreNotes}
                hosts={page.episode.hosts}
                show={page.episode.show}
                showFollowing={page.showFollowing}
                onFollowShow={page.follow}
                onUnfollowShowRequest={page.requestUnfollow}
                moreEpisodes={page.moreEpisodes}
              />
            </div>
            <UnfollowSheet
              open={page.unfollowOpen}
              onOpenChange={page.setUnfollowOpen}
              name={page.episode.showName}
              kind="show"
              artwork={page.episode.show.cover}
              onUnfollow={page.unfollow}
            />
          </>
        )}
        <EpisodeActionsSheet {...page.actionsSheet} />
      </div>
    </AppScreen>
  );
}
