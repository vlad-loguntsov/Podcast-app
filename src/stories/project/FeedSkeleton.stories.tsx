import type { Meta, StoryObj } from "@storybook/react-vite";
import { FeedSkeleton } from "@/shared/ui/FeedSkeleton";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/FeedSkeleton",
  component: FeedSkeleton,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof FeedSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rows: Story = { args: {} };
export const WithCard: Story = { args: { withCard: true } };
