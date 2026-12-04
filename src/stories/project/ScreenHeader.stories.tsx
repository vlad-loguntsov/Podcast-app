import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScreenHeader } from "@/shared/ui/ScreenHeader";
import { StreakChip } from "@/shared/ui/StreakChip";
import { withAppFrame } from "./storyFrame";

const meta = {
  title: "Project/ScreenHeader",
  component: ScreenHeader,
  decorators: [withAppFrame],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ScreenHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TabRoot: Story = {
  args: { title: "Library", right: <StreakChip days={12} /> },
};
export const PushedPage: Story = {
  args: { title: "Continue listening", onBack: () => console.log("back") },
};
