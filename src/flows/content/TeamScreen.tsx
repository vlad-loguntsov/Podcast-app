import { AppScreen } from "@/shared/ui/AppScreen";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { NewsActionsSheet } from "@/shared/ui/NewsActionsSheet";
import { ErrorState } from "@/shared/ui/ErrorState";
import { FollowButton } from "@/shared/ui/FollowButton";
import { HostCard } from "@/shared/ui/HostCard";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { ShortsShelf } from "@/shared/ui/ShortsShelf";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { ContentSkeleton } from "./ContentSkeleton";
import { ContentTopBar } from "./ContentTopBar";
import { ShowTile } from "./ShowTile";
import { TeamAboutSheet } from "./TeamAboutSheet";
import { TeamFeed } from "./TeamFeed";
import { TeamHero } from "./TeamHero";
import { TeamMixPlate } from "./TeamMixPlate";
import { useTeamScreen } from "./useTeamScreen";
import { useTeamScreenData } from "./useTeamScreenData";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";

export default function TeamScreen() {
  const data = useTeamScreenData();
  const ui = useTeamScreen(data);
  return (
    <AppScreen
      miniPlayer={
        <MiniPlayer
          episode={ui.mini.episode}
          playing={ui.mini.playing}
          progress={ui.mini.progress}
          onToggle={ui.mini.onToggle}
          openState={ui.mini.openState}
        />
      }
    >
      <ContentTopBar
        compact={ui.compact}
        overImage={data.status !== "error"}
        onBack={ui.onBack}
        menu={ui.menu}
        title={
          <TopBarTitle thumb={{ kind: "team", src: data.team.logo }}>
            {data.team.shortName}
          </TopBarTitle>
        }
        action={
          ui.following ? undefined : (
            <FollowButton
              variant="pill"
              following={false}
              name={data.team.name}
              onFollow={ui.onFollow}
            />
          )
        }
      />

      {data.status === "loading" ? (
        <ContentSkeleton shape="team" />
      ) : data.status === "error" ? (
        <div className="px-4 pt-24">
          <ErrorState title={data.errorTitle} onRetry={ui.onRetry} />
        </div>
      ) : (
        <>
          <TeamHero
            name={data.team.name}
            shortName={data.team.shortName}
            meta={data.team.meta}
            about={data.team.about}
            logo={data.team.logo}
            monogram={data.team.monogram}
            video={data.team.video}
            poster={data.team.poster}
            following={ui.following}
            playoffBadges={data.playoff?.badges}
            onAboutMore={ui.about.onMore}
            onFollow={ui.onFollow}
            onUnfollowRequest={ui.onUnfollowRequest}
          >
            <TeamMixPlate
              title={data.mix.title}
              subtitle={data.mix.subtitle}
              artwork={data.mix.artwork}
              active={ui.mixPlate.active}
              playing={ui.mixPlate.playing}
              progress={ui.mixPlate.progress}
              timeLeft={ui.mixPlate.timeLeft}
              onOpen={ui.mixPlate.onOpen}
              onPlay={ui.mixPlate.onPlay}
            />
          </TeamHero>

          <div className="relative px-4">
            <div className="mt-5">
              <ShortsShelf shorts={data.shorts} seeAllTo="/shorts" />
            </div>

            <section aria-label="Shows" className="mt-8">
              <SectionHeader title="Shows" />
              <div className="mt-3 flex flex-col gap-1">
                {ui.shows.map((show) => (
                  <ShowTile key={show.id} {...show} />
                ))}
              </div>
            </section>

            {data.hosts.length > 0 && (
              <section aria-label="Hosts" className="mt-8">
                <SectionHeader title="Hosts" />
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {data.hosts.map((host) => (
                    <HostCard key={host.id} {...host} size="large" />
                  ))}
                </div>
              </section>
            )}

            <div className="mt-8">
              <TeamFeed
                chips={ui.chips}
                today={ui.today}
                earlier={ui.earlier}
              />
            </div>
          </div>
        </>
      )}

      <TeamAboutSheet
        open={ui.about.open}
        onOpenChange={ui.about.onOpenChange}
        name={data.team.name}
        meta={data.team.meta}
        logo={data.team.logo}
        monogram={data.team.monogram}
        backdrop={data.team.poster}
        story={data.team.story}
        facts={data.team.facts}
        achievements={data.team.achievements}
        links={data.team.links}
        following={ui.following}
        onFollow={ui.onFollow}
        onShare={ui.about.onShare}
        onUnfollow={ui.about.onUnfollow}
      />
      <UnfollowSheet {...ui.unfollow} />
      <EpisodeActionsSheet {...ui.episodeSheet} />
      <NewsActionsSheet {...ui.newsSheet} />
    </AppScreen>
  );
}
