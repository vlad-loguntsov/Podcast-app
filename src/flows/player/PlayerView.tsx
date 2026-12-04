import { CaretDownIcon, WaveformIcon } from "@phosphor-icons/react";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { EpisodeDetails } from "./EpisodeDetails";
import { PlayerArtwork } from "./PlayerArtwork";
import { PlayerCompactBar } from "./PlayerCompactBar";
import { PlayerControls } from "./PlayerControls";
import { PlayerFrame } from "./PlayerFrame";
import { PlayerNotice } from "./PlayerNotice";
import { PlayerTitle } from "./PlayerTitle";
import { PlayerTopBar } from "./PlayerTopBar";
import { PlayerVideo } from "./PlayerVideo";
import type { PlayerData } from "./playerTypes";
import { SeekBar } from "./SeekBar";
import { usePlayerView } from "./usePlayerView";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * The full player's content (PD-15…PD-17): header, artwork or video, title,
 * seek bar with speed, the transport row, then the scroll part (Up next,
 * About, Hosts, the show, More episodes).
 */
export function PlayerView({ data }: { data: PlayerData }) {
  const { audioRef, videoRef, controlsRef, ...view } = usePlayerView(data);
  return (
    <PlayerFrame backdrop={view.current?.artwork}>
      {view.empty || !view.current ? (
        <>
          <header className="flex h-14 items-center px-2">
            <TopBarButton aria-label="Close player" onClick={view.leave}>
              <CaretDownIcon weight="bold" />
            </TopBarButton>
          </header>
          <div className="flex flex-1 items-center px-4 pb-20">
            <EmptyState
              icon={WaveformIcon}
              title="Nothing playing"
              description="Your wave picks up the latest from your teams."
              actionLabel="Play your wave"
              onAction={view.playWave}
            />
          </div>
        </>
      ) : (
        <>
          <audio
            ref={audioRef}
            src={view.current.audio}
            preload="metadata"
            onLoadedMetadata={view.playback.onLoadedMetadata}
            onTimeUpdate={view.playback.onTimeUpdate}
            onEnded={view.playback.onEnded}
          />
          <PlayerCompactBar
            visible={view.scrolledPast}
            artwork={view.current.artwork}
            title={view.current.title}
            showName={view.current.showName}
            playing={view.playback.playing}
            loading={view.loading}
            progress={view.playback.progress}
            onToggle={view.playback.togglePlay}
            onExpand={view.expand}
          />
          <PlayerTopBar
            mixName={view.mixName}
            showId={view.current.show.id}
            teamId={view.current.teamId}
            episodeId={view.current.id}
            onCollapse={view.leave}
            onShare={view.shareCurrent}
          />
          {view.error && (
            <div className="px-4 pb-3">
              <PlayerNotice
                tone="error"
                title="Couldn't play this episode"
                description={view.skipLabel}
                actionLabel="Retry"
                onAction={view.playback.retry}
              />
            </div>
          )}
          {view.isVideo && view.current.video ? (
            <PlayerVideo
              video={view.current.video}
              poster={view.current.poster}
              title={view.current.title}
              videoRef={videoRef}
              fullscreen={view.fullscreen}
              onEnterFullscreen={view.enterFullscreen}
              onExitFullscreen={view.exitFullscreen}
              playing={view.playback.playing}
              loading={view.loading}
              accentClassName={view.accentClassName}
              hasPrevious={view.playback.hasPrevious}
              hasNext={view.playback.hasNext}
              onPrevious={view.playback.previous}
              onSkipBack={view.playback.skipBack}
              onToggle={view.playback.togglePlay}
              onSkipForward={view.playback.skipForward}
              onNext={view.playback.next}
              speed={view.playback.speed}
              speeds={view.speeds}
              onSpeedChange={view.playback.setSpeed}
            />
          ) : (
            <PlayerArtwork
              covers={view.playback.queue}
              index={view.playback.index}
              hasNext={view.playback.hasNext}
              hasPrevious={view.playback.hasPrevious}
              onNext={view.playback.next}
              onPrevious={view.playback.previous}
            />
          )}
          <div className="flex flex-col gap-4 px-5 pt-6">
            <PlayerTitle
              title={view.current.title}
              showName={view.current.showName}
              showId={view.current.show.id}
              tag={view.current.tag}
              following={view.showFollowing}
              onFollow={view.follow}
              onUnfollowRequest={view.requestUnfollow}
            />
            <SeekBar
              value={view.seekValue}
              max={view.seekMax}
              elapsed={view.elapsed}
              remaining={view.remaining}
              speed={view.playback.speed}
              speeds={view.speeds}
              onSeekChange={view.playback.onSeekChange}
              onSeekCommit={view.playback.onSeekCommit}
              onSpeedChange={view.playback.setSpeed}
            />
            <div ref={controlsRef}>
              <PlayerControls
                playing={view.playback.playing}
                loading={view.loading}
                accentClassName={view.accentClassName}
                hasPrevious={view.playback.hasPrevious}
                hasNext={view.playback.hasNext}
                onPrevious={view.playback.previous}
                onSkipBack={view.playback.skipBack}
                onToggle={view.playback.togglePlay}
                onSkipForward={view.playback.skipForward}
                onNext={view.playback.next}
              />
            </div>
            {view.notice && (
              <PlayerNotice
                tone="info"
                title={view.notice}
                actionLabel="Stop"
                onAction={view.stopMix}
              />
            )}
          </div>
          <div className="pt-8">
            <EpisodeDetails
              upNext={view.upNext}
              meta={view.current.meta}
              summary={view.summary}
              moreNotes={view.moreNotes}
              hosts={view.current.hosts}
              show={view.current.show}
              showFollowing={view.showFollowing}
              onFollowShow={view.follow}
              onUnfollowShowRequest={view.requestUnfollow}
              moreEpisodes={view.moreEpisodes}
            />
          </div>
          <EpisodeActionsSheet {...view.actionsSheet} />
          <UnfollowSheet
            open={view.unfollowOpen}
            onOpenChange={view.setUnfollowOpen}
            name={view.current.showName}
            kind="show"
            artwork={view.current.show.cover}
            onUnfollow={view.unfollow}
          />
        </>
      )}
    </PlayerFrame>
  );
}
