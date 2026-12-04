import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "@/components/ui/card";
import { CarouselItem } from "@/components/ui/carousel";
import { shows } from "@/flows/_mocks/catalog";
import { Rail } from "@/shared/ui/Rail";
import { RowTitle } from "@/shared/ui/RowTitle";
import { withPhoneFrame } from "./storyFrame";

const cards = shows.map((show) => (
  <CarouselItem key={show.id} variant="rail">
    <Card variant="pressable" className="w-[140px] p-2.5">
      <img src={show.cover} alt="" className="aspect-square w-full" />
      <RowTitle className="mt-2 truncate">{show.title}</RowTitle>
    </Card>
  </CarouselItem>
));

const meta = {
  title: "Project/Rail",
  component: Rail,
  decorators: [withPhoneFrame],
  args: { label: "Shows", children: cards },
} satisfies Meta<typeof Rail>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 12px between cards. A flick passes several cards and stops on one. */
export const Default: Story = {};

/** A tighter rail sets its gap. */
export const Tight: Story = {
  args: { className: "[--rail-gap:--spacing(2)]" },
};
