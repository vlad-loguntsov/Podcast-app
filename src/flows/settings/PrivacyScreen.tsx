import { AppScreen } from "@/shared/ui/AppScreen";
import { LegalDocument } from "@/shared/ui/LegalDocument";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { ShareButton } from "./ShareButton";
import { usePrivacyScreen } from "./usePrivacyScreen";
import { usePrivacyScreenData } from "./usePrivacyScreenData";

export default function PrivacyScreen() {
  const data = usePrivacyScreenData();
  const ui = usePrivacyScreen({
    nowPlaying: data.nowPlaying,
    title: data.document.title,
  });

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
        title={data.document.title}
        onBack={ui.goBack}
        sticky
        right={<ShareButton onShare={ui.share} />}
      />
      <div className="px-5 pt-2">
        <LegalDocument
          status={data.status}
          onRetry={ui.retry}
          updated={data.document.updated}
          intro={data.document.intro}
          sections={data.document.sections}
        />
      </div>
    </AppScreen>
  );
}
