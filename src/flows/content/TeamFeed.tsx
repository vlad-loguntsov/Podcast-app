import { Toggle } from "@/components/ui/toggle";
import { Separator } from "@/components/ui/separator";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { NewsCard } from "@/shared/ui/NewsCard";
import { NewsRow } from "@/shared/ui/NewsRow";
import { Heading, Text } from "@/shared/ui/typography";
import type { TeamFeedProps } from "./TeamFeed.types";
import { EntityThumb } from "@/shared/ui/EntityThumb";

/**
 * Team feed (PD-20, E3-15): the same shared cards as Home, Today then an
 * "Earlier" divider. Event tags of this team stick under the top bar; a tag
 * filters the feed. The feed is the last section of the page.
 */
export function TeamFeed({ chips, today, earlier }: TeamFeedProps) {
  return (
    <section aria-label="Team feed">
      <div className="sticky top-[calc(var(--devbar-height)+var(--safe-top)+3.5rem)] isolate z-20 -mx-4">
        {/* One eased tint from the top bar to just under the tags (D19). */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-6 -bottom-4 -z-10 edge-fade [--edge-fade-max:98%] [--edge-fade-size:32px]"
        />
        <div className="flex gap-1.5 overflow-x-auto px-4 py-2 no-scrollbar">
          {chips.map((chip) => (
            <Toggle
              key={chip.name}
              variant="chip"
              pressed={chip.active}
              onClick={chip.onSelect}
            >
              {chip.icon && (
                <EntityThumb kind="topic" icon={chip.icon} size="chip" />
              )}
              {chip.name}
            </Toggle>
          ))}
        </div>
      </div>

      {today.length > 0 && (
        <Heading
          level={3}
          as="h2"
          className="mt-3 mb-1 text-content-foreground"
        >
          Today
        </Heading>
      )}
      <div className="flex flex-col">
        {today.map((row) =>
          row.kind === "episode" ? (
            <EpisodeRow key={row.id} {...row.episode} />
          ) : row.kind === "news-card" ? (
            <div key={row.id} className="my-2.5">
              <NewsCard {...row.news} />
            </div>
          ) : (
            <NewsRow key={row.id} {...row.news} />
          ),
        )}
      </div>

      {earlier.length > 0 && (
        <div className="mt-6 mb-1 flex items-center gap-3">
          <Separator className="flex-1" />
          <Text as="span" variant="small" className="text-subtle-foreground">
            Earlier
          </Text>
          <Separator className="flex-1" />
        </div>
      )}
      <div className="flex flex-col">
        {earlier.map((row) =>
          row.kind === "episode" ? (
            <EpisodeRow key={row.id} {...row.episode} />
          ) : row.kind === "news-card" ? (
            <div key={row.id} className="my-2.5">
              <NewsCard {...row.news} />
            </div>
          ) : (
            <NewsRow key={row.id} {...row.news} />
          ),
        )}
      </div>

      <Text
        variant="small"
        className="mt-8 mb-2 text-center text-subtle-foreground"
      >
        {today.length + earlier.length > 0
          ? "You're all caught up"
          : "Nothing with this tag yet"}
      </Text>
    </section>
  );
}
