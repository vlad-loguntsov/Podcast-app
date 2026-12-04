import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchField } from "@/shared/ui/SearchField";
import { withPhoneFrame } from "./storyFrame";

const noop = () => {};

const meta = {
  title: "Project/SearchField",
  component: SearchField,
  decorators: [withPhoneFrame],
  args: {
    value: "",
    onChange: noop,
    onClear: noop,
    placeholder: "Teams, shows, hosts",
  },
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const WithText: Story = { args: { value: "Hawks" } };
