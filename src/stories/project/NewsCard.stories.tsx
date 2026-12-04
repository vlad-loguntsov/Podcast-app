import { FirstAidIcon } from "@phosphor-icons/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NewsCard } from "@/shared/ui/NewsCard";
import { longPressHandlers } from "@/shared/ui/longPress";
import { newsById, toNewsItem } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const newsItem = (id: string) => toNewsItem(newsById(id)!);

const meta = {
  title: "Project/NewsCard",
  component: NewsCard,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof NewsCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: newsItem("n01") };
export const LongHeadline: Story = { args: newsItem("n05") };
/** No photo: the generated cover in the team colour with the category glyph. */
export const GeneratedCover: Story = {
  args: {
    ...newsItem("n02"),
    cover: { tone: 4, icon: FirstAidIcon },
  },
};

const logMore = () => console.log("open the news actions sheet");

/** PO 2026-12-03: ⋯ on glass in the picture's top-right corner; a long press on the card does the same. */
export const WithActions: Story = {
  args: {
    ...newsItem("n01"),
    longPress: longPressHandlers(logMore),
    onMore: logMore,
  },
};
/** ⋯ over the generated cover: the corner stays clear of the crest and the category. */
export const GeneratedCoverWithActions: Story = {
  args: {
    ...newsItem("n02"),
    cover: { tone: 4, icon: FirstAidIcon },
    longPress: longPressHandlers(logMore),
    onMore: logMore,
  },
};
