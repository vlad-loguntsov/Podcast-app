import type { Meta, StoryObj } from "@storybook/react-vite";
import { ErrorState } from "@/shared/ui/ErrorState";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/ErrorState",
  component: ErrorState,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof ErrorState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { onRetry: () => console.log("retry") } };
