import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkipButton } from "@/shared/ui/SkipButton";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/SkipButton",
  component: SkipButton,
  decorators: [withPhoneFrame],
  args: { direction: "next" },
  render: (args) => (
    <div className="flex justify-center gap-5">
      <SkipButton {...args} direction="previous" />
      <SkipButton {...args} direction="next" />
    </div>
  ),
} satisfies Meta<typeof SkipButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 52px, on the deck. */
export const Main: Story = {};
/** 44px and dimmer, in the player. */
export const Quiet: Story = { args: { variant: "quiet" } };
export const Disabled: Story = { args: { disabled: true } };
