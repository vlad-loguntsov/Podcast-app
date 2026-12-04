import type { Meta, StoryObj } from "@storybook/react-vite";
import { RowTitle } from "@/shared/ui/RowTitle";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/RowTitle",
  component: RowTitle,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof RowTitle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "What the trade means for the Hawks' playoff run" },
};
export const TwoLines: Story = {
  args: {
    children:
      "Inside the locker room after a late comeback: coaches and players on the final drive",
    className: "line-clamp-2",
  },
};
export const Focus: Story = {
  args: { children: "What the trade means for the rotation", tone: "focus" },
};
export const Utility: Story = {
  args: { children: "Earlier", tone: "utility" },
};
