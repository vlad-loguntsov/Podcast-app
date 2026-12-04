import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { fn } from "storybook/test";
import { ShortSlide } from "@/flows/shorts/ShortSlide";
import type { ShortView } from "@/flows/shorts/ShortSlide.types";
import { shortById, shorts } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const sample = shortById(shorts[0].id)!;
const short: ShortView = {
  id: sample.id,
  title: sample.title,
  date: sample.date,
  video: sample.video,
  poster: sample.poster,
  source: {
    kind: "team",
    id: "hawks",
    name: "Harbor City Hawks",
    monogram: "H",
    to: "/teams/hawks",
    subtitle: "Coastal Pro League",
    following: false,
  },
  funnel: { kind: "team", label: "Go to team", to: "/teams/hawks" },
  failed: false,
};

/** The viewer gives the slide its height. */
const withViewer = (Story: ComponentType) => (
  <div className="relative h-[700px] overflow-hidden">
    <Story />
  </div>
);

const meta = {
  title: "Project/ShortSlide (custom)",
  component: ShortSlide,
  decorators: [withViewer, withPhoneFrame],
  args: {
    short,
    active: false,
    muted: true,
    paused: true,
    flashKey: 0,
    onTogglePause: fn(),
    onFollow: fn(),
    onUnfollowRequest: fn(),
    onNext: fn(),
  },
} satisfies Meta<typeof ShortSlide>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Paused: Story = {};
export const Playing: Story = { args: { active: true, paused: false } };
export const Failed: Story = { args: { short: { ...short, failed: true } } };
