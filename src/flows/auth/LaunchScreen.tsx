import { AuthFrame } from "./AuthFrame";
import { LaunchStage } from "./LaunchStage";
import { useLaunchScreen } from "./useLaunchScreen";
import { useLaunchScreenData } from "./useLaunchScreenData";

/**
 * Launch (/): the app's opening. Sound bars fill the screen with the stadium
 * behind them, close into the app mark and leave the name in the centre; then
 * Welcome takes over.
 */
export default function LaunchScreen() {
  const data = useLaunchScreenData();
  const { stageRef } = useLaunchScreen(data.pictures, data.laterPictures);
  return (
    <AuthFrame>
      <LaunchStage
        appName={data.appName}
        artwork={data.artwork}
        stageRef={stageRef}
      />
    </AuthFrame>
  );
}
