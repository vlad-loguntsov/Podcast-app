import type { Meta, StoryObj } from "@storybook/react-vite";
import { Monogram } from "@/shared/ui/Monogram";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/Monogram",
  component: Monogram,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof Monogram>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Initials in an avatar fallback; takes the avatar's colour. */
export const Default: Story = { args: { children: "JD" } };
