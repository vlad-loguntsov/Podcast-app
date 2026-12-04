import {
  DotsThreeIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
} from "@phosphor-icons/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/shared/ui/typography";
import type { ShortsFeedId } from "./ShortSlide.types";
import { TopBarButton } from "@/shared/ui/TopBarButton";

/**
 * Viewer top bar over the video (PD-18): ⋯ left, Following | For you centre,
 * mute right. Floats under the DevBar (P6) on a soft scrim for legibility.
 * ⋯ and mute use the tag look: round soft white-7% fill (plus blur over the
 * video) and the tag press (scale 95%).
 */
export function ShortsTopBar({
  feed,
  onFeedChange,
  muted,
  onToggleMute,
  onMore,
  moreDisabled,
  note,
}: {
  feed: ShortsFeedId;
  onFeedChange: (feed: string) => void;
  muted: boolean;
  onToggleMute: () => void;
  onMore: () => void;
  /** No short on screen (end card): nothing to act on. */
  moreDisabled: boolean;
  /** One-line note under the bar, e.g. when the user follows nobody yet. */
  note?: string;
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-(--devbar-height) z-30 mx-auto w-full max-w-[430px] bg-linear-to-b from-scrim to-transparent px-3 pt-[calc(var(--safe-top)+0.5rem)] pb-6">
      <div className="flex items-center justify-between gap-2">
        <TopBarButton
          variant="glass"
          aria-label="More options"
          disabled={moreDisabled}
          onClick={onMore}
          className="pointer-events-auto"
        >
          <DotsThreeIcon weight="bold" />
        </TopBarButton>
        <Tabs
          value={feed}
          onValueChange={onFeedChange}
          className="pointer-events-auto"
        >
          <TabsList variant="line" className="h-10! gap-4">
            <TabsTrigger value="following" className="px-1">
              Following
            </TabsTrigger>
            <TabsTrigger value="for-you" className="px-1">
              For you
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <TopBarButton
          variant="glass"
          aria-label={muted ? "Unmute" : "Mute"}
          aria-pressed={!muted}
          onClick={onToggleMute}
          className="pointer-events-auto"
        >
          {muted ? (
            <SpeakerSlashIcon weight="fill" />
          ) : (
            <SpeakerHighIcon weight="fill" />
          )}
        </TopBarButton>
      </div>
      {note && (
        <div className="mt-2 flex justify-center">
          <Text
            as="span"
            variant="small"
            className="glass rounded-full px-3 py-1 text-foreground"
          >
            {note}
          </Text>
        </div>
      )}
    </div>
  );
}
