import type { Meta, StoryObj } from "@storybook/react-vite";
import { TopBarTitle } from "@/shared/ui/TopBarTitle";
import { showById, teamById } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const hawks = teamById("hawks")!;
const filmRoom = showById("hawks-film-room")!;

const meta = {
  title: "Project/TopBarTitle",
  component: TopBarTitle,
  decorators: [withPhoneFrame],
  args: { children: hawks.shortName, thumb: { kind: "team", src: hawks.logo } },
} satisfies Meta<typeof TopBarTitle>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Team page, compact bar: round crest at 28px. */
export const Team: Story = {};
/** Show page: square cover at 28px. */
export const Show: Story = {
  args: {
    children: filmRoom.title,
    thumb: { kind: "show", src: filmRoom.cover },
  },
};
/** News page: no picture. */
export const News: Story = {
  args: {
    children: "What the trade means for the Hawks' roster",
    thumb: undefined,
  },
};
/** Player bar: centred, with a label above. */
export const Player: Story = {
  args: {
    children: "Your wave",
    label: "Playing from",
    align: "center",
    thumb: undefined,
  },
};
