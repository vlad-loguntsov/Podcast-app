import { LegalDocument } from "@/shared/ui/LegalDocument";
import { Heading } from "@/shared/ui/typography";
import { AuthFrame } from "./AuthFrame";
import { AuthTopBar } from "./AuthTopBar";
import { useLegalScreen } from "./useLegalScreen";
import { useLegalScreenData } from "./useLegalScreenData";

/**
 * Terms of Service or Privacy Policy as a page with Back (E1-5, E1-6),
 * opened from the fine print on Welcome. Same document as in Settings.
 */
export default function LegalScreen() {
  const data = useLegalScreenData();
  const ui = useLegalScreen();
  return (
    <AuthFrame>
      <AuthTopBar onBack={ui.onBack} />
      <div className="px-6 pt-2 pb-4">
        <Heading level={1}>{data.document.title}</Heading>
      </div>
      <div className="px-6 pb-6">
        <LegalDocument
          status={data.status}
          onRetry={ui.onRetry}
          updated={data.document.updated}
          intro={data.document.intro}
          sections={data.document.sections}
        />
      </div>
    </AuthFrame>
  );
}
