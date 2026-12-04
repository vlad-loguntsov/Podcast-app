import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeader } from "@/shared/ui/SectionHeader";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/SectionHeader",
  component: SectionHeader,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof SectionHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = { args: { title: "Today", large: true } };
export const WithLink: Story = {
  args: { title: "Shows", linkLabel: "See all", linkTo: "/teams/hawks" },
};
