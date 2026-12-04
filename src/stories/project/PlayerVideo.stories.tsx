import type { Meta, StoryObj } from "@storybook/react-vite";
import { teamById } from "@/flows/_mocks/catalog";
import { fn } from "storybook/test";
import { PlayerVideo } from "@/flows/player/PlayerVideo";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/PlayerVideo (custom)",
  component: PlayerVideo,
  decorators: [withPhoneFrame],
  args: {
    video: teamById("hawks")?.backgroundVideo ?? "",
    poster: teamById("hawks")?.backgroundPoster ?? "",
    title: "Rival watch: Sunday preview",
    videoRef: null,
    fullscreen: false,
    onEnterFullscreen: fn(),
    onExitFullscreen: fn(),
    playing: false,
    loading: false,
    accentClassName: "[--play-accent:var(--chart-3)]",
    hasPrevious: true,
    hasNext: true,
    onPrevious: fn(),
    onSkipBack: fn(),
    onToggle: fn(),
    onSkipForward: fn(),
    onNext: fn(),
    speed: 1,
    speeds: [0.8, 1, 1.2, 1.5, 2],
    onSpeedChange: fn(),
  },
} satisfies Meta<typeof PlayerVideo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};
export const FullScreen: Story = { args: { fullscreen: true } };
