import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { DeckSystemCard } from "@/shared/ui/DeckSystemCard";
import type { DeckSystemCardData } from "@/shared/ui/Deck.types";
import { homeMocks } from "@/flows/_mocks/home";
import { withPhoneFrame } from "./storyFrame";

/** The centre-card shell the Deck draws around the content. */
const withCard = (Story: ComponentType) => (
  <div className="relative mx-auto h-[344px] w-[262px] overflow-hidden rounded-xl bg-card">
    <Story />
  </div>
);

const system = homeMocks.default.deck.filter(
  (card): card is DeckSystemCardData => card.kind === "system",
);

const meta = {
  title: "Project/DeckSystemCard",
  component: DeckSystemCard,
  decorators: [withCard, withPhoneFrame],
  args: { card: system[0] },
} satisfies Meta<typeof DeckSystemCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ContinueListening: Story = {};
export const FindMoreTeams: Story = { args: { card: system[1] } };
