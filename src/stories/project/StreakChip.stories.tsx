import type { Meta, StoryObj } from "@storybook/react-vite";
import { StreakChip } from "@/shared/ui/StreakChip";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/StreakChip",
  component: StreakChip,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof StreakChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { days: 12 } };
