import { AppScreen } from "@/shared/ui/AppScreen";
import { EmptyState } from "@/shared/ui/EmptyState";
import { EpisodeActionsSheet } from "@/shared/ui/EpisodeActionsSheet";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { useContinueListeningScreen } from "./useContinueListeningScreen";
import { useContinueListeningScreenData } from "./useContinueListeningScreenData";

/**
 * Continue listening (/library/continue, E3-5): every started episode with its
 * progress and the time left at the right end, most recent first.
 */
export default function ContinueListeningScreen() {
  const data = useContinueListeningScreenData();
  const ui = useContinueListeningScreen(data);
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
      <ScreenHeader title="Continue listening" onBack={ui.onBack} sticky />
      {ui.empty ? (
        <div className="px-4 pt-16">
          <EmptyState
            title="Nothing in progress"
            description="Episodes you start show up here, so you can pick up where you left off."
          />
        </div>
      ) : (
        <div data-page-list className="flex flex-col px-4">
          {ui.rows.map((row) => (
            <EpisodeRow key={row.id} {...row} />
          ))}
        </div>
      )}
      <EpisodeActionsSheet {...ui.episodeSheet} />
    </AppScreen>
  );
}
