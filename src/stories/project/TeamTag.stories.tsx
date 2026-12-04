import type { Meta, StoryObj } from "@storybook/react-vite";
import { TeamTag } from "@/shared/ui/TeamTag";
import {
  episodeById,
  episodeTag,
  teamById,
  toTeamTag,
} from "@/flows/_mocks/catalog";
import { topicTag } from "./storySamples";
import { withPhoneFrame } from "./storyFrame";

const hawksTag = toTeamTag(teamById("hawks")!);
const leagueTag = episodeTag(episodeById("e03")!);

const meta = {
  title: "Project/TeamTag",
  component: TeamTag,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof TeamTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Team: Story = { args: hawksTag };
export const League: Story = { args: leagueTag };
export const Topic: Story = { args: topicTag };
