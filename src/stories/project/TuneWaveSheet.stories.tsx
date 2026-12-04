import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { useTuneWave } from "@/shared/hooks/useTuneWave";
import { TuneWaveSheet } from "@/shared/ui/TuneWaveSheet";
import { curatedWaveSource, waveSource } from "@/flows/_mocks/wave";
import type { WaveSource } from "@/shared/ui/waveTuning";
import { withPhoneFrame } from "./storyFrame";

function Demo({
  source,
  action,
}: {
  source: WaveSource;
  action: "play" | "save";
}) {
  const tune = useTuneWave(source, {
    action,
    onAllPreferences: () => console.log("navigate to /settings/preferences"),
  });
  // Tap to open: the sheet starts from the saved tuning every time.
  return (
    <>
      <Button variant="secondary" onClick={tune.openSheet}>
        Tune your wave
      </Button>
      <TuneWaveSheet {...tune.sheet} />
      <Toaster theme="dark" position="bottom-center" />
    </>
  );
}

const meta = {
  title: "Project/TuneWaveSheet",
  component: TuneWaveSheet,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof TuneWaveSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

const args = {
  open: true,
  onOpenChange: () => {},
  cover: waveSource.cover,
  title: waveSource.title,
  summary: "",
  teams: [],
  topics: [],
  mix: "balanced",
  mixOptions: [],
  onMixChange: () => {},
  length: "any",
  lengthOptions: [],
  onLengthChange: () => {},
  preview: [],
  canPlay: true,
  onPlay: () => {},
  changed: false,
  onReset: () => {},
};

/** From Home: opens on the saved tuning (Game recap off); Play wave plays it. */
export const FromHome: Story = {
  args,
  render: () => <Demo source={waveSource} action="play" />,
};

/** From Settings → Preferences → Your wave: the same tuning, with Save. */
export const FromPreferences: Story = {
  args: { ...args, action: "save" },
  render: () => <Demo source={waveSource} action="save" />,
};

/** No follows yet: no Teams group; topics, mix and length still work. */
export const Curated: Story = {
  args,
  render: () => <Demo source={curatedWaveSource} action="play" />,
};
