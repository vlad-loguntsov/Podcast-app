import { StackIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmptyState } from "@/shared/ui/EmptyState";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/EmptyState",
  component: EmptyState,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NeedsAction: Story = {
  args: {
    icon: StackIcon,
    title: "Nothing here yet",
    description: "Follow teams and shows to fill your Library.",
    actionLabel: "Find teams",
    onAction: () => console.log("navigate to /browse"),
  },
};
export const TextOnly: Story = {
  args: {
    title: "No episodes yet",
    description: "New episodes will show up here.",
  },
};
