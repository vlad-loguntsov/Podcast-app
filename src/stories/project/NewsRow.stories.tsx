import type { Meta, StoryObj } from "@storybook/react-vite";
import { NewsRow } from "@/shared/ui/NewsRow";
import { longPressHandlers } from "@/shared/ui/longPress";
import { newsById, toNewsItem } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const newsItem = (id: string) => toNewsItem(newsById(id)!);

const meta = {
  title: "Project/NewsRow",
  component: NewsRow,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof NewsRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: newsItem("n02") };

const logMore = () => console.log("open the news actions sheet");

/** PO 2026-12-03: ⋯ at the right end, as on episode rows; a long press does the same. */
export const WithActions: Story = {
  args: {
    ...newsItem("n02"),
    longPress: longPressHandlers(logMore),
    onMore: logMore,
  },
};
