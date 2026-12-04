import { CheckIcon, TrophyIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FollowButton } from "@/shared/ui/FollowButton";
import { Monogram } from "@/shared/ui/Monogram";
import { Heading, Text } from "@/shared/ui/typography";

/**
 * First screen of the team page (PD-20, PD-21): full-bleed looping background
 * with a gradient rising from the bottom; on it the round crest, the name on
 * one line, "League · City", one-line About + More, the Follow hybrid and the
 * mix plate (passed as children). Not following: a full-width "+ Follow" row.
 * After Follow the row collapses, the mix plate moves up and a ✓ badge pops
 * onto the crest; tapping the badge asks to unfollow.
 */
export function TeamHero({
  name,
  shortName,
  meta,
  about,
  logo,
  monogram,
  video,
  poster,
  following,
  playoffBadges,
  onAboutMore,
  onFollow,
  onUnfollowRequest,
  children,
}: {
  name: string;
  shortName: string;
  meta: string;
  about: string;
  logo?: string;
  monogram: string;
  video?: string;
  poster: string;
  following: boolean;
  /** Playoff skin (during an active series): badges above the mix. */
  playoffBadges?: string[];
  onAboutMore: () => void;
  onFollow: () => void;
  onUnfollowRequest: () => void;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate -mt-(--safe-top)">
      <div className="absolute inset-x-0 top-0 -z-10 h-[calc(max(170px,calc(100dvh_-_640px))_+_250px)] overflow-hidden">
        {video ? (
          <video
            src={video}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="size-full object-cover"
          />
        ) : (
          <img src={poster} alt="" className="size-full object-cover" />
        )}
        {playoffBadges && (
          <div className="absolute inset-0 bg-linear-to-br from-chart-1/70 via-chart-2/60 to-chart-3/70 mix-blend-color" />
        )}
        <div className="absolute inset-x-0 top-0 h-32 edge-fade [--edge-fade-max:60%]" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 edge-fade edge-fade-b" />
      </div>

      <div className="px-4 pt-[calc(max(170px,calc(100dvh_-_640px))_+_var(--safe-top))]">
        <div className="flex items-end gap-3">
          <div className="relative shrink-0">
            <Avatar variant="hairline" className="size-16">
              <AvatarImage src={logo} alt="" />
              <AvatarFallback>
                <Monogram>{monogram}</Monogram>
              </AvatarFallback>
            </Avatar>
            <Button
              size="avatar-badge"
              aria-label={`Following ${shortName}. Unfollow`}
              onClick={onUnfollowRequest}
              tabIndex={following ? 0 : -1}
              aria-hidden={!following}
              className={`absolute -right-1 -bottom-1 transition-[transform,opacity] duration-300 ease-out ${
                following
                  ? "scale-100 opacity-100 delay-150"
                  : "pointer-events-none scale-0 opacity-0"
              }`}
            >
              <CheckIcon weight="bold" />
            </Button>
          </div>
          <div className="min-w-0 flex-1 pb-0.5">
            <Heading level={2} as="h1" className="truncate">
              {name}
            </Heading>
            <Text as="div" variant="small" className="truncate">
              {meta}
            </Text>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1">
          <Text variant="muted" className="min-w-0 truncate">
            {about}
          </Text>
          <Button
            variant="plain"
            onClick={onAboutMore}
            className="h-auto shrink-0 px-1 text-content-foreground"
          >
            More
          </Button>
        </div>

        <div
          inert={following}
          className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
            following
              ? "mt-0 grid-rows-[0fr] opacity-0"
              : "mt-3 grid-rows-[1fr] opacity-100"
          }`}
        >
          <div className="overflow-hidden">
            <FollowButton
              variant="full"
              following={false}
              name={name}
              onFollow={onFollow}
            />
          </div>
        </div>

        {playoffBadges && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {playoffBadges.map((badge, i) => (
              <Badge
                key={badge}
                variant={i === 0 ? "default" : "soft"}
                className="h-6 px-2.5"
              >
                {i === 0 && (
                  <TrophyIcon weight="fill" data-icon="inline-start" />
                )}
                {badge}
              </Badge>
            ))}
          </div>
        )}

        <div className="mt-3">{children}</div>
      </div>
    </section>
  );
}
