import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { DeckMediaCard } from "@/shared/ui/DeckMediaCard";
import type { DeckMediaCardData } from "@/shared/ui/Deck.types";
import { homeMocks } from "@/flows/_mocks/home";
import { withPhoneFrame } from "./storyFrame";

/** The centre-card shell the Deck draws around the content. */
const withCard = (Story: ComponentType) => (
  <div className="relative mx-auto h-[344px] w-[262px] overflow-hidden rounded-xl bg-card p-2.5">
    <Story />
  </div>
);

const media = homeMocks.default.deck.filter(
  (card): card is DeckMediaCardData => card.kind === "media",
);
const wave = media[0];
const hawks = media[1];

const meta = {
  title: "Project/DeckMediaCard",
  component: DeckMediaCard,
  decorators: [withCard, withPhoneFrame],
  args: { card: wave, episodeIndex: 0 },
} satisfies Meta<typeof DeckMediaCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wave: Story = {};
export const SecondEpisode: Story = { args: { episodeIndex: 1 } };
export const TeamMix: Story = { args: { card: hawks } };
export const Playing: Story = {
  args: { live: { progress: 35, timeLeft: "-15:36" } },
};
