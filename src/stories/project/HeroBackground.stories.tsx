import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { HeroBackground } from "@/shared/ui/HeroBackground";
import { neutralPalette, oklchToHex } from "@/shared/ui/coverPalette";
import { withAppFrame } from "./storyFrame";

/** A 390 × 652 hero, the size of Home's first screen above Today. */
const withHero = (Story: ComponentType) => (
  <div className="relative mx-auto h-[652px] w-[390px] overflow-hidden bg-background">
    <Story />
  </div>
);

/** Four tones of one hue, as coverPalette builds them from a cover. */
const tones = (hue: number) => [
  oklchToHex(0.15, 0.035, hue),
  oklchToHex(0.27, 0.09, hue),
  oklchToHex(0.41, 0.14, hue),
  oklchToHex(0.56, 0.15, hue),
];

const meta = {
  title: "Project/HeroBackground (custom)",
  component: HeroBackground,
  decorators: [withHero, withAppFrame],
} satisfies Meta<typeof HeroBackground>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Blue: Story = { args: { colors: tones(250) } };
export const Red: Story = { args: { colors: tones(25) } };
export const Neutral: Story = { args: { colors: neutralPalette().tones } };
