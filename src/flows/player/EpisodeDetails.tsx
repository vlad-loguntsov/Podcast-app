import { CaretDownIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import type { EpisodeRowProps } from "@/shared/ui/EpisodeRow.types";
import { FollowButton } from "@/shared/ui/FollowButton";
import { HostCard } from "@/shared/ui/HostCard";
import type { LongPressHandlers } from "@/shared/ui/longPress";
import type { HostCardData } from "@/shared/ui/HostCard.types";
import { RowTitle } from "@/shared/ui/RowTitle";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { Heading, Text } from "@/shared/ui/typography";
import type { PlayerShow } from "./playerTypes";
import { QueueRow } from "./QueueRow";

/**
 * The scroll part shared by the player and the episode page (PD-16, PD-17):
 * Up next (player only, a queue row with the cover: tap plays it) → About
 * this episode (expandable) → Hosts → the show with Follow → More episodes.
 * Every episode row has Play and ⋯.
 */
export function EpisodeDetails({
  upNext,
  meta,
  summary,
  moreNotes,
  hosts,
  show,
  showFollowing,
  onFollowShow,
  onUnfollowShowRequest,
  moreEpisodes,
}: {
  /** Player only: the next queue item, drawn like a row of the Queue page. */
  upNext?: {
    title: string;
    artwork: string;
    /** The show name. */
    meta: string;
    /** Duration or time left. */
    time: string;
    onSelect: () => void;
    /** A long press opens the same sheet as ⋯ (PO 2026-12-03). */
    longPress: LongPressHandlers;
    onMore: () => void;
  };
  /** Date and duration; the episode page shows them next to Play instead. */
  meta?: string;
  /** First paragraph of the notes, clamped to 3 lines until expanded. */
  summary: string;
  moreNotes: string[];
  hosts: HostCardData[];
  show: PlayerShow;
  showFollowing: boolean;
  onFollowShow: () => void;
  onUnfollowShowRequest: () => void;
  moreEpisodes: EpisodeRowProps[];
}) {
  return (
    <div className="flex flex-col gap-8 px-4">
      {upNext && (
        <section className="flex flex-col gap-1">
          <SectionHeader
            title="Up next"
            linkLabel="Queue"
            linkTo="/player/queue"
          />
          <div className="-mx-2.5">
            <QueueRow
              kind="upcoming"
              title={upNext.title}
              artwork={upNext.artwork}
              meta={upNext.meta}
              time={upNext.time}
              onSelect={upNext.onSelect}
              longPress={upNext.longPress}
              onMore={upNext.onMore}
            />
          </div>
        </section>
      )}

      <section className="flex flex-col gap-2">
        <Heading level={3} as="h2" className="text-content-foreground">
          About this episode
        </Heading>
        {meta && (
          <Text variant="small" className="text-subtle-foreground">
            {meta}
          </Text>
        )}
        <Collapsible className="group/notes flex flex-col items-start gap-3">
          <Text className="line-clamp-3 text-muted-foreground group-data-[state=open]/notes:line-clamp-none">
            {summary}
          </Text>
          <CollapsibleContent className="flex flex-col gap-3">
            {moreNotes.map((paragraph) => (
              <Text key={paragraph} className="text-muted-foreground">
                {paragraph}
              </Text>
            ))}
          </CollapsibleContent>
          {moreNotes.length > 0 && (
            <CollapsibleTrigger asChild>
              <Button
                variant="plain"
                size="sm"
                className="-ml-2.5 text-content-foreground"
              >
                <span className="group-data-[state=open]/notes:hidden">
                  More
                </span>
                <span className="hidden group-data-[state=open]/notes:inline">
                  Less
                </span>
                <CaretDownIcon
                  weight="bold"
                  data-icon="inline-end"
                  className="transition-transform group-data-[state=open]/notes:rotate-180"
                />
              </Button>
            </CollapsibleTrigger>
          )}
        </Collapsible>
      </section>

      {hosts.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionHeader title="Hosts" />
          <div className="flex gap-3">
            {hosts.map((host) => (
              <HostCard key={host.id} {...host} size="compact" />
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-3">
        <SectionHeader title="From the show" />
        <Card variant="pressable" className="flex-row items-center gap-3 p-2.5">
          <Link
            to={`/shows/${show.id}`}
            aria-label={show.title}
            className="absolute inset-0"
          />
          <img
            src={show.cover}
            alt=""
            className="pointer-events-none size-14 shrink-0 rounded-sm object-cover"
          />
          <div className="pointer-events-none min-w-0 flex-1">
            <RowTitle className="truncate">{show.title}</RowTitle>
            <Text
              as="div"
              variant="small"
              className="mt-1.5 truncate text-subtle-foreground"
            >
              {show.meta}
            </Text>
          </div>
          <div className="relative z-10">
            <FollowButton
              variant="icon"
              following={showFollowing}
              name={show.title}
              onFollow={onFollowShow}
              onUnfollowRequest={onUnfollowShowRequest}
            />
          </div>
        </Card>
      </section>

      {moreEpisodes.length > 0 && (
        <section className="flex flex-col gap-1">
          <SectionHeader
            title="More episodes"
            linkLabel="See all"
            linkTo={`/shows/${show.id}`}
          />
          <div>
            {moreEpisodes.map((episode) => (
              <EpisodeRow key={episode.id} {...episode} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
