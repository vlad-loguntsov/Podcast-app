import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetaTime } from "@/shared/ui/MetaTime";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/MetaTime",
  component: MetaTime,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof MetaTime>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Takes the meta line's colour (foreground here). */
export const Default: Story = { args: { children: "24 min" } };
export const Remaining: Story = { args: { children: "12 min left" } };
