import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompassIcon } from "@phosphor-icons/react";
import type { ComponentType } from "react";
import { PlayButton } from "@/shared/ui/PlayButton";
import { withPhoneFrame } from "./storyFrame";

/** The screen sets both accents from the cover; here: a chart colour. */
const withAccent = (Story: ComponentType) => (
  <div className="flex justify-center py-6 [--deck-accent:var(--chart-3)] [--play-accent:var(--chart-3)]">
    <Story />
  </div>
);

const meta = {
  title: "Project/PlayButton",
  component: PlayButton,
  decorators: [withAccent, withPhoneFrame],
} satisfies Meta<typeof PlayButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The player's Play. */
export const Paused: Story = {};
export const Playing: Story = { args: { playing: true } };
export const Loading: Story = { args: { loading: true } };
/** The deck's Play: the card's accent with a glow. */
export const Deck: Story = {
  args: { variant: "accent-glow", "aria-label": "Play Your teams today" },
};
export const DeckDisabled: Story = {
  args: { variant: "accent-glow", disabled: true },
};
/** On the deck's system cards: an icon and a label. */
export const Expanded: Story = {
  args: {
    variant: "accent-glow",
    expanded: true,
    icon: CompassIcon,
    "aria-label": "Find more teams",
    children: "Explore",
  },
};
