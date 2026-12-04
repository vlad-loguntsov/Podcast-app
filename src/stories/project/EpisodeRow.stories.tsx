import type { Meta, StoryObj } from "@storybook/react-vite";
import { EpisodeRow } from "@/shared/ui/EpisodeRow";
import { episodeById, showById, toEpisodeRow } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const episodeRow = (id: string) => toEpisodeRow(episodeById(id)!);

const meta = {
  title: "Project/EpisodeRow",
  component: EpisodeRow,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof EpisodeRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NotStarted: Story = { args: episodeRow("e02") };
export const WithProgress: Story = { args: episodeRow("e01") };
export const LeagueShow: Story = { args: episodeRow("e03") };
/** Home's feed (T-035): the show's cover plays, one-line title. */
export const CoverOneLine: Story = {
  args: {
    ...episodeRow("e01"),
    cover: showById(episodeById("e01")!.showId)?.cover,
    leading: "cover",
    titleLines: 1,
  },
};
