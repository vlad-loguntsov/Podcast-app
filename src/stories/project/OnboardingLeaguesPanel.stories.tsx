import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { fn } from "storybook/test";
import { OnboardingLeaguesPanel } from "@/flows/onboarding/OnboardingLeaguesPanel";
import { onboardingMocks } from "@/flows/_mocks/onboarding";
import { withPhoneFrame } from "./storyFrame";

/** The panel rises inside the onboarding page, under its top bar. */
const withPage = (Story: ComponentType) => (
  <div className="relative h-[620px] overflow-hidden">
    <Story />
  </div>
);

const meta = {
  title: "Project/OnboardingLeaguesPanel (custom)",
  component: OnboardingLeaguesPanel,
  decorators: [withPage, withPhoneFrame],
  args: {
    open: true,
    status: "ready",
    leagues: onboardingMocks.default.leagues.map((league, index) => ({
      ...league,
      selected: index === 0,
      onToggle: fn(),
    })),
    onRetry: fn(),
  },
} satisfies Meta<typeof OnboardingLeaguesPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
export const Loading: Story = { args: { status: "loading" } };
export const Failed: Story = { args: { status: "error" } };
