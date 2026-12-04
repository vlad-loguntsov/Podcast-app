import type { Meta, StoryObj } from "@storybook/react-vite";
import { TabBar } from "@/shared/ui/TabBar";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/TabBar",
  component: TabBar,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = { args: { active: "home" } };
/** Browse is active: tapping it again opens /browse/search (PD-23). */
export const Browse: Story = { args: { active: "browse" } };
/** Reselect turned off: the active Browse tab stays a plain link to /browse. */
export const BrowseNoReselect: Story = {
  args: { active: "browse", reselect: false },
};
export const Shorts: Story = { args: { active: "shorts" } };
export const Library: Story = { args: { active: "library" } };
export const Settings: Story = { args: { active: "settings" } };
export const PushedPage: Story = { args: {} };
