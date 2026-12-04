import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormAlert } from "@/shared/ui/FormAlert";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/FormAlert",
  component: FormAlert,
  decorators: [withPhoneFrame],
  args: { title: "Couldn't sign you in" },
} satisfies Meta<typeof FormAlert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
