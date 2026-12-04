import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetaLine } from "@/shared/ui/MetaLine";
import { teamById, toTeamTag } from "@/flows/_mocks/catalog";
import { topicTag } from "./storySamples";
import { withPhoneFrame } from "./storyFrame";

const hawksTag = toTeamTag(teamById("hawks")!);

const meta = {
  title: "Project/MetaLine",
  component: MetaLine,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof MetaLine>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Episode row: team tag · show · time at the right end. */
export const Episode: Story = {
  args: { tag: hawksTag, source: "Hawks Daily", time: "24 min" },
};
/** News row and card. */
export const News: Story = {
  args: { tag: topicTag, source: "News", time: "2 h ago" },
};
/** Long source: it truncates, the time stays at the right end. */
export const LongSource: Story = {
  args: {
    tag: hawksTag,
    source: "The Harbor City Film Room with Mateo Torres",
    time: "1 h 12 min",
  },
};
/** Queue row: no tag. */
export const NoTag: Story = {
  args: { source: "Hawks Daily · Up next", time: "18 min" },
};
