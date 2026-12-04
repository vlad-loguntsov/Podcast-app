import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { LaunchStage } from "@/flows/auth/LaunchStage";
import { playLaunch } from "@/flows/auth/launchMotion";
import { withAppFrame } from "./storyFrame";

/** A 390 × 844 phone screen for the animation to fill. */
const withScreen = (Story: ComponentType) => (
  <div className="relative mx-auto h-[844px] w-[390px] overflow-hidden bg-background">
    <Story />
  </div>
);

const meta = {
  title: "Project/LaunchStage (custom)",
  component: LaunchStage,
  decorators: [withScreen, withAppFrame],
  args: {
    appName: "Podcast App",
    artwork: "/brand/welcome.webp",
    stageRef: (stage) => (stage ? playLaunch(stage, false) : undefined),
  },
} satisfies Meta<typeof LaunchStage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ReducedMotion: Story = {
  args: {
    stageRef: (stage) => (stage ? playLaunch(stage, true) : undefined),
  },
};
