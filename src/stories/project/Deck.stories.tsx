import type { Meta, StoryObj } from "@storybook/react-vite";
import { useMemo, useState } from "react";
import { Deck } from "@/shared/ui/Deck";
import type { DeckCardData } from "@/shared/ui/Deck.types";
import { neutralPalette } from "@/shared/ui/coverPalette";
import { homeMocks } from "@/flows/_mocks/home";
import { useCoverPalettes } from "@/shared/hooks/useCoverPalettes";
import { useHomeDeck } from "@/flows/home/useHomeDeck";
import { Text } from "@/shared/ui/typography";
import { withPhoneFrame } from "./storyFrame";

/** The deck with Home's motion hook: drag, flick, trackpad wheel, arrows. */
function DeckDemo({
  cards,
  startIndex,
  slots,
}: {
  cards: DeckCardData[];
  startIndex: number;
  /** Onboarding: empty dashed slots after the cards. */
  slots?: string[];
}) {
  const [index, setIndex] = useState(startIndex);
  const [opened, setOpened] = useState("");
  const [neutral] = useState(neutralPalette);
  const loaded = useCoverPalettes(
    cards.map((card) =>
      card.kind === "media" ? (card.paletteSource ?? card.cover) : "",
    ),
  );
  const palettes = useMemo(
    () =>
      cards.map((card) =>
        card.kind === "media"
          ? (loaded[card.paletteSource ?? card.cover] ?? neutral)
          : neutral,
      ),
    [cards, loaded, neutral],
  );
  const {
    attachDeck,
    handlePointerDown,
    handlePointerMove,
    handleRelease,
    handleWheel,
    handleClick,
    handleKeyDown,
  } = useHomeDeck({
    count: cards.length + (slots?.length ?? 0),
    startIndex,
    barrier: startIndex,
    resetKey: cards,
    palettes,
    onIndexChange: setIndex,
    onOpen: (open) => setOpened(cards[open].title),
  });
  return (
    <div className="flex flex-col gap-4 overflow-hidden pt-8">
      <Deck
        cards={cards}
        slots={slots}
        episodeIndex={{}}
        deckRef={attachDeck}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleRelease}
        onPointerCancel={handleRelease}
        onWheel={handleWheel}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      />
      <Text variant="small" className="text-center">
        {`Card ${index + 1} of ${cards.length + (slots?.length ?? 0)}${opened ? ` · opened ${opened}` : ""}`}
      </Text>
    </div>
  );
}

const meta = {
  title: "Project/Deck (custom)",
  component: DeckDemo,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof DeckDemo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cards: homeMocks.default.deck,
    startIndex: homeMocks.default.startIndex,
  },
};
export const Playoff: Story = {
  args: {
    cards: homeMocks.playoff.deck,
    startIndex: homeMocks.playoff.startIndex,
  },
};
export const NoFollows: Story = {
  args: {
    cards: homeMocks.empty.deck,
    startIndex: homeMocks.empty.startIndex,
  },
};
/** Onboarding's first frame: only empty dashed slots (PD-30). */
export const EmptySlots: Story = {
  args: {
    cards: [],
    slots: ["slot-0", "slot-1", "slot-2", "slot-3", "slot-4"],
    startIndex: 2,
  },
};
/** Onboarding while picking teams: Wave first, picks, then a slot to fill. */
export const Building: Story = {
  args: {
    cards: homeMocks.default.deck.slice(1, 3),
    slots: ["slot-0", "slot-1"],
    startIndex: 1,
  },
};
