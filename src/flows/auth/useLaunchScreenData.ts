import { usePreviewVariant } from "@/flows/_devbar/usePreviewVariant";
import { launchMocks } from "@/flows/_mocks/auth";
import { laterPictures, launchPictures } from "@/flows/_mocks/launchAssets";

/** The app's name, the artwork behind the sound bars and what to load. */
export function useLaunchScreenData() {
  const variant = usePreviewVariant();
  const launch =
    launchMocks[variant as keyof typeof launchMocks] ?? launchMocks.default;
  return { ...launch, pictures: launchPictures, laterPictures };
}
