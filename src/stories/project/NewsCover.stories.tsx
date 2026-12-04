import {
  ArrowsLeftRightIcon,
  FirstAidIcon,
  TrophyIcon,
} from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NewsCover } from "@/shared/ui/NewsCover";
import { newsById, toNewsItem } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const tagOf = (id: string) => toNewsItem(newsById(id)!).tag;

const meta = {
  title: "Project/NewsCover (custom)",
  component: NewsCover,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof NewsCover>;
export default meta;
type Story = StoryObj<typeof meta>;

/** No category: the news glyph. */
export const Default: Story = { args: { tag: tagOf("n11"), tone: 5 } };
export const TradeRumors: Story = {
  args: {
    tag: tagOf("n10"),
    tone: 3,
    icon: ArrowsLeftRightIcon,
  },
};
export const Injuries: Story = {
  args: {
    tag: tagOf("n02"),
    tone: 4,
    icon: FirstAidIcon,
  },
};
export const GameRecap: Story = {
  args: {
    tag: tagOf("n09"),
    tone: 2,
    icon: TrophyIcon,
  },
};
