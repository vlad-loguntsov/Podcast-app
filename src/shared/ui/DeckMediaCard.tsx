import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Heading, Text } from "./typography";
import type { DeckMediaCardProps } from "./DeckMediaCard.types";
import { Caption } from "./Caption";
import { MetaTime } from "./MetaTime";

/**
 * Content of a media deck card (hi-fi .card): square cover with story-style
 * segments (one per episode), a tag row (topic/team tag, then "N new"), the
 * title and a footer with the episode and its time at the right end. While
 * the card is playing, the episode becomes the title and a listening bar with
 * the time left replaces the footer. A card started earlier and not playing
 * now (`card.resume`) says where it goes on: "Resume · 3 of 4". Text and segments fade with --ctr (the
 * deck sets it: 1 at the centre, 0 at the sides); the cover darkens with --dim.
 */
export function DeckMediaCard({
  card,
  episodeIndex,
  live,
  swapping,
}: DeckMediaCardProps) {
  return (
    <>
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-muted [filter:var(--dim,none)]">
        <img
          src={card.cover}
          alt=""
          draggable={false}
          className="size-full object-cover object-[center_30%]"
        />
        {card.episodes.length > 1 && (
          <div className="absolute inset-x-2.5 top-2.5 flex gap-1 opacity-(--ctr)">
            {card.episodes.map((episode, i) => (
              <span
                key={episode.id}
                data-on={i === episodeIndex}
                className="h-[3px] flex-1 rounded-full bg-foreground/30 transition-colors duration-200 data-[on=true]:bg-foreground"
              />
            ))}
          </div>
        )}
      </div>
      <div className="px-2 pt-3 opacity-(--ctr)">
        <div className="flex h-[22px] gap-1.5">
          {card.tags.map((tag) =>
            tag.kind === "new" ? (
              <Badge key={tag.label} className="h-[22px] px-[9px] py-0">
                <Caption>{tag.label}</Caption>
              </Badge>
            ) : (
              <Badge
                key={tag.label}
                variant="glass"
                className="h-[22px] gap-[5px] py-0 pr-[9px] pl-[3px]"
              >
                {tag.kind === "team" ? (
                  <Avatar className="size-4 after:hidden">
                    <AvatarImage src={tag.logo} alt="" />
                    <AvatarFallback />
                  </Avatar>
                ) : (
                  <span className="grid size-4 place-items-center">
                    <tag.icon weight="fill" className="size-[13px]!" />
                  </span>
                )}
                <Caption>{tag.label}</Caption>
              </Badge>
            ),
          )}
        </div>
        <div
          data-swapping={swapping}
          className="transition-opacity duration-150 data-[swapping=true]:opacity-0"
        >
          <Heading level={3} as="div" className="mt-1 truncate">
            {live ? card.episodes[episodeIndex].title : card.title}
          </Heading>
          {live ? (
            <div className="mt-0.5 flex h-[18px] items-center gap-2.5 text-muted-foreground">
              <Progress
                value={live.progress}
                aria-label="Listening progress"
                variant="imagery"
                className="flex-1"
              />
              <MetaTime className="shrink-0">{live.timeLeft}</MetaTime>
            </div>
          ) : card.resume ? (
            <Text as="div" variant="small" className="mt-0.5 flex gap-2.5">
              <MetaTime className="min-w-0 flex-1 truncate tone-focus">
                {card.resume.label}
              </MetaTime>
              <MetaTime className="shrink-0">{card.resume.time}</MetaTime>
            </Text>
          ) : (
            <Text as="div" variant="small" className="mt-0.5 flex gap-2.5">
              <span className="min-w-0 flex-1 truncate">
                {card.episodes[episodeIndex].title}
              </span>
              <MetaTime className="shrink-0">
                {card.episodes[episodeIndex].duration}
              </MetaTime>
            </Text>
          )}
        </div>
      </div>
    </>
  );
}
