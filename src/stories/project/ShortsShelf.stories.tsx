import type { Meta, StoryObj } from "@storybook/react-vite";
import { ShortsShelf } from "@/shared/ui/ShortsShelf";
import { shorts } from "@/flows/_mocks/catalog";
import { withPhoneFrame } from "./storyFrame";

const shelfItems = shorts.map(({ id, title, poster, isNew }) => ({
  id,
  title,
  poster,
  isNew,
}));

const meta = {
  title: "Project/ShortsShelf",
  component: ShortsShelf,
  decorators: [withPhoneFrame],
} satisfies Meta<typeof ShortsShelf>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Team page shelf: "New" dots on the first three, See all → /shorts. */
export const Default: Story = {
  args: { shorts: shelfItems, seeAllTo: "/shorts" },
};

/** Show page shelf with a single short. */
export const Single: Story = {
  args: { shorts: shelfItems.slice(0, 1), seeAllTo: "/shorts" },
};

/** No shorts in the last 7 days: the shelf renders nothing. */
export const Empty: Story = {
  args: { shorts: [] },
};
