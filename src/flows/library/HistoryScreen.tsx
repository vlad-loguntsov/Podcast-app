import { Button } from "@/components/ui/button";
import { AppScreen } from "@/shared/ui/AppScreen";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { Heading } from "@/shared/ui/typography";
import { ClearHistoryDialog } from "./ClearHistoryDialog";
import { useHistoryScreen } from "./useHistoryScreen";
import { useHistoryScreenData } from "./useHistoryScreenData";

/**
 * History (/library/history, E3-5, E3-7): played episodes grouped Today /
 * This week / Earlier; Clear in the header empties it after a confirm.
 */
export default function HistoryScreen() {
  const data = useHistoryScreenData();
  const ui = useHistoryScreen(data);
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
      <ScreenHeader
        title="History"
        onBack={ui.onBack}
        sticky
        right={
          ui.empty ? undefined : (
            <Button
              variant="plain"
              onClick={ui.openConfirm}
              className="-mr-2 text-muted-foreground"
            >
              Clear
            </Button>
          )
        }
      />
      {ui.empty ? (
        <div className="px-4 pt-16">
          <EmptyState
            title="No history yet"
            description="Episodes you play show up here, so you can find them again."
          />
        </div>
      ) : (
        <div data-page-list className="flex flex-col gap-5 px-4 pt-1">
          {ui.groups.map((group) => (
            <section key={group.title} aria-label={group.title}>
              <Heading level={4} as="h2" className="text-muted-foreground">
                {group.title}
              </Heading>
              <div className="flex flex-col">
                {group.rows.map((row) => (
                  <EpisodeRow key={row.id} {...row} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      <ClearHistoryDialog
        open={ui.confirm.open}
        onOpenChange={ui.confirm.onOpenChange}
        onConfirm={ui.confirm.onConfirm}
      />
      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
