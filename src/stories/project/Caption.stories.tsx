import type { Meta, StoryObj } from "@storybook/react-vite";
import { Caption } from "@/shared/ui/Caption";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/Caption",
  component: Caption,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof Caption>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Takes the parent's colour (foreground here). */
export const Default: Story = { args: { children: "Hawks" } };
export const NoWrap: Story = {
  args: { children: "Harbor City Daily", className: "whitespace-nowrap" },
};
