import type { Meta, StoryObj } from "@storybook/react-vite";
import { MiniPlayer } from "@/shared/ui/MiniPlayer";
import {
  episodeById,
  nowPlaying,
  toMiniPlayerEpisode,
} from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const miniPlayerEpisode = toMiniPlayerEpisode(
  episodeById(nowPlaying.episodeId)!,
);

const meta = {
  title: "Project/MiniPlayer (custom)",
  component: MiniPlayer,
  decorators: [withPhoneFrame],
  args: { episode: miniPlayerEpisode, progress: 35 },
} satisfies Meta<typeof MiniPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playing: Story = { args: { playing: true } };
export const Paused: Story = { args: { playing: false } };
