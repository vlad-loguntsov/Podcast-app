import type { Meta, StoryObj } from "@storybook/react-vite";
import { ClockCounterClockwiseIcon, CompassIcon } from "@phosphor-icons/react";
import type { ComponentType } from "react";
import { DeckControls } from "@/shared/ui/DeckControls";
import { withPhoneFrame } from "./storyFrame";

/** The screen sets --deck-accent from the selected cover; here: primary. */
const withAccent = (Story: ComponentType) => (
  <div className="py-6 [--deck-accent:var(--color-primary)]">
    <Story />
  </div>
);

const meta = {
  title: "Project/DeckControls (custom)",
  component: DeckControls,
  decorators: [withAccent, withPhoneFrame],
  args: { variant: "media", playLabel: "Play Your teams today" },
} satisfies Meta<typeof DeckControls>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wave: Story = { args: { aux: "tune", prevDisabled: true } };
export const Mix: Story = { args: { aux: "save" } };
export const Playing: Story = {
  args: { playing: true, playLabel: "Pause", aux: "tune" },
};
export const AwayFromNowPlaying: Story = { args: { aux: "back" } };
export const ContinueListening: Story = {
  args: {
    variant: "system",
    playLabel: "Continue listening",
    actionLabel: "View all",
    actionIcon: ClockCounterClockwiseIcon,
  },
};
export const FindMore: Story = {
  args: {
    variant: "system",
    playLabel: "Find more teams",
    actionLabel: "Explore",
    actionIcon: CompassIcon,
  },
};
export const Intro: Story = { args: { intro: true } };
export const Loading: Story = { args: { disabled: true, aux: "tune" } };
