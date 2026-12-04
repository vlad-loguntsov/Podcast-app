import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { FollowButton } from "@/shared/ui/FollowButton";
import type { TeamTagData } from "@/shared/ui/TeamTag.types";
import { Heading, Text } from "@/shared/ui/typography";
import { MetaLine } from "@/shared/ui/MetaLine";

/**
 * Show page hero (PD-26, the podcast app convention): a large square cover,
 * centred on a soft blurred backdrop of itself; title (max 2 lines), team tag
 * and meta centred; one-line description + More (Collapsible, its first line
 * always visible); "Play latest" and Follow
 * side by side as two equal actions.
 */
export function ShowHero({
  title,
  cover,
  meta,
  description,
  descriptionOpen,
  onToggleDescription,
  tag,
  latestPlaying,
  playLatestLabel,
  onPlayLatest,
  following,
  onFollow,
  onUnfollowRequest,
}: {
  title: string;
  cover: string;
  meta: string;
  description: string;
  descriptionOpen: boolean;
  onToggleDescription: () => void;
  tag: TeamTagData;
  /** The latest episode is playing now: the button reads Pause. */
  latestPlaying: boolean;
  /** "Play latest", or "Resume" once the latest episode was started. */
  playLatestLabel: string;
  onPlayLatest: () => void;
  following: boolean;
  onFollow: () => void;
  onUnfollowRequest: () => void;
}) {
  return (
    <section className="relative isolate -mt-(--safe-top) overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src={cover}
          alt=""
          aria-hidden="true"
          className="size-full scale-150 object-cover opacity-90 blur-3xl"
        />
        <div className="absolute inset-0 edge-fade edge-fade-b" />
      </div>

      <div className="flex flex-col items-center px-6 pt-[calc(var(--safe-top)+4.5rem)] pb-2 text-center">
        <img
          src={cover}
          alt=""
          className="size-[220px] rounded-lg bg-fill-soft object-cover shadow-cover"
        />
        <Heading level={2} as="h1" className="mt-5 line-clamp-2">
          {title}
        </Heading>
        <MetaLine tag={tag} source={meta} className="mt-2 justify-center" />
        <Collapsible
          open={descriptionOpen}
          onOpenChange={onToggleDescription}
          className="group/about mt-3 flex w-full items-baseline justify-center gap-1 data-[state=open]:flex-col data-[state=open]:items-center"
        >
          <CollapsibleContent forceMount className="min-w-0">
            <Text
              variant="muted"
              className="group-data-[state=closed]/about:truncate"
            >
              {description}
            </Text>
          </CollapsibleContent>
          <CollapsibleTrigger asChild>
            <Button
              variant="plain"
              className="h-auto shrink-0 px-1 text-content-foreground"
            >
              {descriptionOpen ? "Less" : "More"}
            </Button>
          </CollapsibleTrigger>
        </Collapsible>
        <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
          <Button size="lg" onClick={onPlayLatest} className="h-11">
            {latestPlaying ? (
              <PauseIcon weight="fill" data-icon="inline-start" />
            ) : (
              <PlayIcon weight="fill" data-icon="inline-start" />
            )}
            {latestPlaying ? "Pause" : playLatestLabel}
          </Button>
          <FollowButton
            variant="full"
            following={following}
            name={title}
            onFollow={onFollow}
            onUnfollowRequest={onUnfollowRequest}
          />
        </div>
      </div>
    </section>
  );
}
