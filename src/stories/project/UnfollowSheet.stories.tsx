import type { Meta, StoryObj } from "@storybook/react-vite";
import { hosts, showById, teamById } from "@/flows/_mocks/catalog";
import { UnfollowSheet } from "@/shared/ui/UnfollowSheet";
import { withPhoneFrame } from "./storyFrame";

const meta = {
  title: "Project/UnfollowSheet",
  component: UnfollowSheet,
  decorators: [withPhoneFrame],
  args: {
    open: true,
    onOpenChange: () => {},
    onUnfollow: () => console.log("unfollow"),
  },
} satisfies Meta<typeof UnfollowSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** From a team page or a team row: round crest, full name. */
export const Team: Story = {
  args: {
    name: "Harbor City Hawks",
    kind: "team",
    artwork: teamById("hawks")?.logo,
    monogram: "H",
  },
};

/** From a show page, the player or a show tile: square cover. */
export const Show: Story = {
  args: {
    name: "Hawks Daily",
    kind: "show",
    artwork: showById("hawks-daily")?.cover,
    monogram: "H",
  },
};

/** A host: round photo. */
export const Host: Story = {
  args: {
    name: "Elena Brooks",
    kind: "host",
    artwork: hosts[0].photo,
    monogram: "E",
  },
};

/** No artwork: the monogram stands in, in the same shape. */
export const NoArtwork: Story = {
  args: { name: "Lakeview Bears", kind: "team", monogram: "B" },
};
