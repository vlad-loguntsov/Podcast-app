import type { Meta, StoryObj } from "@storybook/react-vite";
import { InteractiveStatesExample } from "@/stories/recipes/InteractiveStatesExample";

const meta = {
  title: "System/Interactive States",
  component: InteractiveStatesExample,
} satisfies Meta<typeof InteractiveStatesExample>;
export default meta;
export const Probe: StoryObj<typeof meta> = {};
